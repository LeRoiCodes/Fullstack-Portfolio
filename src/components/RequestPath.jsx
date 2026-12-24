import { useRef, useState } from "react";
import StepDetail from "./StepDetail";

const arrowMoves = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 };

export default function RequestPath({ scenarios }) {
  const [scenarioIndex, setScenarioIndex] = useState(0);
  const [stepIndex, setStepIndex] = useState(0);
  const [instant, setInstant] = useState(false);
  const stepButtons = useRef([]);
  const { steps } = scenarios[scenarioIndex];
  const lastIndex = steps.length - 1;

  // Keyboard clicks report detail 0. They change instantly, without animation.
  function goTo(index, event) {
    setInstant(event.detail === 0);
    setStepIndex(index);
  }

  function chooseScenario(index, event) {
    goTo(0, event);
    setScenarioIndex(index);
  }

  function moveWithArrows(event) {
    const move = arrowMoves[event.key];
    if (!move) return;
    event.preventDefault();
    const next = Math.min(Math.max(stepIndex + move, 0), lastIndex);
    setInstant(true);
    setStepIndex(next);
    stepButtons.current[next].focus();
  }

  return (
    <div className="request-path">
      <div className="scenarios" role="group" aria-label="Choose what happens">
        {scenarios.map(({ name }, index) => (
          <button
            key={name}
            className="button"
            type="button"
            aria-pressed={index === scenarioIndex}
            onClick={(event) => chooseScenario(index, event)}
          >
            {name}
          </button>
        ))}
      </div>
      <ol
        className="steps"
        style={{ "--count": steps.length, "--index": stepIndex }}
        data-instant={instant}
        onKeyDown={moveWithArrows}
      >
        {steps.map(({ label }, index) => (
          <li key={label}>
            <button
              type="button"
              ref={(element) => (stepButtons.current[index] = element)}
              aria-current={index === stepIndex ? "step" : undefined}
              onClick={(event) => goTo(index, event)}
            >
              {label}
            </button>
          </li>
        ))}
      </ol>
      <StepDetail step={steps[stepIndex]} />
      <div className="step-controls">
        <button
          className="button"
          type="button"
          disabled={stepIndex === 0}
          onClick={(event) => goTo(stepIndex - 1, event)}
        >
          Back
        </button>
        <button
          className="button"
          type="button"
          disabled={stepIndex === lastIndex}
          onClick={(event) => goTo(stepIndex + 1, event)}
        >
          Next step
        </button>
        <span className="muted">
          Step {stepIndex + 1} of {steps.length}
        </span>
      </div>
    </div>
  );
}
