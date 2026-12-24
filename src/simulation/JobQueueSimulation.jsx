import { useRef } from "react";
import { Link } from "react-router-dom";
import QueueStage from "./QueueStage";
import { useJobQueue } from "./useJobQueue";

export default function JobQueueSimulation() {
  const container = useRef(null);
  const { view, paused, togglePaused, toggleRedis, sendDuplicate } =
    useJobQueue(container);
  const counters = [
    ["Accepted", view.accepted],
    ["Waiting", view.waiting],
    ["Completed", view.completed],
    ["Lost", view.lost],
  ];

  return (
    <section
      className="simulation"
      ref={container}
      aria-label="Job queue simulation"
    >
      <div className="simulation-controls">
        <p>Try to make it lose a job.</p>
        <button className="button primary" type="button" onClick={toggleRedis}>
          {view.redisDown ? "Bring Redis back" : "Take Redis down"}
        </button>
        <button className="button" type="button" onClick={sendDuplicate}>
          Send a duplicate
        </button>
        <button className="button" type="button" onClick={togglePaused}>
          {paused ? "Run" : "Pause"}
        </button>
      </div>
      <QueueStage view={view} />
      <div className="simulation-status">
        <dl>
          {counters.map(([label, value]) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
        <pre>{view.log.join("\n")}</pre>
      </div>
      <p className="simulation-note">
        A simulation of the job queue in ComplyOS, a compliance platform I am
        building. Timings are shortened.{" "}
        <Link to="/work/complyos">See the real code behind each step</Link>
      </p>
    </section>
  );
}
