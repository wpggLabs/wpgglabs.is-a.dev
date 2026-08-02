import { between, mulberry32, round } from "@/lib/deterministic";
import { BuildingFacade } from "./BuildingFacade";
import { WetRoad } from "./WetRoad";

/**
 * Everything behind the two side walls: the sliver of sky, the towers stacked
 * up the far end of the avenue, the lit block that closes the vanishing point,
 * and the fog and bloom that hold it all together.
 *
 * The key move is the far block. Without something bright and detailed sitting
 * on the vanishing point, a one-point-perspective street reads as two walls
 * around a hole.
 */

interface Tower {
  x: number;
  w: number;
  h: number;
  tone: string;
  windows: { x: number; y: number; w: number; h: number; lit: number }[];
}

const TONES = ["#141c31", "#101728", "#18213a", "#0d1322"];
const WINDOW_TINTS = ["#ffd9a0", "#9fd8ff", "#ffb86b", "#c9e5ff"];

function makeTowers(seed: number, count: number, maxHeight: number, windowChance: number) {
  const rand = mulberry32(seed);
  const towers: Tower[] = [];
  let x = -6;

  for (let i = 0; i < count; i += 1) {
    const w = between(rand, 4, 11, 2);
    const h = between(rand, maxHeight * 0.34, maxHeight, 2);
    const windows: Tower["windows"] = [];
    const cols = Math.max(1, Math.floor(w / 1.5));
    const rows = Math.max(1, Math.floor(h / 3));

    for (let c = 0; c < cols; c += 1) {
      for (let r = 0; r < rows; r += 1) {
        if (rand() > windowChance) continue;
        windows.push({
          x: round(x + 0.6 + c * (w / cols), 2),
          y: round(100 - h + 1.4 + r * (h / rows), 2),
          w: round(Math.min(0.7, w / cols - 0.4), 2),
          h: round(Math.min(1.3, h / rows - 1), 2),
          lit: Math.round(rand() * 3),
        });
      }
    }

    towers.push({ x: round(x, 2), w, h, tone: TONES[Math.floor(rand() * TONES.length)], windows });
    x += w + between(rand, 0.3, 1.6, 2);
    if (x > 106) break;
  }
  return towers;
}

const FAR_TOWERS = makeTowers(20260728, 26, 62, 0.22);
const MID_TOWERS = makeTowers(4711, 18, 84, 0.16);

/** Blocks stacked at the end of the avenue, closing the vanishing point. */
const FAR_BLOCKS = [
  { id: "fb-main", left: 50, top: 17, width: 30, height: 38, opacity: 0.96, blur: 0.4, seed: 99001, side: "left" as const },
  { id: "fb-l", left: 38, top: 24, width: 17, height: 31, opacity: 0.68, blur: 1, seed: 12345, side: "right" as const },
  { id: "fb-r", left: 63, top: 22, width: 16, height: 33, opacity: 0.68, blur: 1, seed: 54321, side: "left" as const },
];

/** The knot of tiny signage sitting on the vanishing point. */
const FAR_SIGNS = (() => {
  const rand = mulberry32(777);
  const colors = ["#ff2d9b", "#26e6ff", "#ffb228", "#3dff9e", "#ff4a4a", "#ffe9c4"];
  return Array.from({ length: 22 }, (_, i) => ({
    id: `fs-${i}`,
    x: between(rand, 0, 92, 1),
    y: between(rand, 0, 90, 1),
    w: between(rand, 4, 26, 1),
    h: between(rand, 3, 9, 1),
    alpha: between(rand, 0.4, 0.95, 2),
    color: colors[Math.floor(rand() * colors.length)],
  }));
})();

function Towers({ towers, opacity, id }: { towers: Tower[]; opacity: number; id: string }) {
  return (
    <g opacity={opacity}>
      {towers.map((t, i) => (
        <g key={`${id}-${i}`}>
          <rect x={t.x} y={100 - t.h} width={t.w} height={t.h} fill={t.tone} />
          {t.windows.map((w, j) => (
            <rect
              key={`${id}-${i}-${j}`}
              x={w.x}
              y={w.y}
              width={w.w}
              height={w.h}
              fill={WINDOW_TINTS[w.lit]}
              opacity={0.4 + (w.lit % 2) * 0.25}
            />
          ))}
        </g>
      ))}
    </g>
  );
}

