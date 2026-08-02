"use client";

/**
 * A generic corner newsstand. Original artwork — no real publication mastheads,
 * no traced storefront.
 */
export function Newsstand({ onOpen }: { onOpen: () => void }) {
  return (
    <button
      type="button"
      onClick={onOpen}
      aria-label="Open City News — lab updates, technology and New York headlines"
      className="billboard accent-amber group absolute"
      data-hotspot="newsstand"
      style={{ right: "2%", bottom: "6%", width: "15%", height: "24%", background: "none" }}
    >
      <span
        aria-hidden="true"
        className="object-reflection"
        style={{
          width: "78%",
          height: "62%",
          background:
            "linear-gradient(180deg, rgba(255,178,40,0.5), rgba(255,45,155,0.18) 38%, transparent 88%)",
        }}
      />
      <span
        aria-hidden="true"
        className="absolute left-1/2 -translate-x-1/2"
        style={{
          bottom: "-7%",
          width: "150%",
          height: "20%",
          background:
            "radial-gradient(closest-side, rgba(255,178,40,0.36), rgba(255,178,40,0.09) 52%, transparent 78%)",
          filter: "blur(8px)",
        }}
      />
      <span
        aria-hidden="true"
        className="absolute left-1/2 -translate-x-1/2"
        style={{
          bottom: "-1.5%",
          width: "104%",
          height: "8%",
          background: "radial-gradient(closest-side, rgba(0,0,0,0.85), transparent 72%)",
          filter: "blur(5px)",
        }}
      />
      <svg viewBox="0 0 120 100" className="h-full w-full" aria-hidden="true">
        <defs>
          <linearGradient id="ns-awning" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ff2d9b" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#8d1257" stopOpacity="0.9" />
          </linearGradient>
          <linearGradient id="ns-body" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#141b2e" />
            <stop offset="100%" stopColor="#080c16" />
          </linearGradient>
        </defs>

        {/* kiosk body */}
        <rect
          x="14"
          y="34"
          width="92"
          height="60"
          rx="2"
          fill="url(#ns-body)"
          stroke="#2c3a5e"
          strokeWidth="1"
        />

        {/* lit interior */}
        <rect x="20" y="40" width="80" height="30" fill="#1a2440" opacity="0.85" />
        <rect x="20" y="40" width="80" height="30" fill="#ffb228" opacity="0.12" />

        {/* magazine rows — abstract, no real covers */}
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <rect
            key={`m-${i}`}
            x={23 + i * 13}
            y={44}
            width="10"
            height="13"
            rx="1"
            fill={["#26e6ff", "#ff2d9b", "#3dff9e", "#ffb228", "#26e6ff", "#ff4a4a"][i]}
            opacity="0.5"
          />
        ))}
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <rect
            key={`n-${i}`}
            x={23 + i * 13}
            y={59}
            width="10"
            height="9"
            rx="1"
            fill="#cfd9f5"
            opacity="0.22"
          />
        ))}

        {/* awning */}
        <path d="M8 34 L112 34 L104 20 L16 20 Z" fill="url(#ns-awning)" />
        <path
          d="M8 34 L112 34 L104 20 L16 20 Z"
          fill="none"
          stroke="#ff2d9b"
          strokeWidth="0.8"
          opacity="0.9"
        />
        {/* scalloped edge */}
        {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
          <circle key={`s-${i}`} cx={12 + i * 14} cy="34" r="3.2" fill="#8d1257" opacity="0.95" />
        ))}

        {/* counter + legs */}
        <rect x="10" y="90" width="100" height="6" rx="1" fill="#0b1120" stroke="#2c3a5e" strokeWidth="0.6" />

        {/* glow spill onto the pavement */}
        <ellipse cx="60" cy="97" rx="52" ry="4" fill="#ffb228" opacity="0.14" />
      </svg>

      {/* the sign above it — real HTML, not baked into the drawing */}
      <span
        className="neon-text absolute left-1/2 -translate-x-1/2 font-[family-name:var(--font-display)] tracking-[0.16em] whitespace-nowrap"
        style={{ top: "-2%", fontSize: "clamp(9px,1.05cqw,24px)" }}
      >
        NEWS STAND
      </span>

      <span
        className="hit-label absolute left-1/2 -translate-x-1/2 font-[family-name:var(--font-mono)] uppercase tracking-[0.18em] text-[color:var(--ink)]"
        style={{ bottom: "-4%", fontSize: "clamp(7px,0.55cqw,12px)", textShadow: "0 0 8px var(--accent)" }}
        aria-hidden="true"
      >
        Read city news
      </span>
    </button>
  );
}
