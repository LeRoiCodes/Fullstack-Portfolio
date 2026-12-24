export default function StepDetail({ step }) {
  return (
    <div className="step-detail" aria-live="polite">
      <p>{step.text}</p>
      <pre>
        <code>{step.code}</code>
      </pre>
    </div>
  );
}
