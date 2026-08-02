"use client";

import { useEffect } from "react";

/**
 * One requestAnimationFrame loop for the whole scene.
 *
 * Every animated system subscribes here rather than starting its own loop, so
 * the page has a single, stoppable heartbeat: when the last subscriber leaves
 * — or the tab is hidden and callers pass `active: false` — the loop actually
 * stops instead of idling.
 */

type Subscriber = (deltaMs: number, elapsedMs: number) => void;

const subscribers = new Set<Subscriber>();
let frame: number | null = null;
let last = 0;
let start = 0;

function tick(now: number) {
  const delta = last === 0 ? 16.7 : now - last;
  last = now;

  // A long delta means the tab was throttled; clamp so nothing teleports.
  const clamped = Math.min(delta, 48);

  for (const subscriber of subscribers) subscriber(clamped, now - start);

  frame = subscribers.size > 0 ? requestAnimationFrame(tick) : null;
}

function ensureRunning() {
  if (frame !== null || subscribers.size === 0) return;
  last = 0;
  if (start === 0) start = performance.now();
  frame = requestAnimationFrame(tick);
}

function subscribe(subscriber: Subscriber) {
  subscribers.add(subscriber);
  ensureRunning();
  return () => {
    subscribers.delete(subscriber);
    if (subscribers.size === 0 && frame !== null) {
      cancelAnimationFrame(frame);
      frame = null;
    }
  };
}

export function useSceneClock(callback: Subscriber, active = true) {
  useEffect(() => {
    if (!active) return;
    return subscribe(callback);
  }, [callback, active]);
}
