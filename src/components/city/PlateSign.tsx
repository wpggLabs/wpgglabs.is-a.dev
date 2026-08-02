"use client";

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

/**
 * The lit face of a sign on the plate.
 *
 * The plate already contains the physical hardware — frame, brackets, bulb
 * border, the shadow it casts on the brickwork. This supplies only what is
 * switched on: the panel glow and the copy. It fills its container completely,
 * because the container is the quad being warped onto the sign face.
 *
 * Sizing is in container-query units against the sign itself (`cqw` of the
 * warped box), so copy scales with the surface rather than the viewport.
 */
export function PlateSign({
  project,
  riseIndex = 0,
  renderedAt,
  onOpen,
}: {
  project: ProjectView;
  riseIndex?: number;
  renderedAt: string;
  onOpen: (id: string) => void;
}) {
  const updated = relativeTime(project.live?.pushedAt, renderedAt);

  return (
    <button
      type="button"
      onClick={() => onOpen(project.id)}
      aria-label={`View ${project.displayName} — ${project.tagline}`}
      className={`accent-${project.accent} group relative block h-full w-full overflow-hidden text-left`}
      style={{
        containerType: "size",
        // The panel is translucent so the plate's own frame and the grime on
        // the glass still read through the lit face.
        background:
          "linear-gradient(168deg, rgba(10,14,26,0.80), rgba(4,6,13,0.90))",
        boxShadow:
          "inset 0 0 0 1px color-mix(in srgb, var(--accent) 55%, transparent), inset 0 0 30px color-mix(in srgb, var(--accent) 16%, transparent), 0 0 26px color-mix(in srgb, var(--accent) 30%, transparent)",
        animation: "sign-rise 700ms var(--ease-out) both",
        animationDelay: `${220 + riseIndex * 80}ms`,
      }}
    >
      {/* the glow the panel throws back into the scene */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute"
        style={{
          inset: "-45%",
          zIndex: -1,
          mixBlendMode: "screen",
          background:
            "radial-gradient(closest-side, color-mix(in srgb, var(--accent) 55%, transparent), transparent 74%)",
          filter: "blur(18px)",
        }}
      />

      {/* Sized in cqw. PlateStage gives this element the sign face's real
          dimensions, so width is a stable reference across boards of different
          heights and the copy scales with the surface it is printed on. */}
      <span className="flex h-full w-full items-center gap-[3cqw] p-[3.4cqw]">
        <span className="shrink-0" style={{ width: "7cqw", height: "7cqw" }}>
          <ProjectGlyph category={project.category} className="h-full w-full" />
        </span>

        <span className="min-w-0 flex-1">
          <span
            className="neon-text block truncate font-[family-name:var(--font-display)] tracking-[0.05em]"
            style={{ fontSize: "10.5cqw" }}
          >
            {project.displayName}
          </span>

          <span
            className="mt-[0.9cqw] block truncate text-[color:var(--ink-dim)]"
            style={{ fontSize: "5.4cqw" }}
          >
            {project.tagline}
          </span>

          <span
            className="mt-[1.1cqw] flex items-center gap-[1.6cqw] overflow-hidden font-[family-name:var(--font-mono)] whitespace-nowrap text-[color:var(--ink-faint)] uppercase tracking-[0.08em]"
            style={{ fontSize: "3.7cqw" }}
          >
            <span className="inline-flex items-center gap-[0.8cqw] text-[color:var(--ink-dim)]">
              <span
                aria-hidden="true"
                className="inline-block rounded-full"
                style={{
                  width: "1.7cqw",
                  height: "1.7cqw",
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
        </span>
      </span>

      {/* scanline + glass grime, so the panel reads as a surface in the photo */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "repeating-linear-gradient(0deg, rgba(255,255,255,0.05) 0 1px, transparent 1px 3px)",
        }}
      />

      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100"
        style={{ background: "color-mix(in srgb, var(--accent) 14%, transparent)" }}
      />
    </button>
  );
}
