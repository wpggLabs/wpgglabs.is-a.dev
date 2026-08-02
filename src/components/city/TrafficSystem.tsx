"use client";

import { TRAFFIC_LANES } from "@/config/city";

/**
 * Vehicle silhouettes.
 *
 * Side-on vectors rather than models or video: a car is a few hundred bytes,
 * moves on `transform` alone, and can be tinted per type. Nothing carries a
 * real company livery — the taxi is taxi-yellow and unmarked, the emergency
 * vehicle has lights and no insignia.
 */

export type VehicleKind = "taxi" | "car" | "bus" | "van" | "emergency";

const BODY: Record<VehicleKind, string> = {
  taxi: "#f5c518",
  car: "#12172a",
  bus: "#1d2740",
  van: "#243049",
  emergency: "#0f1626",
};

function Silhouette({ kind }: { kind: VehicleKind }) {
  if (kind === "bus") {
    return (
      <svg viewBox="0 0 200 70" className="h-full w-full" aria-hidden="true">
        <rect x="6" y="10" width="184" height="42" rx="5" fill={BODY.bus} />
        <rect
          x="6"
          y="10"
          width="184"
          height="42"
          rx="5"
          fill="none"
          stroke="#3a4a70"
          strokeWidth="1"
        />
        {[16, 42, 68, 94, 120, 146].map((x) => (
          <rect key={x} x={x} y={16} width="20" height="16" rx="2" fill="#7fd4ff" opacity="0.32" />
        ))}
        <rect x="170" y="16" width="16" height="16" rx="2" fill="#ffe9b0" opacity="0.4" />
        <circle cx="44" cy="56" r="10" fill="#05070d" />
        <circle cx="156" cy="56" r="10" fill="#05070d" />
        <rect x="186" y="30" width="6" height="7" rx="2" fill="#fff6d8" />
        <rect x="4" y="32" width="6" height="6" rx="2" fill="#ff3b3b" />
      </svg>
    );
  }

  if (kind === "van") {
    return (
      <svg viewBox="0 0 160 70" className="h-full w-full" aria-hidden="true">
        <path d="M8 16 L104 16 L104 50 L8 50 Z" fill={BODY.van} />
        <path d="M104 22 L134 22 L150 38 L150 50 L104 50 Z" fill={BODY.van} />
        <path d="M108 26 L131 26 L143 38 L108 38 Z" fill="#7fd4ff" opacity="0.3" />
        <circle cx="36" cy="52" r="9" fill="#05070d" />
        <circle cx="130" cy="52" r="9" fill="#05070d" />
        <rect x="148" y="34" width="6" height="7" rx="2" fill="#fff6d8" />
        <rect x="5" y="34" width="5" height="6" rx="2" fill="#ff3b3b" />
      </svg>
    );
  }

  const fill = BODY[kind];
  return (
    <svg viewBox="0 0 170 60" className="h-full w-full" aria-hidden="true">
      <path
        d="M10 40 L18 28 C22 22 30 18 42 17 L100 15 C116 14 130 20 142 28 L158 34 C163 36 164 40 162 44 L154 46 L16 46 C11 46 8 43 10 40 Z"
        fill={fill}
      />
      <path d="M44 20 L96 18 C108 18 118 22 126 28 L46 30 Z" fill="#8fd8ff" opacity="0.33" />
      {kind === "taxi" && (
        <>
          <rect x="66" y="9" width="26" height="7" rx="2" fill="#fff3c4" />
          <rect x="26" y="33" width="46" height="5" rx="1.5" fill="#0d1120" opacity="0.55" />
        </>
      )}
      {kind === "emergency" && (
        <>
          <rect x="60" y="8" width="14" height="6" rx="2" fill="#ff3b3b" />
          <rect x="78" y="8" width="14" height="6" rx="2" fill="#3f7bff" />
        </>
      )}
      <circle cx="44" cy="46" r="9" fill="#05070d" />
      <circle cx="132" cy="46" r="9" fill="#05070d" />
      <circle cx="44" cy="46" r="3.4" fill="#1c2439" />
      <circle cx="132" cy="46" r="3.4" fill="#1c2439" />
      <rect x="158" y="30" width="7" height="7" rx="2.5" fill="#fff6d8" />
      <rect x="7" y="31" width="5" height="7" rx="2" fill="#ff3b3b" />
    </svg>
  );
}

export function Vehicle({
  kind,
  lane,
  direction,
  loop = false,
  delayMs = 0,
  durationMs,
}: {
  kind: VehicleKind;
  lane: number;
  direction: 1 | -1;
  /** Ambient traffic loops forever; scheduled events run once and unmount. */
  loop?: boolean;
  delayMs?: number;
  durationMs?: number;
}) {
  const config = TRAFFIC_LANES[lane] ?? TRAFFIC_LANES[0];
  const width = 13 * config.scale;
  const duration = durationMs ?? config.speed;

  return (
    // Full-width track: the animation translates in stage percentages, and the
    // vehicle itself sits at its left edge.
    <div
      className="fx-traffic pointer-events-none absolute inset-x-0"
      style={{
        top: `${config.y}%`,
        zIndex:
          config.layer === "front" ? "var(--z-traffic-front)" : "var(--z-traffic-rear)",
        animation: `${direction === 1 ? "drive-right" : "drive-left"} ${duration}ms linear ${delayMs}ms ${loop ? "infinite" : "forwards"}`,
        // Distance blurs and dims: the far lanes should read as depth, not as
        // small cars sitting on top of the road.
        filter:
          config.scale < 0.4
            ? "blur(1.4px) brightness(0.55)"
            : config.scale < 0.7
              ? "blur(0.7px) brightness(0.75)"
              : "none",
        opacity: config.scale < 0.4 ? 0.7 : config.scale < 0.7 ? 0.86 : 1,
        willChange: "transform",
      }}
    >
      <div
        className="relative"
        style={{
          width: `${width}%`,
          transform: direction === -1 ? "scaleX(-1)" : undefined,
        }}
      >
        {/* headlight wash on the wet road ahead of the car */}
        <div
          className="absolute"
          style={{
            left: "88%",
            top: "42%",
            width: "120%",
            height: "150%",
            background:
              "radial-gradient(60% 50% at 0% 50%, rgba(255,238,190,0.30), transparent 70%)",
            filter: "blur(4px)",
          }}
        />
        <Silhouette kind={kind} />

        {/* speed smear */}
        {/* speed smear trailing the vehicle (mirrored with it) */}
        <div
          className="absolute inset-y-0"
          style={{
            right: "70%",
            width: "70%",
            background: "linear-gradient(90deg, transparent, rgba(255,80,80,0.14))",
            filter: "blur(5px)",
          }}
        />

        {/* reflection under the vehicle */}
        <div
          className="absolute inset-x-0"
          style={{
            top: "92%",
            height: "70%",
            background:
              "linear-gradient(180deg, rgba(255,220,150,0.22), transparent 72%)",
            filter: "blur(3px)",
            opacity: 0.7,
          }}
        />
      </div>
    </div>
  );
}
