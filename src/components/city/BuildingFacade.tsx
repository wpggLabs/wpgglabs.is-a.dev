import { between, mulberry32, pick, round } from "@/lib/deterministic";

/**
 * The face of a building.
 *
 * Storeys with ledges and sills, recessed windows with mullions, pilaster
 * seams, fire escapes with landings, cornices, and a ground floor of lit
 * storefronts and doorways. The repetitive parts (window rhythm, brick courses)
 * are repeating gradients rather than thousands of elements; the character —
 * lit rooms, escapes, entrances, signage — is placed individually.
 *
 * Everything is seeded, so the server and the browser draw the same building.
 */

interface Storey {
  y: number;
  h: number;
  tone: string;
  cols: number;
  litRooms: { x: number; w: number; tint: string; alpha: number; blinds: boolean }[];
  cornice: boolean;
}

interface Fixture {
  id: string;
  x: number;
  y: number;
  w: number;
  h: number;
  kind: "escape" | "sign-box" | "sign-blade" | "sign-band" | "ac" | "pipe" | "tank" | "awning";
  accent: string;
  text?: string;
  dim: boolean;
}

const STONE = ["#1a2236", "#151c2d", "#1e2740", "#121927"];
const ROOM_TINTS = ["#ffd9a0", "#ffc987", "#9fd8ff", "#c9e5ff", "#fff0cf", "#ffb86b"];
const ACCENTS = ["#ff2d9b", "#26e6ff", "#ffb228", "#ff4a4a", "#3dff9e"];

const BLADE_COPY = ["OPEN", "24H", "BAR", "DELI", "HOTEL", "LOFT", "EAT", "CLUB"];
const BAND_COPY = [
  "BUILDING NOW",
  "NOW SHIPPING",
  "EXPERIMENTS NEVER SLEEP",
  "THE CITY OF PROJECTS",
  "INDEPENDENT SOFTWARE",
  "LIVE FROM THE LAB",
  "OPEN LATE",
];

function makeStoreys(seed: number): Storey[] {
  const rand = mulberry32(seed);
  const storeys: Storey[] = [];
  let y = 0;

  while (y < 92) {
    const h = between(rand, 6.5, 11, 1);
    const cols = Math.round(between(rand, 6, 11, 0));
    const litRooms: Storey["litRooms"] = [];

    for (let c = 0; c < cols; c += 1) {
      if (rand() > 0.58) continue;
      litRooms.push({
        x: round((c / cols) * 100, 1),
        w: round(100 / cols, 1),
        tint: pick(rand, ROOM_TINTS),
        alpha: between(rand, 0.38, 0.95, 2),
        blinds: rand() > 0.66,
      });
    }

    storeys.push({
      y: round(y, 1),
      h,
      tone: pick(rand, STONE),
      cols,
      litRooms,
      cornice: rand() > 0.62,
    });
    y += h;
  }

  return storeys;
}

