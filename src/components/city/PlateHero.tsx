"use client";

import { useEffect, useState } from "react";
import { useScene } from "@/context/ScenePreferencesContext";
import type { ProjectView } from "@/types/project";

/**
 * The centre marquee.
 *
 * On the plate the big bulb-framed panel is a single surface, so the identity
 * and the featured project share it: the lab's name as the header, the rotating
 * project underneath. The bulbs, frame and warm spill are already in the
 * photograph — this only supplies what is switched on.
 *
 * Rotation stops on hover, on focus, while a drawer is open, and in still mode.
 */
export function PlateHero({
  featured,
  onOpen,
}: {
  featured: ProjectView[];
  onOpen: (id: string) => void;
}) {
  const { motion, drawer } = useScene();
  const [index, setIndex] = useState(0);
  const [held, setHeld] = useState(false);

  const paused = held || drawer.kind !== "none" || motion === "still" || featured.length < 2;

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => setIndex((i) => (i + 1) % featured.length), 7000);
    return () => window.clearInterval(timer);
  }, [paused, featured.length]);

  const project = featured[index] ?? featured[0];
  if (!project) return null;

  return (
    <button
      type="button"
      onClick={() => onOpen(project.id)}
      onMouseEnter={() => setHeld(true)}
      onMouseLeave={() => setHeld(false)}
      onFocus={() => setHeld(true)}
      onBlur={() => setHeld(false)}
      aria-label={`Featured project: ${project.displayName}. ${project.tagline}`}
      className={`accent-${project.accent} group relative block h-full w-full overflow-hidden text-center`}
      style={{
        containerType: "size",
        background:
          "radial-gradient(120% 100% at 50% 0%, rgba(88,52,20,0.42), rgba(10,7,14,0.72) 62%, rgba(5,4,9,0.80))",
        animation: "sign-rise 700ms var(--ease-out) both",
        animationDelay: "200ms",
      }}
    >
      <span className="flex h-full w-full flex-col items-center justify-center px-[4cqw] py-[3cqh]">
        <span
          className="neon-text accent-magenta font-[family-name:var(--font-display)] leading-none tracking-[0.08em]"
          style={{ fontSize: "20cqh" }}
        >
          WPGG <span className="accent-cyan neon-text">LABS</span>
        </span>

        <span
          className="mt-[2cqh] block font-[family-name:var(--font-mono)] uppercase tracking-[0.26em] text-[color:var(--ink-faint)]"
          style={{ fontSize: "6.5cqh" }}
        >
          Featured project
        </span>

        <span
          className="neon-text mt-[1cqh] block max-w-full truncate font-[family-name:var(--font-display)] leading-none tracking-[0.04em]"
          style={{ fontSize: "23cqh" }}
        >
          {project.displayName}
        </span>

        <span
          className="mt-[1.5cqh] block max-w-full truncate text-[color:var(--ink-dim)]"
          style={{ fontSize: "8cqh" }}
        >
          {project.tagline}
        </span>

        {/* The one thing on the marquee that asks to be clicked, so it is
            sized like a button rather than a caption. */}
        <span
          className="mt-[3.5cqh] inline-block rounded-[3px] font-[family-name:var(--font-mono)] uppercase tracking-[0.2em]"
          style={{
            fontSize: "9.5cqh",
            padding: "2.4cqh 4cqw",
            border: "1px solid color-mix(in srgb, var(--bulb) 70%, transparent)",
            background: "rgba(255,196,120,0.14)",
            color: "#fff",
            boxShadow:
              "0 0 14px color-mix(in srgb, var(--bulb) 34%, transparent), inset 0 0 16px rgba(255,190,110,0.16)",
            textShadow: "0 0 8px rgba(255,205,150,0.9)",
          }}
        >
          Enter project
        </span>

        {featured.length > 1 && (
          <span className="mt-[2cqh] flex justify-center gap-[1.4cqw]" aria-hidden="true">
            {featured.map((item, i) => (
              <span
                key={item.id}
                className="block rounded-full"
                style={{
                  width: "2.4cqh",
                  height: "2.4cqh",
                  background: i === index ? "var(--bulb)" : "rgba(255,255,255,0.22)",
                  boxShadow: i === index ? "0 0 6px var(--bulb)" : "none",
                }}
              />
            ))}
          </span>
        )}
      </span>

      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100"
        style={{ background: "rgba(255,190,110,0.10)" }}
      />
    </button>
  );
}
