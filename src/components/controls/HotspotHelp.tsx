"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect } from "react";
import { useScene } from "@/context/ScenePreferencesContext";
import { usePersistentPreference } from "@/hooks/usePersistentPreference";

const isBoolean = (value: unknown): value is boolean => typeof value === "boolean";

const HOTSPOTS = [
  { id: "hero", x: 50, y: 21, label: "Featured project", align: "centre" },
  { id: "left", x: 13, y: 33, label: "Products", align: "left" },
  { id: "right", x: 87, y: 30, label: "Platforms & systems", align: "right" },
  { id: "signs", x: 30, y: 52, label: "Experiments", align: "left" },
  { id: "phone", x: 7.5, y: 70, label: "About the lab", align: "left" },
  { id: "mail", x: 18, y: 88, label: "Contact", align: "left" },
  { id: "news", x: 88, y: 74, label: "City news", align: "right" },
  { id: "ticker", x: 50, y: 96, label: "Headlines & GitHub activity", align: "centre" },
] as const;

/**
 * A one-off orientation pass over the scene. It appears on a first visit,
 * gets out of the way immediately afterwards, and can be summoned again from
 * the Guide control — no permanent tutorial furniture bolted to the city.
 */
export function HotspotHelp() {
  const { helpVisible, toggleHelp, motion: motionLevel, drawer } = useScene();
  const [seen, setSeen] = usePersistentPreference<boolean>(
    "wpgg-city-guided",
    false,
    isBoolean,
  );

  useEffect(() => {
    if (seen || drawer.kind !== "none") return;
    const timer = window.setTimeout(() => {
      toggleHelp();
      setSeen(true);
    }, 2200);
    return () => window.clearTimeout(timer);
  }, [seen, drawer.kind, toggleHelp, setSeen]);

  // A guide that never leaves is clutter; close it on its own.
  useEffect(() => {
    if (!helpVisible) return;
    const timer = window.setTimeout(() => toggleHelp(), 9000);
    return () => window.clearTimeout(timer);
  }, [helpVisible, toggleHelp]);

  const instant = motionLevel === "still";

  return (
    <AnimatePresence>
      {helpVisible && (
        <motion.div
          className="layer"
          style={{ zIndex: "var(--z-controls)" }}
          initial={{ opacity: instant ? 1 : 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: instant ? 1 : 0 }}
          transition={{ duration: instant ? 0 : 0.3 }}
          role="note"
          aria-label="Guide to the interactive parts of the scene"
        >
          <div className="absolute inset-0 bg-[rgba(2,3,8,0.42)]" aria-hidden="true" />

          {HOTSPOTS.map((spot, index) => (
            <motion.div
              key={spot.id}
              className="pointer-events-none absolute"
              style={{
                left: `${spot.x}%`,
                top: `${spot.y}%`,
                transform:
                  spot.align === "centre"
                    ? "translate(-50%,-50%)"
                    : spot.align === "right"
                      ? "translate(-100%,-50%)"
                      : "translate(0,-50%)",
              }}
              initial={{ opacity: instant ? 1 : 0, y: instant ? 0 : 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: instant ? 0 : index * 0.05, duration: 0.24 }}
            >
              <span
                className="flex items-center gap-2 rounded-[5px] border border-[color:var(--neon-cyan)] px-3 py-1.5 font-mono uppercase tracking-[0.16em] whitespace-nowrap text-[color:var(--ink)]"
                style={{
                  fontSize: "clamp(8px,0.62cqw,14px)",
                  background: "rgba(3,5,12,0.92)",
                  boxShadow: "0 0 14px rgba(38,230,255,0.35)",
                }}
              >
                <span
                  aria-hidden="true"
                  className="inline-block h-1.5 w-1.5 rounded-full"
                  style={{ background: "var(--neon-cyan)", boxShadow: "0 0 6px var(--neon-cyan)" }}
                />
                {spot.label}
              </span>
            </motion.div>
          ))}

          <div className="absolute inset-x-0 flex justify-center" style={{ top: "8.5%" }}>
            <button
              type="button"
              onClick={toggleHelp}
              className="pointer-events-auto rounded-[6px] border border-[color:var(--rule-strong)] bg-[rgba(3,5,12,0.94)] px-5 py-2.5 font-mono text-[11px] uppercase tracking-[0.18em] text-[color:var(--ink)] transition-colors hover:border-[color:var(--neon-cyan)]"
            >
              Everything lit is clickable — dismiss guide
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
