"use client";

import { BILLBOARD_QUADS, ENVIRONMENT_HOTSPOTS } from "@/config/plate";

/**
 * Quad and hotspot outlines drawn over the installed plate.
 *
 * Enable with `?calibrate=1`. Every billboard quad and every environment
 * hotspot is stroked and labelled in stage percentages, so a new plate can be
 * measured directly: nudge the `buildQuad` arguments in `src/config/plate.ts`
 * until each outline sits on the corresponding blank sign face in the image.
 *
 * Drawn in a 0–100 viewBox with `preserveAspectRatio="none"`, which is the same
 * coordinate space the quads are authored in — so what you see here is exactly
 * where the homography will put the sign, with no conversion in between.
 */
export function CalibrationOverlay() {
  return (
    <div className="layer" style={{ zIndex: "var(--z-controls)" }} aria-hidden="true">
      <svg
        className="absolute inset-0 h-full w-full"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        role="presentation"
      >
        {/* vanishing point and horizon the plate is supposed to match */}
        <line x1="0" y1="55" x2="100" y2="55" stroke="#ffb228" strokeWidth="0.1" opacity="0.7" />
        <line x1="50" y1="0" x2="50" y2="100" stroke="#ffb228" strokeWidth="0.1" opacity="0.7" />
        <circle cx="50" cy="55" r="0.6" fill="#ffb228" />

        {Object.entries(BILLBOARD_QUADS).map(([id, quad]) => {
          if (!quad) return null;
          const points = quad.map((p) => `${p.x},${p.y}`).join(" ");
          const cx = quad.reduce((s, p) => s + p.x, 0) / 4;
          const cy = quad.reduce((s, p) => s + p.y, 0) / 4;
          return (
            <g key={id}>
              <polygon
                points={points}
                fill="rgba(57,255,136,0.10)"
                stroke="#39ff88"
                strokeWidth="0.18"
              />
              {/* corner order, so a mirrored quad is obvious at a glance */}
              {quad.map((p, i) => (
                <circle
                  key={i}
                  cx={p.x}
                  cy={p.y}
                  r="0.45"
                  fill={i === 0 ? "#ffffff" : "#39ff88"}
                />
              ))}
              <text
                x={cx}
                y={cy}
                fill="#39ff88"
                fontSize="1.1"
                textAnchor="middle"
                fontFamily="monospace"
              >
                {id}
              </text>
            </g>
          );
        })}

        {ENVIRONMENT_HOTSPOTS.map((spot) => (
          <g key={spot.id}>
            <rect
              x={spot.left}
              y={spot.top}
              width={spot.width}
              height={spot.height}
              fill="rgba(255,45,155,0.10)"
              stroke="#ff2d9b"
              strokeWidth="0.18"
            />
            <text
              x={spot.left + spot.width / 2}
              y={spot.top + spot.height / 2}
              fill="#ff2d9b"
              fontSize="1"
              textAnchor="middle"
              fontFamily="monospace"
            >
              {spot.id}
            </text>
          </g>
        ))}
      </svg>

      <p
        className="absolute left-1/2 -translate-x-1/2 rounded-[4px] border border-[#39ff88] bg-[rgba(3,5,12,0.92)] px-3 py-1.5 font-mono uppercase tracking-[0.16em] text-[#39ff88]"
        style={{ bottom: "7%", fontSize: "clamp(8px,0.6cqw,13px)" }}
      >
        Calibration · white dot = top-left corner · edit buildQuad in config/plate.ts
      </p>
    </div>
  );
}