function makeFixtures(seed: number): Fixture[] {
  const rand = mulberry32(seed);
  const items: Fixture[] = [];

  for (let i = 0; i < 4; i += 1) {
    items.push({
      id: `esc-${i}`,
      x: between(rand, 8, 82, 1),
      y: between(rand, 10, 52, 1),
      w: between(rand, 6, 10, 1),
      h: between(rand, 22, 38, 1),
      kind: "escape",
      accent: "#222c46",
      dim: true,
    });
  }
  for (let i = 0; i < 3; i += 1) {
    items.push({
      id: `tank-${i}`,
      x: between(rand, 10, 80, 1),
      y: between(rand, 0, 4, 1),
      w: between(rand, 4, 7, 1),
      h: between(rand, 4, 6, 1),
      kind: "tank",
      accent: "#141b2c",
      dim: true,
    });
  }
  for (let i = 0; i < 7; i += 1) {
    items.push({
      id: `pipe-${i}`,
      x: between(rand, 2, 94, 1),
      y: between(rand, 4, 34, 1),
      w: 0.6,
      h: between(rand, 28, 56, 1),
      kind: "pipe",
      accent: "#1b2437",
      dim: true,
    });
  }
  for (let i = 0; i < 9; i += 1) {
    items.push({
      id: `ac-${i}`,
      x: between(rand, 4, 93, 1),
      y: between(rand, 8, 84, 1),
      w: between(rand, 1.5, 2.6, 1),
      h: between(rand, 1.2, 2.2, 1),
      kind: "ac",
      accent: "#242e4a",
      dim: true,
    });
  }

  // Signage: framed boxes, vertical blades, horizontal bands.
  for (let i = 0; i < 9; i += 1) {
    items.push({
      id: `sbox-${i}`,
      x: between(rand, 3, 86, 1),
      y: between(rand, 4, 86, 1),
      w: between(rand, 8, 19, 1),
      h: between(rand, 5, 11, 1),
      kind: "sign-box",
      accent: pick(rand, ACCENTS),
      // Most signs on a Times Square block are lit. Dimming half of them was
      // what made the middle distance read as grey noise.
      dim: rand() > 0.78,
    });
  }
  for (let i = 0; i < 7; i += 1) {
    items.push({
      id: `sbl-${i}`,
      x: between(rand, 4, 88, 1),
      y: between(rand, 6, 74, 1),
      w: between(rand, 1.8, 3, 1),
      h: between(rand, 8, 16, 1),
      kind: "sign-blade",
      accent: pick(rand, ACCENTS),
      text: pick(rand, BLADE_COPY),
      dim: rand() > 0.82,
    });
  }
  for (let i = 0; i < 6; i += 1) {
    items.push({
      id: `sbd-${i}`,
      x: between(rand, 3, 58, 1),
      y: between(rand, 6, 88, 1),
      w: between(rand, 14, 30, 1),
      h: between(rand, 2.4, 3.8, 1),
      kind: "sign-band",
      accent: pick(rand, ACCENTS),
      text: pick(rand, BAND_COPY),
      dim: rand() > 0.6,
    });
  }
  // Storefront awnings along the ground floor.
  for (let i = 0; i < 5; i += 1) {
    items.push({
      id: `awn-${i}`,
      x: round(4 + i * 19 + between(rand, 0, 4, 1), 1),
      y: round(between(rand, 88.5, 90, 1), 1),
      w: between(rand, 11, 16, 1),
      h: 2.6,
      kind: "awning",
      accent: pick(rand, ACCENTS),
      dim: false,
    });
  }

  return items;
}

function Storeys({ storeys, side }: { storeys: Storey[]; side: "left" | "right" }) {
  return (
    <>
      {storeys.map((s, i) => (
        <div key={`s-${i}`} className="absolute inset-x-0" style={{ top: `${s.y}%`, height: `${s.h}%` }}>
          {/* stone face, shaded away from the street */}
          <div
            className="absolute inset-0"
            style={{
              background: `linear-gradient(${side === "left" ? "90deg" : "270deg"}, ${s.tone}, #080c15 92%)`,
            }}
          />

          {/* window rhythm: recessed dark openings with mullions between them */}
          <div
            className="absolute inset-x-0"
            style={{
              top: "22%",
              height: "56%",
              backgroundImage: `repeating-linear-gradient(90deg,
                rgba(4,7,14,0.92) 0 ${round(100 / s.cols / 2, 2)}%,
                rgba(0,0,0,0) ${round(100 / s.cols / 2, 2)}% ${round(100 / s.cols, 2)}%)`,
              boxShadow: "inset 0 2px 5px rgba(0,0,0,0.7)",
            }}
          />

          {/* lit rooms */}
          {s.litRooms.map((r, j) => (
            <div key={`r-${i}-${j}`} className="absolute" style={{ left: `${r.x}%`, top: "22%", width: `${r.w / 2}%`, height: "56%" }}>
              <div
                className="h-full w-full"
                style={{
                  background: r.tint,
                  opacity: r.alpha,
                  boxShadow: `0 0 10px ${r.tint}, 0 0 22px ${r.tint}55`,
                }}
              />
              {r.blinds && (
                <div
                  className="absolute inset-0"
                  style={{
                    backgroundImage:
                      "repeating-linear-gradient(0deg, rgba(0,0,0,0.55) 0 1px, transparent 1px 3px)",
                  }}
                />
              )}
            </div>
          ))}

          {/* sill under the windows and a ledge line at the storey break */}
          <div
            className="absolute inset-x-0"
            style={{
              top: "78%",
              height: "5%",
              background: "linear-gradient(180deg, rgba(160,185,235,0.20), rgba(0,0,0,0.5))",
            }}
          />
          {s.cornice && (
            <div
              className="absolute inset-x-0"
              style={{
                top: 0,
                height: "7%",
                background: "linear-gradient(180deg, rgba(170,196,245,0.26), rgba(0,0,0,0.55))",
                boxShadow: "0 3px 9px rgba(0,0,0,0.7)",
              }}
            />
          )}
        </div>
      ))}

      {/* pilasters running the full height, breaking the grid vertically */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            "repeating-linear-gradient(90deg, rgba(150,175,225,0.10) 0 1px, transparent 1px 17%)",
        }}
      />
    </>
  );
}

