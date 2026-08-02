import { PROJECTS } from "@/config/projects";
import { between, mulberry32 } from "@/lib/deterministic";
import type { BillboardZone } from "@/types/project";

/**
 * The carriageway.
 *
 * The important part is the reflections: every major sign on the walls gets a
 * vertical smear of its own colour pooled on the tarmac beneath it. That is
 * what makes the ground look wet and, more than anything else in the scene,
 * what ties the street to the buildings above it.
 */

const ACCENT_RGB: Record<string, string> = {
  magenta: "255,45,155",
  cyan: "38,230,255",
  amber: "255,178,40",
  red: "255,74,74",
  green: "61,255,158",
};

/**
 * Roughly where each zone's light lands on the road. The walls are rotated
 * planes, so rather than re-deriving the projection here these are the measured
 * screen positions of each column, which is all a reflection needs.
 */
const ZONE_X: Partial<Record<BillboardZone, number>> = {
  "left-1": 9,
  "left-2": 11,
  "left-3": 13,
  "left-4": 15,
  "left-5": 17,
  "right-1": 91,
  "right-2": 89,
  "right-3": 87,
  "right-4": 85,
  "right-5": 83,
  "right-6": 81,
  "sign-1": 31,
  "sign-2": 33,
  "sign-3": 69,
  "sign-4": 67,
};

/**
 * One bright smear per project sign, in that project's colour.
 *
 * These are anchored to the *bottom* of the frame rather than the horizon: the
 * carriageway is a wedge, so near the horizon there is barely any road to catch
 * a reflection, and all the wet tarmac worth lighting is in the lower third.
 */
const SIGN_REFLECTIONS = PROJECTS.map((project) => {
  const x = ZONE_X[project.billboardZone];
  if (x === undefined) return null;
  const edge = Math.abs(50 - x) / 50; // 0 at centre, 1 at the frame edge
  return {
    id: project.id,
    // Light spreads outward as it comes toward the viewer.
    x: 50 + (x - 50) * 1.12,
    rgb: ACCENT_RGB[project.accent] ?? "255,255,255",
    w: 3.5 + edge * 7,
    h: 20 + edge * 22,
    alpha: 0.5 + edge * 0.34,
    blur: 7 + edge * 9,
  };
}).filter((r): r is NonNullable<typeof r> => r !== null);

/** Filler streaks from all the decorative signage, so the road isn't just the
 *  project columns repeated. */
const AMBIENT_REFLECTIONS = (() => {
  const rand = mulberry32(90210);
  const rgbs = Object.values(ACCENT_RGB);
  return Array.from({ length: 34 }, (_, i) => ({
    id: `amb-${i}`,
    x: between(rand, 2, 98, 2),
    w: between(rand, 0.8, 3.4, 2),
    h: between(rand, 12, 46, 2),
    alpha: between(rand, 0.24, 0.62, 2),
    blur: between(rand, 4, 10, 1),
    rgb: rgbs[Math.floor(rand() * rgbs.length)],
  }));
})();

