"use client";

import { CITY_LAYOUT } from "@/config/city";
import { relativeTime } from "@/lib/time";
import type { ProjectView } from "@/types/project";
import { ProjectGlyph } from "./ProjectGlyph";

const STATUS_LABEL: Record<ProjectView["status"], string> = {
  shipping: "Shipping",
  active: "Active",
  prototype: "Prototype",
  documented: "Documented",
  paused: "Paused",
};

interface BillboardProps {
  project: ProjectView;
  riseIndex?: number;
  renderedAt: string;
  onOpen: (id: string) => void;
}

/**
 * A project sign, built in one of eight formats.
 *
 * A street where every sign is the same rectangle reads as a dashboard, so the
 * format — painted board, bulb marquee, vertical blade, ticker strip, square
 * display, projecting sign, rooftop frame or curved corner screen — comes from
 * the layout config, and each one is built out of real hardware: frames,
 * struts, bulbs, bent glass, and the light it throws on the wall behind.
 *
 * Every format is the same underlying <button> with the same text inside, so
 * the keyboard path, the accessible name and the indexable copy never change
 * with the styling.
 */
export function Billboard({ project, riseIndex = 0, renderedAt, onOpen }: BillboardProps) {
  const placement = CITY_LAYOUT[project.billboardZone];
  const { format, tier } = placement;
  const updated = relativeTime(project.live?.pushedAt, renderedAt);
  const primary = tier === "primary";

  const position =
    placement.wall === "right" ? { right: `${placement.x}%` } : { left: `${placement.x}%` };
  const bracketSide = placement.wall === "right" ? "right" : "left";

  // Signs standing off the wall face down the street rather than flat-on.
  const faceOut =
    format === "projecting"
      ? placement.wall === "right"
        ? "rotateY(64deg)"
        : "rotateY(-64deg)"
      : undefined;

  const shared: React.CSSProperties = {
    ...position,
    top: `${placement.y}%`,
    width: `${placement.width}%`,
    ...(placement.height ? { height: `${placement.height}%` } : {}),
    ["--depth" as string]: placement.depth,
    animation: "sign-rise 760ms var(--ease-out) both",
    animationDelay: `${240 + riseIndex * 75}ms`,
    transform: faceOut,
    transformOrigin: placement.wall === "right" ? "right center" : "left center",
  };

  const name = (
    <span
      className="neon-text block truncate font-[family-name:var(--font-display)] tracking-[0.05em]"
      style={{ fontSize: primary ? "clamp(12px,1.3cqw,29px)" : "clamp(8px,0.8cqw,18px)" }}
    >
      {project.displayName}
    </span>
  );

  const tagline = (
    <span
      className="block truncate text-[color:var(--ink-dim)] leading-snug"
      style={{ fontSize: primary ? "clamp(8px,0.68cqw,15px)" : "clamp(6px,0.5cqw,11px)" }}
    >
      {project.tagline}
    </span>
  );

  const meta = (
    <span
      className="flex items-center gap-x-[0.4cqw] overflow-hidden font-[family-name:var(--font-mono)] whitespace-nowrap text-[color:var(--ink-faint)] uppercase tracking-[0.08em]"
      style={{ fontSize: "clamp(5px,0.44cqw,10px)" }}
    >
      <span className="inline-flex items-center gap-[0.22cqw] text-[color:var(--ink-dim)]">
        <span
          aria-hidden="true"
          className="inline-block rounded-full"
          style={{
            width: "0.3cqw",
            height: "0.3cqw",
            minWidth: 3,
            minHeight: 3,
            background: "var(--accent)",
            boxShadow: "0 0 6px var(--accent)",
          }}
        />
        {STATUS_LABEL[project.status]}
      </span>
      <span aria-hidden="true">·</span>
      <span className="truncate">
        {project.live?.language ?? project.tech.split(" · ").slice(0, 2).join(" · ")}
      </span>
      {project.live && (
        <>
          <span aria-hidden="true">·</span>
          <span>★ {project.live.stars}</span>
          {updated && (
            <>
              <span aria-hidden="true">·</span>
              <span>{updated}</span>
            </>
          )}
        </>
      )}
    </span>
  );

  const glyph = (size: string) => (
    <span className="shrink-0" style={{ width: size, height: size }}>
      <ProjectGlyph category={project.category} className="h-full w-full" />
    </span>
  );

  /** Copy that a compact format hides visually but keeps for assistive tech. */
  const hiddenCopy = (
    <span className="sr-only">
      {project.tagline}. {STATUS_LABEL[project.status]}.
    </span>
  );

  return (
    <button
      type="button"
      onClick={() => onOpen(project.id)}
      className={`billboard accent-${project.accent} group sign-${format}`}
      aria-label={`View ${project.displayName} — ${project.tagline}`}
      style={shared}
    >
      <span className="sign-spill" aria-hidden="true" />

      {/* ── mounting hardware, per format ─────────────────────────── */}
      {(format === "board" || format === "marquee" || format === "square") && (
        <>
          <span
            className="sign-bracket"
            aria-hidden="true"
            style={{ [bracketSide]: "11%", top: "-9%", height: "9%" }}
          />
          <span
            className="sign-bracket"
            aria-hidden="true"
            style={{ [bracketSide]: "64%", top: "-9%", height: "9%" }}
          />
        </>
      )}

      {format === "rooftop" && (
        // Open steel frame standing the sign on the roofline.
        <span className="rooftop-legs" aria-hidden="true">
          <span />
          <span />
          <span />
          <span />
        </span>
      )}

      {format === "projecting" && (
        <span
          className="sign-bracket"
          aria-hidden="true"
          style={{
            [bracketSide === "left" ? "right" : "left"]: "-14%",
            top: "8%",
            height: 3,
            width: "14%",
          }}
        />
      )}

      {format === "blade" && (
        <>
          <span
            className="sign-bracket"
            aria-hidden="true"
            style={{ [bracketSide]: "-9%", top: "6%", height: 3, width: "9%" }}
          />
          <span
            className="sign-bracket"
            aria-hidden="true"
            style={{ [bracketSide]: "-9%", bottom: "8%", height: 3, width: "9%" }}
          />
        </>
      )}

      {/* ── content ───────────────────────────────────────────────── */}
      {format === "blade" || format === "projecting" ? (
        <span
          className="relative z-[2] flex h-full w-full items-center justify-center"
          style={{ writingMode: "vertical-rl", letterSpacing: "0.16em" }}
        >
          <span
            className="neon-text font-[family-name:var(--font-display)] whitespace-nowrap"
            style={{ fontSize: "clamp(8px,0.86cqw,19px)" }}
          >
            {project.displayName}
          </span>
          {hiddenCopy}
        </span>
      ) : format === "strip" ? (
        <span className="relative z-[2] flex h-full w-full items-center gap-[0.4cqw] overflow-hidden px-[0.3cqw]">
          {glyph("clamp(8px,0.7cqw,15px)")}
          <span
            className="neon-text truncate font-[family-name:var(--font-display)] tracking-[0.08em]"
            style={{ fontSize: "clamp(7px,0.72cqw,16px)" }}
          >
            {project.displayName}
          </span>
          <span
            className="truncate text-[color:var(--ink-faint)]"
            style={{ fontSize: "clamp(5px,0.46cqw,11px)" }}
          >
            {project.tagline}
          </span>
        </span>
      ) : format === "square" ? (
        <span className="relative z-[2] flex h-full w-full flex-col justify-between p-[0.5cqw]">
          {glyph("clamp(14px,1.5cqw,32px)")}
          <span className="min-w-0">
            {name}
            {tagline}
          </span>
          {meta}
        </span>
      ) : (
        // board · marquee · rooftop · curved
        <span className="relative z-[2] flex h-full w-full items-center gap-[0.55cqw] px-[0.5cqw]">
          {glyph(primary ? "clamp(14px,1.4cqw,31px)" : "clamp(10px,1cqw,22px)")}
          <span className="min-w-0 flex-1 text-left">
            {name}
            {tagline}
            {primary && <span className="mt-[0.18cqw] block">{meta}</span>}
          </span>
        </span>
      )}

      {/* ── the lit edge ──────────────────────────────────────────── */}
      {format === "marquee" ? (
        <span className="marquee-bulbs marquee-bulbs-all" data-chase="false" aria-hidden="true" />
      ) : format === "strip" ? (
        <span className="tube-underline" aria-hidden="true" />
      ) : (
        <span className="tube" aria-hidden="true" />
      )}

      {/* curved screens get a cylinder shade and scanlines */}
      {(format === "curved" || format === "square") && (
        <span className="screen-shade" aria-hidden="true" />
      )}

      <span
        className="hit-label absolute left-0 right-0 -bottom-[1.4cqw] z-[3] text-center font-[family-name:var(--font-mono)] uppercase tracking-[0.18em] text-[color:var(--ink)]"
        style={{ fontSize: "clamp(6px,0.48cqw,11px)", textShadow: "0 0 8px var(--accent)" }}
        aria-hidden="true"
      >
        View {project.displayName}
      </span>

      <span className="haze" aria-hidden="true" />
    </button>
  );
}