export function CityEnvironment({ variant = "full" }: { variant?: "full" | "simple" }) {
  const full = variant === "full";

  return (
    <div className="layer" style={{ zIndex: "var(--z-sky)" }} aria-hidden="true">
      {/* ── sky ───────────────────────────────────────────────── */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, #04050c 0%, #070a15 18%, #0d1428 34%, #1a2447 46%, #24325c 53%, #16203c 58%, #090d18 70%, #05070e 100%)",
        }}
      />

      {/* ── towers stacked up the far end of the avenue ───────── */}
      <svg
        className="absolute inset-x-0"
        style={{ top: full ? "6%" : "24%", height: full ? "50%" : "48%" }}
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        role="presentation"
      >
        <Towers towers={FAR_TOWERS} opacity={0.55} id="far" />
      </svg>
      <svg
        className="absolute inset-x-0"
        style={{ top: full ? "2%" : "22%", height: full ? "54%" : "50%" }}
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        role="presentation"
      >
        <Towers towers={MID_TOWERS} opacity={0.8} id="mid" />
      </svg>

      {/* ── the lit block closing the vanishing point ──────────── */}
      {full && (
        <>
          {/* Masked on all four edges: an unmasked facade ends in a hard
              rectangle, and a hard rectangle sitting on the vanishing point
              reads as a panel pasted over the street. */}
          {FAR_BLOCKS.map((block) => (
            <div
              key={block.id}
              className="absolute -translate-x-1/2"
              style={{
                left: `${block.left}%`,
                top: `${block.top}%`,
                width: `${block.width}%`,
                height: `${block.height}%`,
                opacity: block.opacity,
                filter: `blur(${block.blur}px)`,
                maskImage:
                  "linear-gradient(90deg, transparent, #000 14%, #000 86%, transparent), linear-gradient(180deg, transparent, #000 10%, #000 74%, transparent)",
                maskComposite: "intersect",
                WebkitMaskImage:
                  "linear-gradient(90deg, transparent, #000 14%, #000 86%, transparent), linear-gradient(180deg, transparent, #000 10%, #000 74%, transparent)",
                WebkitMaskComposite: "source-in",
              }}
            >
              <div className="relative h-full w-full" style={{ containerType: "inline-size" }}>
                <BuildingFacade seed={block.seed} side={block.side} />
              </div>
            </div>
          ))}
        </>
      )}

      {/* ── the glow the whole composition converges on ────────── */}
      <div
        className="absolute -translate-x-1/2"
        style={{
          left: "50%",
          top: "34%",
          width: "56%",
          height: "30%",
          background:
            "radial-gradient(closest-side, rgba(210,232,255,0.34), rgba(140,185,255,0.14) 46%, transparent 76%)",
          filter: "blur(16px)",
        }}
      />

      {/* A hot core right on the vanishing point. Without this the end of the
          avenue reads as a tunnel mouth instead of more city. */}
      {full && (
        <>
          <div
            className="absolute -translate-x-1/2"
            style={{
              left: "50%",
              top: "42%",
              width: "17%",
              height: "17%",
              background:
                "radial-gradient(closest-side, rgba(255,236,205,0.62), rgba(255,190,130,0.26) 40%, rgba(120,170,255,0.12) 68%, transparent 82%)",
              filter: "blur(9px)",
            }}
          />
          {/* a dense knot of tiny far signage sitting in that glow */}
          <div
            className="absolute -translate-x-1/2"
            style={{ left: "50%", top: "45%", width: "9%", height: "10%" }}
          >
            {FAR_SIGNS.map((s) => (
              <div
                key={s.id}
                className="absolute"
                style={{
                  left: `${s.x}%`,
                  top: `${s.y}%`,
                  width: `${s.w}%`,
                  height: `${s.h}%`,
                  background: s.color,
                  opacity: s.alpha,
                  boxShadow: `0 0 5px ${s.color}`,
                }}
              />
            ))}
          </div>
        </>
      )}

      {/* neon bloom pooling in the canyon */}
      <div
        className="absolute inset-x-0"
        style={{
          top: "16%",
          height: "44%",
          background:
            "radial-gradient(46% 90% at 20% 100%, rgba(255,45,155,0.32), transparent 72%), radial-gradient(46% 90% at 80% 100%, rgba(38,230,255,0.28), transparent 72%), radial-gradient(34% 70% at 50% 100%, rgba(255,178,40,0.20), transparent 74%)",
          filter: "blur(10px)",
        }}
      />

      {/* ── street ────────────────────────────────────────────── */}
      <div
        className="absolute inset-x-0 bottom-0"
        style={{
          top: "var(--horizon)",
          background:
            "linear-gradient(180deg, #101728 0%, #0a0f1c 20%, #070a12 58%, #04060c 100%)",
        }}
      />

      {full && <WetRoad />}

      {/* portrait only: neon pooling where the road would be */}
      {!full && (
        <div
          className="absolute inset-x-0 bottom-0"
          style={{
            top: "58%",
            background:
              "radial-gradient(70% 62% at 22% 8%, rgba(255,45,155,0.24), transparent 72%), radial-gradient(70% 62% at 80% 4%, rgba(38,230,255,0.20), transparent 72%), radial-gradient(60% 50% at 50% 0%, rgba(255,178,40,0.14), transparent 76%)",
            filter: "blur(10px)",
          }}
        />
      )}

      {/* ── atmosphere: fog banked across the middle distance ─── */}
      <div
        className="fx-ambient absolute inset-x-0"
        style={{
          top: "40%",
          height: "24%",
          background:
            "linear-gradient(180deg, transparent, rgba(96,128,196,0.20) 45%, rgba(52,70,120,0.16) 70%, transparent)",
          filter: "blur(12px)",
        }}
      />

      {/* vignette + grain */}
      <div
        className="absolute inset-0"
        style={{
          background: full
            ? "radial-gradient(135% 108% at 50% 52%, transparent 52%, rgba(2,3,8,0.34) 84%, rgba(2,3,8,0.62) 100%)"
            : "radial-gradient(150% 105% at 50% 42%, transparent 58%, rgba(2,3,8,0.42) 88%, rgba(2,3,8,0.72) 100%)",
        }}
      />
      <div
        className="absolute inset-0 mix-blend-overlay"
        style={{
          opacity: 0.05,
          backgroundImage:
            "repeating-linear-gradient(0deg, rgba(255,255,255,0.7) 0 1px, transparent 1px 3px)",
        }}
      />
    </div>
  );
}
