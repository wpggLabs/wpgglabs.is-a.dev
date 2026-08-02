import type { ReactNode } from "react";
import { BuildingFacade } from "./BuildingFacade";

/**
 * One side of the street: a real rotated plane carrying a building facade.
 *
 * CSS perspective does the projection, so a sign halfway down this wall
 * converges toward the vanishing point on its own. The facade fills the plane
 * from the top of frame to the pavement, which is what turns two flat panels
 * into a canyon.
 */
export function PerspectiveWall({
  side,
  children,
}: {
  side: "left" | "right";
  children: ReactNode;
}) {
  const inner = side === "left" ? "right" : "left";

  return (
    <div className={`wall wall-${side}`} style={{ zIndex: "var(--z-walls)" }}>
      <BuildingFacade seed={side === "left" ? 31337 : 60613} side={side} />

      {/* Volumetric pools hanging in front of the facade. Real neon fills the
          air between the sign and the viewer; without this the glass looks lit
          but the street around it stays dead. */}
      <div className="pointer-events-none absolute inset-0 mix-blend-screen" aria-hidden="true">
        {(side === "left"
          ? [
              { x: 6, y: 8, c: "255,45,155", s: 34 },
              { x: 10, y: 38, c: "38,230,255", s: 30 },
              { x: 14, y: 66, c: "255,178,40", s: 28 },
              { x: 42, y: 30, c: "61,255,158", s: 22 },
            ]
          : [
              { x: 6, y: 10, c: "38,230,255", s: 34 },
              { x: 10, y: 40, c: "255,45,155", s: 30 },
              { x: 14, y: 68, c: "255,74,74", s: 26 },
              { x: 42, y: 34, c: "255,178,40", s: 22 },
            ]
        ).map((p) => (
          <div
            key={`${p.x}-${p.y}`}
            className="absolute"
            style={{
              [side]: `${p.x}%`,
              top: `${p.y}%`,
              width: `${p.s}%`,
              height: `${p.s}%`,
              transform: "translate(-30%,-30%)",
              background: `radial-gradient(closest-side, rgba(${p.c},0.30), rgba(${p.c},0.10) 44%, transparent 76%)`,
              filter: "blur(26px)",
            }}
          />
        ))}
      </div>

      {/* interactive project signage, mounted on the facade */}
      {children}

      {/* Distance haze thickening toward the vanishing point. This is what sells
          depth along the wall — the far end should almost dissolve. */}
      <div
        className="pointer-events-none absolute inset-y-0"
        aria-hidden="true"
        style={{
          [inner]: 0,
          width: "62%",
          background:
            side === "left"
              ? "linear-gradient(90deg, transparent, rgba(24,34,66,0.55) 55%, rgba(30,42,80,0.86))"
              : "linear-gradient(270deg, transparent, rgba(24,34,66,0.55) 55%, rgba(30,42,80,0.86))",
        }}
      />

      {/* A dark vertical mass at the very edge of frame, framing the shot and
          hiding the seam where the plane leaves the viewport. */}
      <div
        className="pointer-events-none absolute inset-y-0"
        aria-hidden="true"
        style={{
          [side]: 0,
          width: "4%",
          background:
            side === "left"
              ? "linear-gradient(90deg, #04060c, rgba(4,6,12,0))"
              : "linear-gradient(270deg, #04060c, rgba(4,6,12,0))",
        }}
      />
    </div>
  );
}