export function WetRoad() {
  return (
    <>
      <svg
        className="absolute inset-x-0 bottom-0"
        style={{ top: "var(--horizon)" }}
        viewBox="0 0 100 45"
        preserveAspectRatio="none"
        role="presentation"
      >
        <defs>
          <linearGradient id="asphalt" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#25334f" stopOpacity="0.98" />
            <stop offset="10%" stopColor="#161e33" stopOpacity="0.98" />
            <stop offset="42%" stopColor="#0b1120" />
            <stop offset="100%" stopColor="#05070d" />
          </linearGradient>
          <linearGradient id="sheen" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#b7d8ff" stopOpacity="0.42" />
            <stop offset="100%" stopColor="#b7d8ff" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Pavement first, wide, so the carriageway that sits on top of it is
            genuinely narrow — an empty full-width road is what made the street
            read as a clean plane. */}
        <polygon points="44,0 -14,45 -40,45 -40,0" fill="#0d1220" />
        <polygon points="56,0 114,45 140,45 140,0" fill="#0d1220" />
        {/* paving joints */}
        <polygon points="43,0 -16,45 -22,45 40,0" fill="#000" opacity="0.4" />
        <polygon points="57,0 116,45 122,45 60,0" fill="#000" opacity="0.4" />

        {/* the carriageway */}
        <polygon points="44,0 56,0 114,45 -14,45" fill="url(#asphalt)" />
        {/* wet sheen where the far signs pool */}
        <polygon points="44,0 56,0 68,13 32,13" fill="url(#sheen)" />

        {/* four lanes, not one centre line */}
        <polygon points="47.9,2 48.2,2 46.6,10 46,10" fill="#e8ecff" opacity="0.16" />
        <polygon points="45.4,14 46.2,14 42.2,26 40.8,26" fill="#e8ecff" opacity="0.14" />
        <polygon points="39.6,30 41,30 33.6,45 31,45" fill="#e8ecff" opacity="0.12" />
        <polygon points="51.8,2 52.1,2 53.7,10 54.1,10" fill="#e8ecff" opacity="0.16" />
        <polygon points="53.8,14 54.6,14 58.6,26 60,26" fill="#e8ecff" opacity="0.14" />
        <polygon points="59,30 60.4,30 67.8,45 65.2,45" fill="#e8ecff" opacity="0.12" />
        {/* centre line, doubled */}
        <polygon points="49.7,2 49.9,2 49.5,10 49.2,10" fill="#ffd66a" opacity="0.3" />
        <polygon points="50.3,2 50.5,2 50.9,10 51.2,10" fill="#ffd66a" opacity="0.3" />
        <polygon points="48.9,14 49.3,14 47.9,28 47.1,28" fill="#ffd66a" opacity="0.26" />
        <polygon points="50.8,14 51.2,14 52.6,28 53.4,28" fill="#ffd66a" opacity="0.26" />

        {/* raised kerbs catching the neon from each side */}
        <polygon points="43.4,0 44.4,0 -14,45 -17,45" fill="#ff2d9b" opacity="0.5" />
        <polygon points="55.7,0 56.7,0 117,45 114,45" fill="#26e6ff" opacity="0.5" />
        <polygon points="44.4,0 45,0 -11,45 -14,45" fill="#e8ecff" opacity="0.1" />
        <polygon points="55.1,0 55.7,0 114,45 111,45" fill="#e8ecff" opacity="0.1" />
      </svg>

      {/* The wash of colour the whole street sits in — this is what makes the
          tarmac read as wet rather than as dark grey. */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0"
        style={{
          top: "57%",
          mixBlendMode: "screen",
          opacity: 0.95,
          background:
            "linear-gradient(90deg, rgba(255,45,155,0.62) 0%, rgba(255,45,155,0.26) 16%, rgba(255,178,40,0.22) 34%, rgba(210,232,255,0.30) 50%, rgba(61,255,158,0.20) 66%, rgba(38,230,255,0.28) 84%, rgba(38,230,255,0.64) 100%)",
          filter: "blur(26px)",
        }}
      />

      {/* the long specular smear the far signage throws straight down the
          middle of the wet carriageway */}
      <div
        className="pointer-events-none absolute -translate-x-1/2"
        style={{
          left: "50%",
          top: "56%",
          width: "26%",
          height: "40%",
          mixBlendMode: "screen",
          // Radial, not linear: a linear gradient leaves hard vertical edges
          // down both sides of the smear, which reads as a panel on the road.
          background:
            "radial-gradient(56% 70% at 50% 0%, rgba(206,230,255,0.30), rgba(150,190,255,0.12) 42%, transparent 78%)",
          filter: "blur(22px)",
        }}
      />

      {/* streaks running toward the viewer */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0" style={{ top: "56%" }}>
        {AMBIENT_REFLECTIONS.map((r) => (
          <div
            key={r.id}
            className="absolute"
            style={{
              left: `${r.x}%`,
              bottom: 0,
              width: `${r.w}%`,
              height: `${r.h}%`,
              background: `linear-gradient(0deg, rgba(${r.rgb},${r.alpha}), transparent)`,
              filter: `blur(${r.blur}px)`,
              mixBlendMode: "screen",
            }}
          />
        ))}

        {SIGN_REFLECTIONS.map((r) => (
          <div
            key={r.id}
            className="absolute"
            style={{
              left: `${r.x}%`,
              bottom: 0,
              width: `${r.w}%`,
              height: `${r.h}%`,
              transform: "translateX(-50%)",
              background: `linear-gradient(0deg, rgba(${r.rgb},${r.alpha}) 0%, rgba(${r.rgb},${r.alpha * 0.5}) 40%, transparent 92%)`,
              filter: `blur(${r.blur}px)`,
              mixBlendMode: "screen",
            }}
          />
        ))}
      </div>

      {/* crossing stripes, closest to the viewer */}
      <svg
        className="absolute inset-x-0 bottom-0"
        style={{ height: "17%" }}
        viewBox="0 0 100 17"
        preserveAspectRatio="none"
        role="presentation"
      >
        {[2, 15, 28, 41, 54, 67, 80, 93].map((x) => (
          <polygon
            key={x}
            points={`${x},17 ${x + 8},17 ${x + 6.2},6 ${x + 1.4},6`}
            fill="#dfe8ff"
            opacity="0.12"
          />
        ))}
      </svg>
    </>
  );
}
