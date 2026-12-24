// Rules of the simulated queue, based on packages/runtime/src/jobs.ts in
// ComplyOS. Times are in seconds and shorter than in the real system.
const STAGE = { postgres: 2, redis: 3, worker: 4 };
const STAGES_PER_SECOND = 1.15;
const NEW_JOB_EVERY = 1.1;
const RECONCILE_EVERY = 0.35;
const HIGHLIGHT_FOR = 0.22;
const LOG_LINES = 4;

export function createJobQueue() {
  let clock = 0;
  let sinceNewJob = 0;
  let sinceReconcile = 0;
  let lastId = 100;
  let packetKey = 0;
  let accepted = 0;
  let completed = 0;
  let redisDown = false;
  let packets = [];
  let waiting = [];
  let log = ["system started"];
  const highlightUntil = [0, 0, 0, 0, 0];

  function write(line) {
    log = [...log, line].slice(-LOG_LINES);
  }

  function send(id, options = {}) {
    packetKey += 1;
    packets.push({ key: packetKey, id, at: 0, ...options });
  }

  function holdInDatabase(packet) {
    waiting.push(packet.id);
    packet.finished = true;
    if (waiting.length === 1) write("redis unavailable, jobs stay saved");
  }

  function arriveAtDatabase(packet) {
    if (packet.duplicate) {
      write(`job ${packet.id} duplicate, original returned`);
      packet.finished = true;
      return;
    }
    accepted += 1;
    write(`job ${packet.id} saved, 202 accepted`);
    if (redisDown) holdInDatabase(packet);
  }

  function arrive(packet, stage) {
    highlightUntil[stage] = clock + HIGHLIGHT_FOR;
    if (stage === STAGE.postgres) arriveAtDatabase(packet);
    if (stage === STAGE.redis && redisDown) holdInDatabase(packet);
    if (stage === STAGE.worker) {
      completed += 1;
      packet.finished = true;
      write(`job ${packet.id} completed`);
    }
  }

  function reconcile(seconds) {
    if (redisDown || waiting.length === 0) return;
    sinceReconcile += seconds;
    if (sinceReconcile < RECONCILE_EVERY) return;
    sinceReconcile = 0;
    // Saved jobs restart just after the database, so they are not counted twice.
    send(waiting.shift(), { at: STAGE.postgres + 0.01 });
    if (waiting.length === 0) write("worker reconciled every waiting job");
  }

  function step(seconds) {
    clock += seconds;
    sinceNewJob += seconds;
    if (sinceNewJob > NEW_JOB_EVERY) {
      sinceNewJob = 0;
      lastId += 1;
      send(lastId);
    }
    reconcile(seconds);
    for (const packet of packets) {
      const before = Math.floor(packet.at);
      packet.at += seconds * STAGES_PER_SECOND;
      const stage = Math.floor(packet.at);
      if (stage > before) arrive(packet, stage);
    }
    packets = packets.filter((packet) => !packet.finished);
  }

  function toggleRedis() {
    redisDown = !redisDown;
    write(redisDown ? "redis stopped by you" : "redis is back");
  }

  function snapshot() {
    const moving = packets.filter(
      ({ duplicate, at }) => !duplicate && at >= STAGE.postgres,
    );
    return {
      packets: packets.map((packet) => ({ ...packet })),
      highlighted: highlightUntil.map((until) => until > clock),
      waiting: waiting.length,
      accepted,
      completed,
      lost: accepted - completed - waiting.length - moving.length,
      redisDown,
      log,
    };
  }

  return {
    step,
    snapshot,
    toggleRedis,
    sendDuplicate: () => send(lastId, { duplicate: true }),
  };
}
