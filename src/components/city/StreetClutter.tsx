import { between, mulberry32 } from "@/lib/deterministic";

/**
 * The junk that makes a street a street: light poles, sign posts, barriers,
 * a hydrant, bin bags, steam grates and the parking meters nobody looks at.
 *
 * All of it sits on the pavement between the buildings and the kerb, which is
 * what stops the road reading as a clean empty plane.
 */

const POLES = [
  { x: 20.5, h: 34, y: 55, lamp: true, side: "left" as const },
  { x: 30, h: 22, y: 60, lamp: false, side: "left" as const },
  { x: 79, h: 36, y: 54, lamp: true, side: "right" as const },
  { x: 70.5, h: 21, y: 61, lamp: false, side: "right" as const },
];

const GRATES = [
  { x: 27, y: 84, w: 7 },
  { x: 62, y: 80, w: 6 },
  { x: 44, y: 74, w: 4.5 },
];

const CLUTTER = (() => {
  const rand = mulberry32(5150);
  return Array.from({ length: 16 }, (_, i) => {
    const leftSide = i % 2 === 0;
    return {
      id: `c-${i}`,
      x: leftSide ? between(rand, 3, 26, 1) : between(rand, 74, 97, 1),
      y: between(rand, 66, 90, 1),
      w: between(rand, 0.9, 2.4, 1),
      h: between(rand, 1.4, 3.6, 1),
      tone: rand() > 0.5 ? "#0b0f19" : "#131a2a",
    };
  });
})();

export function StreetClutter() {
  return (
    <div className="layer" style={{ zIndex: "var(--z-foreground)" }} aria-hidden="true">
      {/* steam rising off the grates — always there, unlike the scheduled bursts */}
      {GRATES.map((g) => (
        <div key={`g-${g.x}`} className="absolute" style={{ left: `${g.x}%`, top: `${g.y}%`, width: `${g.w}%` }}>
          <div
            style={{
              height: "0.5cqw",
              background:
                "repeating-linear-gradient(90deg, rgba(150,175,225,0.30) 0 2px, transparent 2px 5px)",
              boxShadow: "inset 0 0 6px rgba(0,0,0,0.9)",
            }}
          />
          <div
            className="fx-ambient absolute left-1/2 -translate-x-1/2"
            style={{
              bottom: "0.4cqw",
              width: "260%",
              height: "9cqw",
              background:
                "radial-gradient(closest-side, rgba(206,224,255,0.30), rgba(180,205,255,0.10) 48%, transparent 76%)",
              filter: "blur(9px)",
            }}
          />
        </div>
      ))}

      {/* light poles and sign posts */}
      {POLES.map((p) => (
        <div
          key={`p-${p.x}`}
          className="absolute"
          style={{ left: `${p.x}%`, top: `${p.y}%`, width: "0.9%", height: `${p.h}%` }}
        >
          <div
            className="absolute left-1/2 h-full -translate-x-1/2"
            style={{
              width: 3,
              background: "linear-gradient(180deg,#2a3450,#0a0e1a)",
              boxShadow: "1px 0 3px rgba(0,0,0,0.8)",
            }}
          />
          {p.lamp && (
            <>
              <div
                className="absolute"
                style={{
                  top: 0,
                  [p.side === "left" ? "left" : "right"]: "50%",
                  width: "220%",
                  height: 3,
                  background: "linear-gradient(90deg,#2a3450,#141c2c)",
                  transform: p.side === "left" ? "skewY(-8deg)" : "skewY(8deg)",
                }}
              />
              <div
                className="absolute"
                style={{
                  top: "1%",
                  [p.side === "left" ? "left" : "right"]: "190%",
                  width: "70%",
                  height: "3%",
                  background: "#ffd8a8",
                  borderRadius: "40%",
                  boxShadow: "0 0 14px #ffd8a8, 0 0 44px rgba(255,216,168,0.6)",
                }}
              />
              {/* the cone of light it drops on the pavement */}
              <div
                className="absolute"
                style={{
                  top: "3%",
                  [p.side === "left" ? "left" : "right"]: "40%",
                  width: "700%",
                  height: "140%",
                  background:
                    "radial-gradient(closest-side, rgba(255,214,160,0.22), transparent 74%)",
                  filter: "blur(8px)",
                }}
              />
            </>
          )}
        </div>
      ))}

      {/* barriers, meters, bin bags */}
      {CLUTTER.map((c) => (
        <div
          key={c.id}
          className="absolute"
          style={{
            left: `${c.x}%`,
            top: `${c.y}%`,
            width: `${c.w}%`,
            height: `${c.h}%`,
            background: c.tone,
            borderRadius: "18% 18% 4% 4%",
            boxShadow: "0 3px 8px rgba(0,0,0,0.8)",
          }}
        />
      ))}

      {/* pedestrian barrier along the near kerb */}
      <div
        className="absolute"
        style={{
          left: "2%",
          top: "86%",
          width: "22%",
          height: "4%",
          backgroundImage:
            "repeating-linear-gradient(90deg, rgba(150,175,225,0.30) 0 2px, transparent 2px 14px), linear-gradient(180deg, rgba(150,175,225,0.22) 0 1px, transparent 1px)",
          opacity: 0.75,
        }}
      />
      <div
        className="absolute"
        style={{
          right: "2%",
          top: "84%",
          width: "20%",
          height: "4%",
          backgroundImage:
            "repeating-linear-gradient(90deg, rgba(150,175,225,0.30) 0 2px, transparent 2px 14px), linear-gradient(180deg, rgba(150,175,225,0.22) 0 1px, transparent 1px)",
          opacity: 0.75,
        }}
      />
    </div>
  );
}
