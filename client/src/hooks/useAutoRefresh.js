import { useState, useEffect, useRef, useCallback } from "react";

export function useAutoRefresh(onRefresh, intervalMs = 60000) {
  const [paused, setPaused] = useState(false);
  const [countdown, setCountdown] = useState(intervalMs / 1000);
  const lastRef = useRef(Date.now());
  const cbRef = useRef(onRefresh);
  cbRef.current = onRefresh;

  const triggerRefresh = useCallback(() => {
    lastRef.current = Date.now();
    setCountdown(intervalMs / 1000);
    cbRef.current();
  }, [intervalMs]);

  useEffect(() => {
    if (paused) return;
    const tick = setInterval(() => {
      const remaining = Math.max(0, Math.ceil((intervalMs - (Date.now() - lastRef.current)) / 1000));
      setCountdown(remaining);
      if (remaining === 0) { lastRef.current = Date.now(); cbRef.current(); }
    }, 1000);
    return () => clearInterval(tick);
  }, [paused, intervalMs]);

  return { paused, setPaused, countdown, triggerRefresh };
}
