"use client";

/**
 * A generic city call box — an original stylised booth, not a replica of any
 * trademarked design.
 */
export function PhoneBooth({ onOpen }: { onOpen: () => void }) {
  return (
    <button
      type="button"
      onClick={onOpen}
      aria-label="Open About — what WPGG Labs is and where to find it"
      className="billboard accent-magenta group absolute"
      data-hotspot="phone-booth"
      style={{ left: "1.5%", bottom: "6%", width: "9%", height: "27%", background: "none" }}
    >
      <span
        aria-hidden="true"
        className="object-reflection"
        style={{
          width: "70%",
          height: "58%",
          background:
            "linear-gradient(180deg, rgba(255,45,155,0.55), rgba(255,45,155,0.18) 40%, transparent 88%)",
        }}
      />

      {/* contact shadow + the pool of light it stands in */}
      <span
        aria-hidden="true"
        className="absolute left-1/2 -translate-x-1/2"
        style={{
          bottom: "-6%",
          width: "185%",
          height: "16%",
          background:
            "radial-gradient(closest-side, rgba(255,45,155,0.34), rgba(255,45,155,0.08) 52%, transparent 78%)",
          filter: "blur(7px)",
        }}
      />
      <span
        aria-hidden="true"
        className="absolute left-1/2 -translate-x-1/2"
        style={{
          bottom: "-1%",
          width: "115%",
          height: "7%",
          background: "radial-gradient(closest-side, rgba(0,0,0,0.85), transparent 72%)",
          filter: "blur(4px)",
        }}
      />
      <svg viewBox="0 0 60 130" className="h-full w-full" aria-hidden="true">
        <defs>
          <linearGradient id="pb-body" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#1a0d1c" />
            <stop offset="45%" stopColor="#2a1230" />
            <stop offset="100%" stopColor="#12081a" />
          </linearGradient>
          <linearGradient id="pb-glass" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ff2d9b" stopOpacity="0.34" />
            <stop offset="100%" stopColor="#26e6ff" stopOpacity="0.14" />
          </linearGradient>
        </defs>

        {/* booth shell */}
        <rect x="6" y="16" width="48" height="108" rx="3" fill="url(#pb-body)" stroke="#ff2d9b" strokeWidth="1" opacity="0.95" />

        {/* crown sign */}
        <rect x="4" y="6" width="52" height="12" rx="2" fill="#12081a" stroke="#ff2d9b" strokeWidth="1" />

        {/* glazing */}
        <rect x="11" y="24" width="38" height="66" rx="1.5" fill="url(#pb-glass)" />
        <line x1="30" y1="24" x2="30" y2="90" stroke="#ff2d9b" strokeWidth="0.7" opacity="0.5" />
        <line x1="11" y1="57" x2="49" y2="57" stroke="#ff2d9b" strokeWidth="0.7" opacity="0.35" />

        {/* handset + panel inside */}
        <rect x="17" y="96" width="26" height="20" rx="2" fill="#0a0512" stroke="#ff2d9b" strokeWidth="0.6" opacity="0.9" />
        <circle cx="24" cy="103" r="1.6" fill="#26e6ff" opacity="0.8" />
        <circle cx="30" cy="103" r="1.6" fill="#26e6ff" opacity="0.55" />
        <circle cx="36" cy="103" r="1.6" fill="#26e6ff" opacity="0.4" />
        <rect x="21" y="108" width="18" height="4" rx="1" fill="#ff2d9b" opacity="0.35" />

        {/* base + light spill */}
        <rect x="3" y="124" width="54" height="5" rx="1" fill="#0b0713" stroke="#2c3a5e" strokeWidth="0.5" />
        <ellipse cx="30" cy="129" rx="30" ry="3" fill="#ff2d9b" opacity="0.16" />
      </svg>

      <span
        className="neon-text absolute left-1/2 -translate-x-1/2 font-[family-name:var(--font-display)] leading-[1.05] tracking-[0.14em] text-center whitespace-nowrap"
        style={{ top: "2.5%", fontSize: "clamp(7px,0.72cqw,16px)" }}
      >
        PHONE
        <br />
        BOOTH
      </span>

      <span
        className="hit-label absolute left-1/2 -translate-x-1/2 font-[family-name:var(--font-mono)] uppercase tracking-[0.18em] text-[color:var(--ink)] whitespace-nowrap"
        style={{ bottom: "-3%", fontSize: "clamp(7px,0.55cqw,12px)", textShadow: "0 0 8px var(--accent)" }}
        aria-hidden="true"
      >
        Call the lab
      </span>
    </button>
  );
}
