// Source: packages/runtime/src/jobs.ts, apps/api/src/app.ts and
// apps/worker/src/index.ts in the ComplyOS repository. Code is shortened.
const request = {
  label: "Request",
  text: "The client sends the job with an idempotency key. The API rejects a missing or badly formed key before anything else happens.",
  code: `POST /api/v1/setup/jobs
Idempotency-Key: 8 to 100 letters, digits, - or _

400 if the key is missing or malformed`,
};

const save = {
  label: "Save",
  text: "PostgreSQL stores the job first. The key is unique within its scope, so the database itself prevents a second copy.",
  code: `INSERT INTO "JobRecord" (...)
ON CONFLICT ("scope", "idempotencyKey")
DO UPDATE ... RETURNING *`,
};

const queue = {
  label: "Queue",
  text: "The saved record goes to a Redis queue. The queue uses the record's own id, so adding it twice has no effect.",
  code: `queue.add('health', { id, scope }, {
  jobId: id,
  attempts: 3,
  backoff: { type: 'exponential', delay: 1000 },
})`,
};

const work = {
  label: "Work",
  text: "A worker locks the row before touching it. If two workers pick up the same job, the second waits and then sees that it is finished.",
  code: `SELECT * FROM "JobRecord"
WHERE "id" = $1 AND "scope" = $2
FOR UPDATE`,
};

const finish = {
  label: "Finish",
  text: "The result and the completed status are saved in one transaction. Either both exist or neither does.",
  code: `INSERT INTO "HealthEffect" ("jobId")
VALUES ($1)
ON CONFLICT ("jobId") DO NOTHING`,
};

export const complyos = {
  slug: "complyos",
  title: "ComplyOS",
  intro:
    "A security compliance platform I am building. This page follows one background job from the request to the result, using code from the repository.",
  repo: "https://github.com/brandonarmand96/Complaince",
  sections: [
    {
      title: "Problem",
      text: "Compliance work includes jobs that run in the background. A job that the system accepts and then loses is worse than one it refuses, because nobody knows it is missing.",
    },
    {
      title: "Decision",
      text: "Treat PostgreSQL as the record of what must be done and Redis only as the way to hand it to a worker. Losing Redis then delays work but does not erase it.",
    },
  ],
  scenarios: [
    { name: "Everything works", steps: [request, save, queue, work, finish] },
    {
      name: "Redis is down",
      steps: [
        request,
        save,
        {
          label: "Queue fails",
          text: "Adding to the queue fails, but the job is already saved. The API still accepts the request, because nothing has been lost.",
          code: `try { await enqueueRecord(record.id); }
catch { /* The worker will reconcile
          this durable request. */ }`,
        },
        {
          label: "Reconcile",
          text: "Every 10 seconds the worker looks for saved jobs that are not finished and queues up to 100 of them, oldest first. This succeeds once Redis is back.",
          code: `SELECT "id" FROM "JobRecord"
WHERE "scope" = $1 AND "status" IN ($2, $3)
ORDER BY "createdAt" ASC LIMIT 100`,
        },
        work,
        finish,
      ],
    },
    {
      name: "The key is reused",
      steps: [
        request,
        {
          label: "Compare",
          text: "The database returns the original job. The API compares a hash of its content with the new request.",
          code: `if (record.payloadHash !== payloadHash)
  throw new IdempotencyConflict(...)`,
        },
        {
          label: "Answer",
          text: "The same content returns the original job, so a retry is safe. Different content is refused, so one request can never silently replace another.",
          code: `same content       202 and the original job
different content  409 IDEMPOTENCY_CONFLICT`,
        },
      ],
    },
    {
      name: "The job fails",
      steps: [
        request,
        save,
        queue,
        {
          label: "Retry",
          text: "The attempt is counted in PostgreSQL and the job is tried again after one second, then two.",
          code: `status: attempts >= MAX_ATTEMPTS
  ? 'FAILED'
  : 'RETRYING'`,
        },
        {
          label: "Stop",
          text: "After three attempts the job is marked as failed, with the reason. It stays in the database where someone can find it.",
          code: `status     FAILED
lastError  Health job exhausted its retry limit.`,
        },
      ],
    },
  ],
  limits: [
    "The platform is under construction and has not been released.",
    "This endpoint runs a diagnostic job and is switched off in production. It exists to test the pattern.",
    "Checks against a live database and real providers have not been run yet. The repository records them as not executed.",
  ],
};
