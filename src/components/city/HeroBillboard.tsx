"use client";

import { useEffect, useState } from "react";
import { useScene } from "@/context/ScenePreferencesContext";
import type { ProjectView } from "@/types/project";

/**
 * The centre of the intersection: the lab's identity sign, and beneath it a
 * bulb-lit marquee cycling the featured projects.
 *
 * The marquee stops the moment it is hovered, focused, or a drawer opens —
 * text that moves out from under someone mid-read is the fastest way to make
 * an interface feel hostile.
 */
export function HeroBillboard({
  featured,
  onOpen,
  /** On a photographic plate the architecture is already in the image, so the
   *  drawn building behind the sign is skipped. */
  withBuilding = true,
}: {
  featured: ProjectView[];
  onOpen: (id: string) => void;
  withBuilding?: boolean;
}) {
  const { motion, drawer } = useScene();
  const [index, setIndex] = useState(0);
  const [held, setHeld] = useState(false);

  const paused = held || drawer.kind !== "none" || motion === "still" || featured.length < 2;

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(
      () => setIndex((i) => (i + 1) % featured.length),
      7000,
    );
    return () => window.clearInterval(timer);
  }, [paused, featured.length]);

  const project = featured[index] ?? featured[0];

  return (
    <div
      className="layer"
      style={{ zIndex: "var(--z-billboards)" }}
      data-scene-part="hero"
    >
      {/* ── the building the identity sign is mounted on ───────── */}
      <div
        className="absolute -translate-x-1/2"
        style={{
          left: "50%",
          top: "0%",
          width: "42%",
          height: "34%",
          display: withBuilding ? undefined : "none",
        }}
        aria-hidden="true"
      >
        {/* facade mass */}
        <div
          className="absolute inset-0"
          style={{
            background: "linear-gradient(180deg,#1a2236 0%,#101728 46%,#080c15 100%)",
            boxShadow: "0 18px 40px rgba(0,0,0,0.8)",
          }}
        />
        {/* storey windows above and below the sign */}
        <div
          className="absolute inset-x-0"
          style={{
            top: 0,
            height: "22%",
            backgroundImage:
              "repeating-linear-gradient(90deg, rgba(255,214,160,0.34) 0 2.2%, rgba(6,9,16,0.94) 2.2% 5.4%), repeating-linear-gradient(0deg, rgba(0,0,0,0.7) 0 2px, transparent 2px 34%)",
          }}
        />
        <div
          className="absolute inset-x-0"
          style={{
            bottom: 0,
            height: "20%",
            backgroundImage:
              "repeating-linear-gradient(90deg, rgba(190,220,255,0.22) 0 2%, rgba(6,9,16,0.94) 2% 5%), repeating-linear-gradient(0deg, rgba(0,0,0,0.7) 0 2px, transparent 2px 40%)",
          }}
        />
        {/* cornice and building edges */}
        <div
          className="absolute inset-x-0"
          style={{
            top: 0,
            height: "4%",
            background: "linear-gradient(180deg, rgba(180,205,255,0.32), rgba(0,0,0,0.6))",
          }}
        />
        <div
          className="absolute inset-y-0 left-0"
          style={{ width: "1.5%", background: "linear-gradient(90deg,#2a3450,rgba(8,12,21,0))" }}
        />
        <div
          className="absolute inset-y-0 right-0"
          style={{ width: "1.5%", background: "linear-gradient(270deg,#2a3450,rgba(8,12,21,0))" }}
        />

        {/* neighbouring signage, so the identity board isn't the only thing up
            there — a lone sign on a blank wall reads as a floating panel */}
        {[
          { left: 2, top: 26, w: 11, h: 5, c: "#ffb228" },
          { left: 2, top: 34, w: 8, h: 4, c: "#3dff9e" },
          { left: 87, top: 27, w: 11, h: 6, c: "#26e6ff" },
          { left: 89, top: 36, w: 9, h: 4, c: "#ff4a4a" },
          { left: 4, top: 62, w: 7, h: 12, c: "#ff2d9b" },
          { left: 90, top: 60, w: 6, h: 13, c: "#ffb228" },
        ].map((s) => (
          <div
            key={`${s.left}-${s.top}`}
            className="absolute"
            style={{
              left: `${s.left}%`,
              top: `${s.top}%`,
              width: `${s.w}%`,
              height: `${s.h}%`,
              background: `linear-gradient(160deg, ${s.c}66, ${s.c}18)`,
              border: `1px solid ${s.c}bb`,
              boxShadow: `0 0 12px ${s.c}88, 0 0 30px ${s.c}3a`,
            }}
          />
        ))}
      </div>

      {/* ── identity sign ─────────────────────────────────────── */}
      <div
        className="accent-cyan absolute -translate-x-1/2 text-center"
        style={{ left: "50%", top: "2.5%", width: "34%" }}
      >
        {/* Gantry legs, so the sign is spanning the avenue rather than hovering. */}
        <span
          aria-hidden="true"
          className="absolute"
          style={{
            left: "8%",
            top: "100%",
            width: 3,
            height: "3.5cqw",
            background: "linear-gradient(180deg,#39456a,#141a2b 70%,transparent)",
          }}
        />
        <span
          aria-hidden="true"
          className="absolute"
          style={{
            right: "8%",
            top: "100%",
            width: 3,
            height: "3.5cqw",
            background: "linear-gradient(180deg,#39456a,#141a2b 70%,transparent)",
          }}
        />

        <div
          className="relative px-[1.6cqw] py-[1cqw]"
          style={{
            // Translucent, so the city behind still shows through the glass
            // instead of the sign punching a black hole in the skyline.
            background:
              "linear-gradient(170deg, rgba(9,13,26,0.74), rgba(4,6,14,0.86))",
            border: "2px solid color-mix(in srgb, var(--neon-cyan) 85%, white)",
            boxShadow:
              "0 0 4px var(--neon-cyan), 0 0 18px color-mix(in srgb, var(--neon-cyan) 60%, transparent), 0 0 60px color-mix(in srgb, var(--neon-cyan) 28%, transparent), inset 0 0 30px color-mix(in srgb, var(--neon-cyan) 12%, transparent)",
          }}
        >
          <p
            className="neon-tube accent-magenta font-[family-name:var(--font-display)] tracking-[0.34em]"
            style={{ fontSize: "clamp(8px,0.72cqw,16px)" }}
          >
            WELCOME TO
          </p>

          <h1
            className="neon-text accent-magenta font-[family-name:var(--font-display)] leading-[0.92] tracking-[0.05em]"
            style={{ fontSize: "clamp(26px,3.5cqw,78px)" }}
          >
            WPGG <span className="accent-cyan neon-text">LABS</span>
          </h1>

          <p
            className="mt-[0.5cqw] font-[family-name:var(--font-display)] tracking-[0.2em] text-[color:var(--ink)]"
            style={{ fontSize: "clamp(8px,0.86cqw,19px)" }}
          >
            INDEPENDENT SOFTWARE BUILT IN PUBLIC
          </p>
          <p
            className="neon-tube accent-amber mt-[0.2cqw] font-[family-name:var(--font-display)] tracking-[0.2em]"
            style={{ fontSize: "clamp(7px,0.72cqw,16px)" }}
          >
            ONE EXPERIMENT AT A TIME
          </p>
        </div>
      </div>

      {/* ── featured project marquee ──────────────────────────── */}
      {project && (
        <button
          type="button"
          onClick={() => onOpen(project.id)}
          onMouseEnter={() => setHeld(true)}
          onMouseLeave={() => setHeld(false)}
          onFocus={() => setHeld(true)}
          onBlur={() => setHeld(false)}
          aria-label={`Featured project: ${project.displayName}. ${project.tagline}`}
          className={`billboard absolute -translate-x-1/2 text-center accent-${project.accent}`}
          style={{
            left: "50%",
            top: "24%",
            width: "20%",
            padding: "0.9cqw 1cqw",
            // Warm interior — a bulb-lit marquee glows from the inside rather
            // than being a black rectangle with lights around the rim.
            background:
              "radial-gradient(120% 100% at 50% 0%, rgba(90,52,20,0.62), rgba(26,14,26,0.86) 58%, rgba(8,5,14,0.92))",
            border: "3px solid color-mix(in srgb, var(--bulb) 62%, transparent)",
            boxShadow:
              "0 0 22px color-mix(in srgb, var(--bulb) 40%, transparent), 0 0 64px color-mix(in srgb, var(--bulb) 18%, transparent), inset 0 0 30px rgba(255,190,110,0.12)",
          }}
        >
          <span className="marquee-bulbs" data-chase="false" aria-hidden="true" />

          <span
            className="block font-[family-name:var(--font-mono)] uppercase tracking-[0.26em] text-[color:var(--ink-dim)]"
            style={{ fontSize: "clamp(7px,0.56cqw,13px)" }}
          >
            Featured project
          </span>

          <span
            className="neon-text mt-[0.35cqw] block font-[family-name:var(--font-display)] leading-none tracking-[0.05em]"
            style={{ fontSize: "clamp(16px,2.1cqw,46px)" }}
          >
            {project.displayName}
          </span>

          <span
            className="mt-[0.4cqw] block text-[color:var(--ink-dim)] leading-snug"
            style={{ fontSize: "clamp(8px,0.74cqw,16px)" }}
          >
            {project.tagline}
          </span>

          <span
            className="mt-[0.7cqw] inline-block rounded-[3px] border border-[color:var(--rule-strong)] px-[0.8cqw] py-[0.28cqw] font-[family-name:var(--font-mono)] uppercase tracking-[0.2em] text-[color:var(--ink)]"
            style={{ fontSize: "clamp(7px,0.56cqw,13px)" }}
          >
            Enter project
          </span>

          {featured.length > 1 && (
            <span className="mt-[0.6cqw] flex justify-center gap-[0.4cqw]" aria-hidden="true">
              {featured.map((item, i) => (
                <span
                  key={item.id}
                  className="block rounded-full"
                  style={{
                    width: "0.4cqw",
                    height: "0.4cqw",
                    minWidth: 3,
                    minHeight: 3,
                    background: i === index ? "var(--bulb)" : "var(--rule-strong)",
                    boxShadow: i === index ? "0 0 6px var(--bulb)" : "none",
                  }}
                />
              ))}
            </span>
          )}
        </button>
      )}
    </div>
  );
}
