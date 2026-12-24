import { useEffect, useRef, useState } from "react";
import { createJobQueue } from "./jobQueue";

const LONGEST_STEP = 0.05;

// Runs the queue while it is on screen and not paused.
export function useJobQueue(elementRef) {
  const [queue] = useState(createJobQueue);
  const [view, setView] = useState(queue.snapshot);
  const [paused, setPaused] = useState(
    () => matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  const [onScreen, setOnScreen] = useState(true);
  const frame = useRef(0);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) =>
      setOnScreen(entry.isIntersecting),
    );
    observer.observe(elementRef.current);
    return () => observer.disconnect();
  }, [elementRef]);

  useEffect(() => {
    if (paused || !onScreen) return;
    let last = performance.now();
    const run = (now) => {
      queue.step(Math.min((now - last) / 1000, LONGEST_STEP));
      last = now;
      setView(queue.snapshot());
      frame.current = requestAnimationFrame(run);
    };
    frame.current = requestAnimationFrame(run);
    return () => cancelAnimationFrame(frame.current);
  }, [queue, paused, onScreen]);

  // A visitor who acts on a paused queue wants to see the result.
  function act(action) {
    action();
    setPaused(false);
  }

  return {
    view,
    paused,
    togglePaused: () => setPaused(!paused),
    toggleRedis: () => act(queue.toggleRedis),
    sendDuplicate: () => act(queue.sendDuplicate),
  };
}
