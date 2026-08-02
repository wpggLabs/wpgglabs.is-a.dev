"use client";

import { useScene } from "@/context/ScenePreferencesContext";
import type { MotionLevel } from "@/types/city";

const MOTION_ORDER: MotionLevel[] = ["full", "reduced", "still"];
const MOTION_LABEL: Record<MotionLevel, string> = {
  full: "Full",
  reduced: "Reduced",
  still: "Still",
};

function ControlButton({
  label,
  value,
  onClick,
  icon,
  pressed,
}: {
  label: string;
  value?: string;
  onClick: () => void;
  icon: React.ReactNode;
  pressed?: boolean;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={pressed}
      className="group flex w-full flex-col items-center gap-[0.14cqw] border-b border-[#1a2136] px-[0.2cqw] py-[0.42cqw] transition-colors last:border-b-0"
      style={{ color: pressed ? "var(--neon-cyan)" : "var(--ink-faint)" }}
    >
      <span
        aria-hidden="true"
        className="flex shrink-0 items-center justify-center"
        style={{
          width: "clamp(11px,1.15cqw,22px)",
          height: "clamp(11px,1.15cqw,22px)",
          filter: pressed ? "drop-shadow(0 0 6px var(--neon-cyan))" : "none",
        }}
      >
        {icon}
      </span>
      <span
        className="block truncate font-mono uppercase tracking-[0.06em]"
        style={{ fontSize: "clamp(4px,0.34cqw,8px)" }}
      >
        {label}
      </span>
      {value && (
        <span
          className="block truncate font-mono uppercase tracking-[0.04em] text-[color:var(--ink)]"
          style={{ fontSize: "clamp(4px,0.32cqw,8px)" }}
        >
          {value}
        </span>
      )}
    </button>
  );
}

const SoundIcon = ({ on }: { on: boolean }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-full w-full">
    <path d="M4 9v6h4l5 4V5L8 9H4z" strokeLinejoin="round" />
    {on ? (
      <>
        <path d="M16.5 8.5a5 5 0 0 1 0 7" strokeLinecap="round" />
        <path d="M19 6a8.5 8.5 0 0 1 0 12" strokeLinecap="round" />
      </>
    ) : (
      <path d="M17 9.5l4 5m0-5l-4 5" strokeLinecap="round" />
    )}
  </svg>
);

const MotionIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-full w-full">
    <path d="M3 12h4l2-5 3 10 2.5-7 1.8 4H21" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const HelpIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-full w-full">
    <circle cx="12" cy="12" r="9" />
    <path d="M9.5 9.2a2.6 2.6 0 1 1 3.4 2.5c-.7.25-1 .8-1 1.5v.4" strokeLinecap="round" />
    <circle cx="12" cy="17" r="0.9" fill="currentColor" stroke="none" />
  </svg>
);

const GridIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-full w-full">
    <rect x="3.5" y="3.5" width="7" height="7" rx="1.4" />
    <rect x="13.5" y="3.5" width="7" height="7" rx="1.4" />
    <rect x="3.5" y="13.5" width="7" height="7" rx="1.4" />
    <rect x="13.5" y="13.5" width="7" height="7" rx="1.4" />
  </svg>
);

/**
 * The fixed control cluster. Deliberately labelled in words rather than icons
 * alone — the state of each control has to be readable at a glance, including
 * for anyone who can't tell a muted speaker glyph from an unmuted one.
 */
export function SceneControls({
  soundPlaying,
  soundAvailable,
  soundNeedsGesture,
  volumeLevel,
  onToggleSound,
  onSetVolume,
}: {
  soundPlaying: boolean;
  soundAvailable: boolean;
  soundNeedsGesture: boolean;
  volumeLevel: "low" | "full";
  onToggleSound: () => void;
  onSetVolume: (level: "low" | "full") => void;
}) {
  const { motion, setMotion, helpVisible, toggleHelp, openDrawer } = useScene();

  const cycleMotion = () => {
    const index = MOTION_ORDER.indexOf(motion);
    setMotion(MOTION_ORDER[(index + 1) % MOTION_ORDER.length]);
  };

  return (
    <div
      className="absolute"
      style={{
        top: "6.5%",
        right: "0.45%",
        width: "3.5%",
        zIndex: "var(--z-controls)",
        // A utility box bolted to the building, not a floating panel.
        background: "linear-gradient(180deg,#101728,#06080f)",
        border: "1px solid #2a3450",
        boxShadow: "inset 0 1px 0 rgba(255,255,255,0.08), -5px 7px 20px rgba(0,0,0,0.75)",
      }}
    >
      <span
        aria-hidden="true"
        className="absolute left-1/2 -translate-x-1/2"
        style={{
          top: "-2cqw",
          width: 3,
          height: "2cqw",
          background: "linear-gradient(180deg,#39456a,#141a2b)",
        }}
      />
      <p
        className="text-center font-[family-name:var(--font-display)] tracking-[0.12em] text-[color:var(--ink)]"
        style={{
          fontSize: "clamp(5px,0.42cqw,10px)",
          padding: "0.24cqw 0",
          background: "linear-gradient(180deg,#0d2436,#061219)",
          borderBottom: "1px solid #2a3450",
          textShadow: "0 0 6px var(--neon-cyan)",
        }}
      >
        SCENE
      </p>

      <div className="flex flex-col">
        {soundAvailable ? (
          <ControlButton
            label="Sound"
            value={soundNeedsGesture ? "Tap" : soundPlaying ? "On" : "Off"}
            pressed={soundPlaying}
            onClick={onToggleSound}
            icon={<SoundIcon on={soundPlaying} />}
          />
        ) : (
          <div
            className="border-b border-[#1a2136] px-[0.2cqw] py-[0.42cqw] text-center font-mono uppercase tracking-[0.06em] text-[color:var(--ink-faint)]"
            style={{ fontSize: "clamp(4px,0.34cqw,8px)" }}
          >
            No audio
          </div>
        )}

        <ControlButton
          label="Motion"
          value={MOTION_LABEL[motion]}
          onClick={cycleMotion}
          icon={<MotionIcon />}
        />

        <ControlButton
          label="Guide"
          value={helpVisible ? "On" : "Off"}
          pressed={helpVisible}
          onClick={toggleHelp}
          icon={<HelpIcon />}
        />

        <ControlButton
          label="Index"
          onClick={() => openDrawer({ kind: "directory" })}
          icon={<GridIcon />}
        />
      </div>

      {soundPlaying && (
        <div
          className="flex items-center justify-center gap-[0.2cqw] border-t border-[#1a2136] px-[0.2cqw] py-[0.24cqw]"
          role="group"
          aria-label="Ambience volume"
        >
          {(["low", "full"] as const).map((option) => (
            <button
              key={option}
              type="button"
              onClick={() => onSetVolume(option)}
              aria-pressed={volumeLevel === option}
              className="flex-1 rounded-[3px] px-[0.3cqw] py-[0.15cqw] font-mono uppercase tracking-[0.1em] transition-colors"
              style={{
                fontSize: "clamp(6px,0.48cqw,11px)",
                background: volumeLevel === option ? "var(--neon-cyan)" : "transparent",
                color: volumeLevel === option ? "var(--night-0)" : "var(--ink-dim)",
              }}
            >
              {option}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
