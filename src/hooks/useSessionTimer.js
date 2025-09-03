import { useEffect, useRef, useState } from "react";

export function useSessionTimer(duration, onExpire) {
  const [remaining, setRemaining] = useState(duration);
  const timerRef = useRef(null);

  useEffect(() => {
    if (remaining <= 0) {
      clearInterval(timerRef.current);
      onExpire();
    }
  }, [remaining, onExpire]);

  function start() {
    clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      setRemaining((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
  }

  function stop() {
    clearInterval(timerRef.current);
  }

  function reset() {
    stop();
    setRemaining(duration);
  }

  function formatTime(sec) {
    const mm = String(Math.floor(sec / 60)).padStart(2, "0");
    const ss = String(sec % 60).padStart(2, "0");
    return `${mm}:${ss}`;
  }

  return { remaining, start, stop, reset, formatTime };
}