function GroundFloor({ side }: { side: "left" | "right" }) {
  return (
    <div className="absolute inset-x-0" style={{ top: "88%", bottom: 0 }}>
      {/* storefront glazing, warm and bright */}
      <div
        className="absolute inset-0"
        style={{
          background: `linear-gradient(${side === "left" ? "90deg" : "270deg"}, #241a12, #120c10 88%)`,
        }}
      />
      {/* Broken up rather than one continuous lit band — a uniform stripe of
          warm light along the whole block reads as a painted strip. */}
      <div
        className="absolute inset-x-0"
        style={{
          top: "18%",
          height: "58%",
          backgroundImage:
            "repeating-linear-gradient(90deg, rgba(255,196,120,0.30) 0 6%, rgba(8,7,11,0.96) 6% 9%, rgba(150,190,255,0.14) 9% 12%, rgba(8,7,11,0.96) 12% 19%)",
          boxShadow: "inset 0 0 18px rgba(255,170,90,0.22)",
          opacity: 0.85,
        }}
      />
      {/* shuttered units, so not every frontage is open */}
      <div
        className="absolute"
        style={{
          left: "26%",
          top: "14%",
          width: "18%",
          height: "68%",
          background: "#080b12",
          backgroundImage:
            "repeating-linear-gradient(0deg, rgba(120,145,190,0.14) 0 1px, transparent 1px 4px)",
        }}
      />
      {/* doorways punched into the shopfronts */}
      {[14, 42, 71].map((x) => (
        <div
          key={x}
          className="absolute"
          style={{
            left: `${x}%`,
            top: "10%",
            width: "5%",
            height: "90%",
            background: "linear-gradient(180deg, rgba(255,214,150,0.5), rgba(20,12,10,0.9))",
            boxShadow: "0 0 16px rgba(255,190,120,0.4)",
          }}
        />
      ))}
      {/* pavement shadow under the frontage */}
      <div
        className="absolute inset-x-0 bottom-0"
        style={{ height: "22%", background: "linear-gradient(0deg, rgba(0,0,0,0.85), transparent)" }}
      />
    </div>
  );
}

