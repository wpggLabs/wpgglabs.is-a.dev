/**
 * Seeded pseudo-randomness.
 *
 * The environment art, pedestrians and window lights all want to look scattered
 * but must render identically on the server and the client, so nothing here
 * touches Math.random(). Same seed, same city, every time.
 */
export function mulberry32(seed: number) {
  let state = seed >>> 0;
  return function next(): number {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Rounded to 3dp so server and client markup are byte-identical. */
export function round(value: number, places = 3): number {
  const factor = 10 ** places;
  return Math.round(value * factor) / factor;
}

export function pick<T>(rand: () => number, items: readonly T[]): T {
  return items[Math.floor(rand() * items.length) % items.length];
}

export function between(rand: () => number, min: number, max: number, places = 3): number {
  return round(min + rand() * (max - min), places);
}
