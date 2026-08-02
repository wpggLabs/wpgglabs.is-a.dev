import { between, mulberry32, round } from "@/lib/deterministic";

/**
 * The near foreground: two large vehicles cropped by the frame, a crowd of
 * silhouettes on the pavement, and a pole cutting the edge of the shot.
 *
 * This is the layer that sells depth. Without something big, dark and
 * out-of-focus between the viewer and the street, the whole scene sits at one
 * distance and reads as a flat picture of a city rather than a place you are
 * standing in.
 */

const CROWD = (() => {
  const rand = mulberry32(31415);
  return Array.from({ length: 22 }, (_, i) => {
    // Two clusters on the near pavements, plus a few crossing the middle.
    const zone = i % 3;
    const x =
      zone === 0
        ? between(rand, -2, 26, 1)
        : zone === 1
          ? between(rand, 72, 102, 1)
          : between(rand, 30, 68, 1);
    const scale = zone === 2 ? between(rand, 0.5, 0.8, 2) : between(rand, 0.85, 1.5, 2);
    return {
      id: `crowd-${i}`,
      x,
      scale,
      bottom: round(between(rand, -6, 6, 1), 1),
      blur: round(2.4 + scale * 2.6, 1),
      alpha: round(0.9 - scale * 0.12, 2),
      umbrella: rand() > 0.45,
      lean: round(between(rand, -3, 3, 1), 1),
    };
  });
})();

function Figure({ umbrella }: { umbrella: boolean }) {
  return (
    <svg viewBox="0 0 40 100" className="h-full w-full" aria-hidden="true">
      {umbrella && (
        <>
          <path d="M2 24 a18 13 0 0 1 36 0 Z" fill="#03050a" />
          <line x1="20" y1="24" x2="20" y2="46" stroke="#03050a" strokeWidth="1.8" />
        </>
      )}
      <circle cx="20" cy={umbrella ? 36 : 13} r="6.6" fill="#03050a" />
      <path
        d={
          umbrella
            ? "M20 42 c-7 0 -10 5 -11 11 l-2 24 c0 2 1 3 2 3 l2 20 l6 0 l1 -18 l4 0 l1 18 l6 0 l2 -20 c1 0 2 -1 2 -3 l-2 -24 c-1 -6 -4 -11 -11 -11 Z"
            : "M20 19 c-7 0 -10 5 -11 11 l-2 26 c0 2 1 3 2 3 l2 22 l6 0 l1 -20 l4 0 l1 20 l6 0 l2 -22 c1 0 2 -1 2 -3 l-2 -26 c-1 -6 -4 -11 -11 -11 Z"
        }
        fill="#03050a"
      />
    </svg>
  );
}

/** A big, dark, out-of-focus car crossing the bottom of the frame. */
function ForegroundCar({
  side,
  accent,
}: {
  side: "left" | "right";
  accent: string;
}) {
  return (
    <div
      className="absolute"
      style={{
        [side]: "-13%",
        bottom: "-9%",
        width: "48%",
        height: "27%",
        filter: "blur(3.5px)",
        transform: side === "right" ? "scaleX(-1)" : undefined,
      }}
    >
      <svg viewBox="0 0 400 150" className="h-full w-full" aria-hidden="true">
        {/* body */}
        <path
          d="M8 108 L20 66 C28 48 52 36 96 32 L236 24 C286 21 330 34 366 58 L392 74 C400 80 400 96 392 104 L376 110 L20 118 C10 118 4 114 8 108 Z"
          fill="#06090f"
        />
        {/* glasshouse, faintly catching the signs */}
        <path d="M104 40 L232 32 C268 31 296 40 318 56 L108 66 Z" fill={accent} opacity="0.16" />
        {/* wheel arches */}
        <circle cx="112" cy="116" r="30" fill="#03050a" />
        <circle cx="316" cy="112" r="30" fill="#03050a" />
        {/* tail light bleeding into the rain */}
        <rect x="4" y="76" width="16" height="12" rx="5" fill="#ff3b3b" />
        <ellipse cx="12" cy="82" rx="34" ry="20" fill="#ff3b3b" opacity="0.28" />
        {/* roofline highlight */}
        <path
          d="M96 32 L236 24 C286 21 330 34 366 58"
          fill="none"
          stroke="rgba(190,215,255,0.28)"
          strokeWidth="2.5"
        />
      </svg>
    </div>
  );
}

export function ForegroundLayer() {
  return (
    <div className="layer" style={{ zIndex: "var(--z-foreground)" }} aria-hidden="true">
      {/* crowd on the near pavement */}
      {CROWD.map((p) => (
        <div
          key={p.id}
          className="absolute"
          style={{
            left: `${p.x}%`,
            bottom: `${p.bottom}%`,
            width: `${2.4 * p.scale}%`,
            height: `${19 * p.scale}%`,
            filter: `blur(${p.blur}px)`,
            opacity: p.alpha,
            transform: `rotate(${p.lean}deg)`,
          }}
        >
          <Figure umbrella={p.umbrella} />
        </div>
      ))}

      {/* two big vehicles cropped by the frame */}
      <ForegroundCar side="left" accent="#ff2d9b" />
      <ForegroundCar side="right" accent="#26e6ff" />

      {/* A pole cutting the right edge. Kept hard against the frame so it
          occludes without slicing through a readable sign. */}
      <div
        className="absolute"
        style={{
          right: "0.6%",
          top: "26%",
          bottom: "-4%",
          width: "1.2%",
          background: "linear-gradient(90deg,#05070d,#151d2e 45%,#080c14)",
          filter: "blur(2.6px)",
          boxShadow: "-6px 0 22px rgba(0,0,0,0.7)",
        }}
      />

      {/* and one on the left, thinner */}
      <div
        className="absolute"
        style={{
          left: "0.9%",
          top: "44%",
          bottom: "-4%",
          width: "0.9%",
          background: "linear-gradient(90deg,#05070d,#131b2a 45%,#080c14)",
          filter: "blur(2.2px)",
          boxShadow: "5px 0 18px rgba(0,0,0,0.65)",
        }}
      />
    </div>
  );
}
