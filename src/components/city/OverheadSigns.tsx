/**
 * Signage spanning the street above the traffic. Purely environmental — these
 * carry the lab's copy, never a link, so the interactive signs stay obvious.
 */
export function OverheadSigns() {
  return (
    <div className="layer" style={{ zIndex: "var(--z-overhead)" }} aria-hidden="true">
      {/* gantry across the middle distance */}
      <div
        className="accent-green absolute -translate-x-1/2"
        style={{ left: "50%", top: "48%", width: "15%" }}
      >
        <div
          className="neon-frame flex items-center justify-center rounded-[3px] px-[0.6cqw] py-[0.28cqw]"
          style={{ background: "rgba(4,7,14,0.86)" }}
        >
          <span
            className="neon-tube font-[family-name:var(--font-display)] tracking-[0.24em] whitespace-nowrap"
            style={{ fontSize: "clamp(6px,0.56cqw,13px)" }}
          >
            INDEPENDENT SOFTWARE DISTRICT
          </span>
        </div>
      </div>

      {/* a smaller one further back, dimmer, to build depth */}
      <div
        className="accent-amber absolute -translate-x-1/2 opacity-70"
        style={{ left: "50%", top: "43%", width: "9%" }}
      >
        <div
          className="flex items-center justify-center rounded-[2px] border border-[color:color-mix(in_srgb,var(--accent)_30%,transparent)] px-[0.4cqw] py-[0.2cqw]"
          style={{ background: "rgba(4,7,14,0.7)" }}
        >
          <span
            className="neon-dim font-[family-name:var(--font-display)] tracking-[0.2em] whitespace-nowrap"
            style={{ fontSize: "clamp(5px,0.44cqw,11px)" }}
          >
            EXPERIMENTS NEVER SLEEP
          </span>
        </div>
      </div>

      {/* traffic signal, foreground left */}
      <div className="absolute" style={{ left: "21%", top: "45%", width: "1.7%" }}>
        <svg viewBox="0 0 20 60" className="h-full w-full">
          <rect x="6" y="0" width="8" height="34" rx="2.4" fill="#0a0e1a" stroke="#28324e" />
          <circle cx="10" cy="7" r="2.6" fill="#ff4a4a" opacity="0.9" />
          <circle cx="10" cy="17" r="2.6" fill="#ffb228" opacity="0.25" />
          <circle cx="10" cy="27" r="2.6" fill="#3dff9e" opacity="0.25" />
          <rect x="9" y="34" width="2" height="26" fill="#0a0e1a" />
        </svg>
      </div>

      {/* street lamp glow, foreground right */}
      <div className="absolute" style={{ right: "19%", top: "38%", width: "2.8%" }}>
        <svg viewBox="0 0 30 80" className="h-full w-full">
          <path d="M15 80 L15 16 Q15 8 23 8" fill="none" stroke="#0a0e1a" strokeWidth="2.4" />
          <ellipse cx="24" cy="10" rx="4" ry="2.2" fill="#ffd8a8" opacity="0.9" />
          <ellipse cx="24" cy="14" rx="11" ry="9" fill="#ffd8a8" opacity="0.12" />
        </svg>
      </div>
    </div>
  );
}
