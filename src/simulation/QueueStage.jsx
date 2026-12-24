const stages = [
  ["Browser", "Sends a job"],
  ["API", "Checks the key"],
  ["PostgreSQL", "Saves it first"],
  ["Redis", "Queues it"],
  ["Worker", "Does it once"],
];
const REDIS = 3;
const MOST_BLOCKS = 24;

export default function QueueStage({ view }) {
  const blocks = Math.min(view.waiting, MOST_BLOCKS);

  return (
    <div className="stage">
      <div className="stage-wire" />
      {stages.map(([name, job], index) => {
        const down = index === REDIS && view.redisDown;
        return (
          <div
            key={name}
            className="stage-node"
            style={{ "--at": index }}
            data-down={down}
            data-highlighted={view.highlighted[index]}
          >
            <strong>{name}</strong>
            <span>{down ? "Unavailable" : job}</span>
          </div>
        );
      })}
      {view.packets.map(({ key, at, duplicate }) => (
        <div
          key={key}
          className="stage-packet"
          style={{ "--at": at }}
          data-duplicate={duplicate}
        />
      ))}
      <div className="stage-waiting" aria-hidden="true">
        {Array.from({ length: blocks }, (_, index) => (
          <i key={index} />
        ))}
      </div>
    </div>
  );
}
