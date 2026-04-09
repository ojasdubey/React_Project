import { useCallback, useEffect, useRef, useState } from "react";
import { formatTime } from "../utils/helpers.js";

export function useTimer({ duration, resetKey, onExpire, paused }) {
  const [remaining, setRemaining] = useState(duration);
  const firedRef = useRef(false);
  const onExpireRef = useRef(onExpire);

  onExpireRef.current = onExpire;

  useEffect(() => {
    firedRef.current = false;
    setRemaining(duration);
  }, [duration, resetKey]);

  useEffect(() => {
    if (paused) return;
    if (remaining <= 0) return;
    const id = window.setTimeout(() => {
      setRemaining((r) => r - 1);
    }, 1000);
    return () => window.clearTimeout(id);
  }, [remaining, paused]);

  useEffect(() => {
    if (remaining === 0 && !paused && !firedRef.current) {
      firedRef.current = true;
      onExpireRef.current?.();
    }
  }, [remaining, paused]);

  const reset = useCallback(() => {
    firedRef.current = false;
    setRemaining(duration);
  }, [duration]);

  return {
    remaining,
    formatted: formatTime(remaining),
    reset,
  };
}
