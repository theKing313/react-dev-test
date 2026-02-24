import type { Call } from "../types";

type Listener = (update: Partial<Call>) => void;

const listeners = new Set<Listener>();
let intervalId: ReturnType<typeof setInterval> | null = null;

export function connectSocket() {
  if (intervalId) return;
  intervalId = setInterval(() => {
    const callId = String(Math.floor(Math.random() * 1000));

    const update: Partial<Call> = {
      id: callId,
      status: Math.random() > 0.5 ? "active" : "hold",
      updatedAt: Date.now(),
    };

    listeners.forEach((listener) => listener(update));
  }, 1000);
}

export function subscribe(listener: Listener) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}
