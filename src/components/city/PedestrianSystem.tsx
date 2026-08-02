"use client";

import { PEDESTRIAN_BUDGET } from "@/config/city";
import { useScene } from "@/context/ScenePreferencesContext";
import { between, mulberry32, round } from "@/lib/deterministic";

/**
 * Blurred figures crossing the intersection.
 *
 * Pure CSS animation on a fixed cast — no timers, no per-frame JavaScript, and
 * no transparent video. They are intentionally low-detail: shapes with coats
 * and umbrellas, never identifiable people.
 */

interface Walker {
  id: number;
  band: number;
  scale: number;
  duration: number;
  delay: number;
  direction: 1 | -1;
  umbrella: boolean;
  blur: number;
  opacity: number;
}

// Five depths, from figures crossing at the far end of the avenue to people
// passing close to the viewer.
const BANDS = [
  { y: 56.5, depth: 0.14 },
  { y: 60, depth: 0.26 },
  { y: 66, depth: 0.44 },
  { y: 75, depth: 0.7 },
  { y: 87, depth: 1.05 },
];

const CAST: Walker[] = (() => {
  const rand = mulberry32(8675309);
  return Array.from({ length: PEDESTRIAN_BUDGET.desktop }, (_, i) => {
    const band = Math.floor(rand() * BANDS.length);
    const depth = BANDS[band].depth;
    return {
      id: i,
      band,
      scale: round(depth * between(rand, 0.85, 1.15, 2), 3),
      duration: Math.round(between(rand, 26000, 62000, 0) / (0.5 + depth)),
      // Negative, so the pavement is already full on the first painted frame
      // instead of filling up over the next minute.
      delay: -Math.round(between(rand, 0, 40000, 0)),
      direction: rand() > 0.5 ? 1 : -1,
      umbrella: rand() > 0.4,
      blur: round(3.2 - depth * 2.3, 2),
      opacity: round(0.5 + depth * 0.34, 2),
    } as Walker;
  });
})();

function Figure({ umbrella }: { umbrella: boolean }) {
  return (
    <svg viewBox="0 0 40 100" className="h-full w-full" aria-hidden="true">
      {umbrella && (
        <>
          <path d="M4 26 a16 12 0 0 1 32 0 Z" fill="#0a0e1a" opacity="0.92" />
          <line x1="20" y1="26" x2="20" y2="44" stroke="#0a0e1a" strokeWidth="1.6" />
        </>
      )}
      <circle cx="20" cy={umbrella ? 34 : 12} r="6" fill="#080b14" />
      <path
        d={
          umbrella
            ? "M20 40 c-6 0 -9 5 -10 10 l-2 24 c0 2 1 3 2 3 l2 20 l5 0 l1 -18 l4 0 l1 18 l5 0 l2 -20 c1 0 2 -1 2 -3 l-2 -24 c-1 -5 -4 -10 -10 -10 Z"
            : "M20 18 c-6 0 -9 5 -10 10 l-2 26 c0 2 1 3 2 3 l2 22 l5 0 l1 -20 l4 0 l1 20 l5 0 l2 -22 c1 0 2 -1 2 -3 l-2 -26 c-1 -5 -4 -10 -10 -10 Z"
        }
        fill="#080b14"
      />
    </svg>
  );
}

export function PedestrianSystem() {
  const { viewport, motion } = useScene();

  // Unlike the scheduled events, the crowd stays for reduced motion — a still
  // pavement in a city street looks broken, and these are slow silhouettes.
  const budget = PEDESTRIAN_BUDGET[viewport];
  if (motion === "still" || budget === 0) return null;

  return (
    <div
      className="layer"
      style={{ zIndex: "var(--z-pedestrian)" }}
      aria-hidden="true"
    >
      {CAST.slice(0, budget).map((walker) => {
        const band = BANDS[walker.band];
        return (
          <div
            key={walker.id}
            className="pointer-events-none absolute inset-x-0"
            style={{
              top: `${band.y}%`,
              height: `${13 * walker.scale}%`,
              opacity: walker.opacity,
              filter: `blur(${walker.blur}px)`,
              animation: `${walker.direction === 1 ? "walk-right" : "walk-left"} ${walker.duration}ms linear ${walker.delay}ms infinite`,
              willChange: "transform",
            }}
          >
            <div
              className="h-full"
              style={{
                width: `${2.6 * walker.scale}%`,
                transform: walker.direction === -1 ? "scaleX(-1)" : undefined,
              }}
            >
              <Figure umbrella={walker.umbrella} />
            </div>
          </div>
        );
      })}
    </div>
  );
}
