import { useCallback, useEffect, useRef, useState } from "react";

const TICK_MS = 200;
// Tope por tic: si la pestaña se suspende, no se come de golpe todo el tiempo.
const MAX_STEP_MS = 1000;

function shownSeconds(remainingMs) {
  return Math.ceil(Math.max(0, remainingMs) / 1000);
}

export default function useCountdown(seconds, running, onEnd) {
  const totalMs = seconds * 1000;
  const remainingRef = useRef(totalMs);
  const lastTickRef = useRef(null);
  const endedRef = useRef(false);
  const onEndRef = useRef(onEnd);
  const [left, setLeft] = useState(seconds);

  onEndRef.current = onEnd;

  const publish = useCallback(remainingMs => {
    const nextLeft = shownSeconds(remainingMs);
    setLeft(current => (current === nextLeft ? current : nextLeft));
    if (remainingMs <= 0 && !endedRef.current) {
      endedRef.current = true;
      onEndRef.current?.();
    }
  }, []);

  const consume = useCallback(now => {
    if (lastTickRef.current == null) {
      lastTickRef.current = now;
      return;
    }
    const elapsed = Math.min(MAX_STEP_MS, Math.max(0, now - lastTickRef.current));
    lastTickRef.current = now;
    remainingRef.current = Math.max(0, remainingRef.current - elapsed);
    publish(remainingRef.current);
  }, [publish]);

  useEffect(() => {
    if (!running) return undefined;
    lastTickRef.current = performance.now();
    const id = window.setInterval(() => consume(performance.now()), TICK_MS);
    return () => {
      consume(performance.now());
      lastTickRef.current = null;
      window.clearInterval(id);
    };
  }, [running, consume]);

  const reset = useCallback(() => {
    remainingRef.current = totalMs;
    endedRef.current = false;
    lastTickRef.current = running ? performance.now() : null;
    setLeft(seconds);
  }, [running, seconds, totalMs]);

  return { left, reset };
}