export function BuildingFacade({ seed, side }: { seed: number; side: "left" | "right" }) {
  const storeys = makeStoreys(seed);
  const fixtures = makeFixtures(seed + 7717);
  const outer = side === "left" ? "left" : "right";

  return (
    <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
      <Storeys storeys={storeys} side={side} />

      {fixtures.map((f) => {
        const base: React.CSSProperties = {
          [outer]: `${f.x}%`,
          top: `${f.y}%`,
          width: `${f.w}%`,
          height: `${f.h}%`,
        };

        if (f.kind === "escape") {
          return (
            <div key={f.id} className="absolute" style={{ ...base, opacity: 0.9 }}>
              {/* landings */}
              <div
                className="absolute inset-0"
                style={{
                  backgroundImage:
                    "repeating-linear-gradient(0deg, rgba(158,182,232,0.34) 0 2px, transparent 2px 26%)",
                }}
              />
              {/* rails + ladder */}
              <div
                className="absolute inset-0"
                style={{
                  backgroundImage:
                    "repeating-linear-gradient(90deg, rgba(158,182,232,0.20) 0 1px, transparent 1px 12%)",
                  borderLeft: "1px solid rgba(158,182,232,0.32)",
                  borderRight: "1px solid rgba(158,182,232,0.32)",
                }}
              />
              <div
                className="absolute"
                style={{
                  left: "42%",
                  top: 0,
                  bottom: 0,
                  width: "16%",
                  backgroundImage:
                    "repeating-linear-gradient(0deg, rgba(158,182,232,0.28) 0 1px, transparent 1px 6%)",
                }}
              />
            </div>
          );
        }

        if (f.kind === "tank") {
          return (
            <div key={f.id} className="absolute" style={{ ...base }}>
              <div
                className="h-full w-full"
                style={{
                  background: "linear-gradient(90deg,#1b2438,#0d1220)",
                  clipPath: "polygon(12% 100%, 0 22%, 50% 0, 100% 22%, 88% 100%)",
                }}
              />
            </div>
          );
        }

        if (f.kind === "pipe" || f.kind === "ac") {
          return (
            <div
              key={f.id}
              className="absolute"
              style={{
                ...base,
                background: f.accent,
                boxShadow: "1px 1px 4px rgba(0,0,0,0.85)",
                opacity: 0.92,
              }}
            />
          );
        }

        if (f.kind === "awning") {
          return (
            <div
              key={f.id}
              className="absolute"
              style={{
                ...base,
                background: `linear-gradient(180deg, ${f.accent}cc, ${f.accent}55)`,
                clipPath: "polygon(0 0, 100% 0, 94% 100%, 6% 100%)",
                boxShadow: `0 6px 16px ${f.accent}44, 0 2px 4px rgba(0,0,0,0.6)`,
              }}
            />
          );
        }

        if (f.kind === "sign-box") {
          return (
            <div
              key={f.id}
              className="absolute"
              style={{
                ...base,
                background: f.dim
                  ? `linear-gradient(160deg, ${f.accent}18, #06090f)`
                  : `linear-gradient(160deg, ${f.accent}70, ${f.accent}1c)`,
                border: `1px solid ${f.accent}${f.dim ? "40" : "cc"}`,
                boxShadow: f.dim
                  ? "inset 0 0 10px rgba(0,0,0,0.75)"
                  : `0 0 12px ${f.accent}88, 0 0 30px ${f.accent}44, inset 0 0 14px ${f.accent}33`,
              }}
            >
              {/* a lit sign has something on it, even if it is only rules */}
              <div
                className="absolute inset-[18%]"
                style={{
                  backgroundImage: `repeating-linear-gradient(0deg, ${f.accent}${f.dim ? "22" : "88"} 0 1px, transparent 1px 34%)`,
                }}
              />
            </div>
          );
        }

        if (f.kind === "sign-blade") {
          return (
            <div
              key={f.id}
              className="absolute flex items-center justify-center"
              style={{
                ...base,
                writingMode: "vertical-rl",
                background: "linear-gradient(180deg,#0c1019,#05070d)",
                border: `1px solid ${f.accent}${f.dim ? "3a" : "cc"}`,
                color: f.dim ? "#39415e" : "#fff",
                fontFamily: "var(--font-display)",
                letterSpacing: "0.2em",
                fontSize: "clamp(5px,0.5cqw,12px)",
                textShadow: f.dim ? "none" : `0 0 5px ${f.accent}, 0 0 15px ${f.accent}`,
                boxShadow: f.dim ? "none" : `0 0 14px ${f.accent}66, 0 0 34px ${f.accent}2a`,
              }}
            >
              {f.text}
            </div>
          );
        }

        return (
          <div
            key={f.id}
            className="absolute flex items-center justify-center overflow-hidden whitespace-nowrap"
            style={{
              ...base,
              background: "linear-gradient(180deg,#0b0f1a,#05070d)",
              border: `1px solid ${f.accent}${f.dim ? "33" : "bb"}`,
              color: f.dim ? "#333b57" : "#fff",
              fontFamily: "var(--font-display)",
              letterSpacing: "0.16em",
              fontSize: "clamp(4px,0.44cqw,11px)",
              textShadow: f.dim ? "none" : `0 0 5px ${f.accent}, 0 0 14px ${f.accent}`,
              boxShadow: f.dim ? "none" : `0 0 14px ${f.accent}55`,
            }}
          >
            {f.text}
          </div>
        );
      })}

      <GroundFloor side={side} />
    </div>
  );
}
