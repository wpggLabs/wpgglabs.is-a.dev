"use client";

import { useCallback, useSyncExternalStore } from "react";

/**
 * A preference that survives a reload.
 *
 * localStorage is an external store, so it is read through
 * `useSyncExternalStore` rather than copied into state inside an effect: the
 * server snapshot is always the default, hydration matches, and a change in
 * another tab propagates. Nothing is written to a cookie or sent anywhere.
 */

const listeners = new Map<string, Set<() => void>>();

function emit(key: string) {
  for (const listener of listeners.get(key) ?? []) listener();
}

function read(key: string): string | null {
  try {
    return window.localStorage.getItem(key);
  } catch {
    // Private mode or blocked storage.
    return null;
  }
}

function makeSubscribe(key: string) {
  return (onChange: () => void) => {
    let set = listeners.get(key);
    if (!set) {
      set = new Set();
      listeners.set(key, set);
    }
    set.add(onChange);

    // Another tab changing the same preference.
    const onStorage = (event: StorageEvent) => {
      if (event.key === key) onChange();
    };
    window.addEventListener("storage", onStorage);

    return () => {
      set?.delete(onChange);
      window.removeEventListener("storage", onStorage);
    };
  };
}

const subscribers = new Map<string, ReturnType<typeof makeSubscribe>>();

function subscriberFor(key: string) {
  let subscribe = subscribers.get(key);
  if (!subscribe) {
    subscribe = makeSubscribe(key);
    subscribers.set(key, subscribe);
  }
  return subscribe;
}

export function usePersistentPreference<T extends string | boolean>(
  key: string,
  initial: T,
  isValid: (value: unknown) => value is T,
) {
  const raw = useSyncExternalStore(
    subscriberFor(key),
    () => read(key),
    () => null,
  );

  const parsed: unknown =
    raw === null ? null : raw === "true" ? true : raw === "false" ? false : raw;

  /** True when the visitor has actually chosen, rather than inheriting a default. */
  const explicit = parsed !== null && isValid(parsed);
  const value = explicit ? (parsed as T) : initial;

  const update = useCallback(
    (next: T) => {
      try {
        window.localStorage.setItem(key, String(next));
      } catch {
        // Ignore — the preference just won't persist.
      }
      emit(key);
    },
    [key],
  );

  return [value, update, explicit] as const;
}
