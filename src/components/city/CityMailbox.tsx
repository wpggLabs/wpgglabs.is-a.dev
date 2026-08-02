"use client";

/**
 * A generic city mailbox. Deliberately unbranded: no postal service wordmark,
 * eagle, or seal — just the familiar blue kerbside shape.
 */
export function CityMailbox({ onOpen }: { onOpen: () => void }) {
  return (
    <button
      type="button"
      onClick={onOpen}
      aria-label="Open Contact — email and collaboration links"
      className="billboard accent-cyan group absolute"
      data-hotspot="mailbox"
      style={{ left: "13%", bottom: "5.5%", width: "6.6%", height: "16%", background: "none" }}
    >
      <span
        aria-hidden="true"
        className="object-reflection"
        style={{
          width: "62%",
          height: "72%",
          background:
            "linear-gradient(180deg, rgba(38,230,255,0.5), rgba(38,230,255,0.16) 40%, transparent 88%)",
        }}
      />
      <span
        aria-hidden="true"
        className="absolute left-1/2 -translate-x-1/2"
        style={{
          bottom: "-8%",
          width: "190%",
          height: "20%",
          background:
            "radial-gradient(closest-side, rgba(38,230,255,0.30), rgba(38,230,255,0.07) 52%, transparent 78%)",
          filter: "blur(6px)",
        }}
      />
      <span
        aria-hidden="true"
        className="absolute left-1/2 -translate-x-1/2"
        style={{
          bottom: "-2%",
          width: "112%",
          height: "9%",
          background: "radial-gradient(closest-side, rgba(0,0,0,0.85), transparent 72%)",
          filter: "blur(4px)",
        }}
      />
      <svg viewBox="0 0 70 90" className="h-full w-full" aria-hidden="true">
        <defs>
          <linearGradient id="mb-body" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#0d2a4a" />
            <stop offset="45%" stopColor="#164a7d" />
            <stop offset="100%" stopColor="#08203a" />
          </linearGradient>
        </defs>

        {/* rounded-top box */}
        <path
          d="M10 34 a25 22 0 0 1 50 0 L60 76 a3 3 0 0 1 -3 3 L13 79 a3 3 0 0 1 -3 -3 Z"
          fill="url(#mb-body)"
          stroke="#26e6ff"
          strokeWidth="0.9"
          opacity="0.95"
        />

        {/* pull-down hatch */}
        <rect x="17" y="36" width="36" height="15" rx="2.5" fill="#08203a" stroke="#26e6ff" strokeWidth="0.7" opacity="0.9" />
        <line x1="21" y1="43.5" x2="49" y2="43.5" stroke="#26e6ff" strokeWidth="1.2" opacity="0.55" />
        <rect x="31" y="52" width="8" height="2.4" rx="1" fill="#26e6ff" opacity="0.4" />

        {/* legs */}
        <rect x="19" y="79" width="5" height="9" fill="#0b1120" />
        <rect x="46" y="79" width="5" height="9" fill="#0b1120" />

        {/* wet-pavement glow */}
        <ellipse cx="35" cy="88" rx="27" ry="3" fill="#26e6ff" opacity="0.18" />
      </svg>

      <span
        className="neon-text absolute left-1/2 -translate-x-1/2 font-[family-name:var(--font-display)] tracking-[0.14em] whitespace-nowrap"
        style={{ top: "-8%", fontSize: "clamp(7px,0.68cqw,15px)" }}
      >
        MAILBOX
      </span>

      <span
        className="hit-label absolute left-1/2 -translate-x-1/2 font-[family-name:var(--font-mono)] uppercase tracking-[0.18em] text-[color:var(--ink)] whitespace-nowrap"
        style={{ bottom: "-9%", fontSize: "clamp(7px,0.55cqw,12px)", textShadow: "0 0 8px var(--accent)" }}
        aria-hidden="true"
      >
        Send a message
      </span>
    </button>
  );
}
