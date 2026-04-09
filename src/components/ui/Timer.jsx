import { useTimer } from "../../hooks/useTimer.js";

export function Timer({ duration, resetKey, onExpire, paused }) {
  const { remaining, formatted } = useTimer({
    duration,
    resetKey,
    onExpire,
    paused,
  });

  const urgent = remaining <= 5 && remaining > 0 && !paused;
  const idle = paused && remaining > 0;

  return (
    <div
      className={`timer ${urgent ? "timer--urgent" : ""} ${idle ? "timer--paused" : ""}`}
      aria-live="polite"
    >
      <span className="timer__label">Time</span>
      <span className="timer__value">{formatted}</span>
    </div>
  );
}
