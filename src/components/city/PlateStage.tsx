"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { BILLBOARD_QUADS, ENVIRONMENT_HOTSPOTS } from "@/config/plate";
import { useScene } from "@/context/ScenePreferencesContext";
import { useStageMode } from "@/hooks/useStageMode";
import { quadToMatrix3d, type Quad } from "@/lib/homography";
import type { ProjectView } from "@/types/project";
import { CalibrationOverlay } from "./CalibrationOverlay";
import { PlateHero } from "./PlateHero";
import { PlateSign } from "./PlateSign";

/**
 * The cinematic stage: a background plate with live HTML perspective-mapped
 * onto its blank sign faces.
 *
 * Quads are stored as percentages, so they have to be converted to pixels
 * against the current stage size before the homography is solved — hence the
 * ResizeObserver. Nothing here re-renders on animation frames; it only
 * recalculates when the stage actually changes size.
 */
export function PlateStage({
  src,
  projects,
  featured,
  renderedAt,
  onOpenProject,
  onOpenHotspot,
}: {
  /** The resolved plate URL, or null when forcing the stage without one. */
  src: string | null;
  projects: ProjectView[];
  featured: ProjectView[];
  renderedAt: string;
  onOpenProject: (id: string) => void;
  onOpenHotspot: (id: string) => void;
}) {
  const stageRef = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState({ w: 0, h: 0 });
  const { motion } = useScene();
  const { calibrate } = useStageMode();

  useEffect(() => {
    const node = stageRef.current;
    if (!node) return;

    const measure = () => {
      const rect = node.getBoundingClientRect();
      setSize((prev) =>
        Math.abs(prev.w - rect.width) < 0.5 && Math.abs(prev.h - rect.height) < 0.5
          ? prev
          : { w: rect.width, h: rect.height },
      );
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  /**
   * Percentage quad → pixel quad → element box + matrix3d.
   *
   * The source rectangle is sized to the quad's own *edge lengths*, not to its
   * bounding box. On a slanted board the bounding box is far taller than the
   * sign face, and mapping it onto the quad squashes the content vertically
   * while leaving it unsquashed horizontally — text comes out wide and short.
   * Matching the source aspect to the face means the homography only applies
   * the slant, and the copy keeps its proportions.
   *
   * The element sits at the container origin and the matrix does the placing,
   * so the quad is passed in stage coordinates rather than localised.
   */
  const solve = useCallback(
    (quad: Quad) => {
      if (size.w === 0 || size.h === 0) return null;

      const px = quad.map((p) => ({
        x: (p.x / 100) * size.w,
        y: (p.y / 100) * size.h,
      })) as Quad;

      const dist = (a: { x: number; y: number }, b: { x: number; y: number }) =>
        Math.hypot(b.x - a.x, b.y - a.y);

      const width = (dist(px[0], px[1]) + dist(px[3], px[2])) / 2;
      const height = (dist(px[0], px[3]) + dist(px[1], px[2])) / 2;
      if (width < 2 || height < 2) return null;

      const matrix = quadToMatrix3d(px, width, height);
      if (!matrix) return null;

      return { width, height, matrix };
    },
    [size],
  );

  return (
    <div ref={stageRef} className="absolute inset-0">
      {/* The plate. `src` is the URL that actually probed successfully — see
          usePlateSource for why this is not a <picture> with type sources. */}
      {src && (
        // Plain <img>: the URL is chosen at runtime by a probe, and the plate is
        // a single fixed full-bleed backdrop, so next/image's build-time srcset
        // and sizing machinery has nothing to contribute here.
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={src}
          alt=""
          aria-hidden="true"
          decoding="async"
          className="absolute inset-0 h-full w-full"
          style={{ zIndex: "var(--z-sky)", objectFit: "fill" }}
        />
      )}

      {/* live signs, warped onto the blank faces in the image */}
      <div className="layer" style={{ zIndex: "var(--z-billboards)" }}>
        {/* the centre marquee carries the identity and the featured project */}
        {(() => {
          const quad = BILLBOARD_QUADS.hero;
          if (!quad) return null;
          const solved = solve(quad);
          if (!solved) return null;
          return (
            <div
              className="absolute left-0 top-0"
              style={{
                width: solved.width,
                height: solved.height,
                transform: solved.matrix,
                transformOrigin: "0 0",
              }}
            >
              <PlateHero featured={featured} onOpen={onOpenProject} />
            </div>
          );
        })()}

        {projects.map((project, index) => {
          const quad = BILLBOARD_QUADS[project.billboardZone];
          if (!quad) return null;

          const solved = solve(quad);
          if (!solved) return null;

          return (
            <div
              key={project.id}
              className="absolute left-0 top-0"
              style={{
                width: solved.width,
                height: solved.height,
                transform: solved.matrix,
                transformOrigin: "0 0",
                // Perspective-warped text needs the extra resolution or it
                // turns to mush at the far end of the quad.
                willChange: motion === "still" ? undefined : "transform",
              }}
            >
              <PlateSign
                project={project}
                riseIndex={index}
                renderedAt={renderedAt}
                onOpen={onOpenProject}
              />
            </div>
          );
        })}
      </div>

      {/* invisible accessible hotspots over objects drawn into the plate */}
      <div className="layer" style={{ zIndex: "var(--z-foreground)" }}>
        {ENVIRONMENT_HOTSPOTS.map((spot) => (
          <button
            key={spot.id}
            type="button"
            data-hotspot={spot.id}
            onClick={() => onOpenHotspot(spot.id)}
            aria-label={`Open ${spot.label}`}
            className="group absolute rounded-[3px] transition-colors"
            style={{
              left: `${spot.left}%`,
              top: `${spot.top}%`,
              width: `${spot.width}%`,
              height: `${spot.height}%`,
              background: "transparent",
            }}
          >
            {/* Only shows on hover or focus — the object itself is in the
                photograph, so the affordance is a highlight, not a shape. */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100"
              style={{
                border: "1px solid var(--neon-cyan)",
                boxShadow: "0 0 18px rgba(38,230,255,0.55), inset 0 0 26px rgba(38,230,255,0.18)",
              }}
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 -translate-x-1/2 whitespace-nowrap font-[family-name:var(--font-mono)] uppercase tracking-[0.18em] text-[color:var(--ink)] opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100"
              style={{
                bottom: "-1.6cqw",
                fontSize: "clamp(7px,0.55cqw,12px)",
                textShadow: "0 0 8px var(--neon-cyan)",
              }}
            >
              {spot.label}
            </span>
          </button>
        ))}
      </div>

      {calibrate && <CalibrationOverlay />}
    </div>
  );
}
