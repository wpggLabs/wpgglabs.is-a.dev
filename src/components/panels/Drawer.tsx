"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useId, useRef, type ReactNode } from "react";
import { useScene } from "@/context/ScenePreferencesContext";

const FOCUSABLE =
  'a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])';

/**
 * The panel every hotspot opens into.
 *
 * Handles the modal contract properly: focus moves in on open and returns to
 * whatever opened it on close, Tab is trapped inside, Escape closes, and the
 * city behind is made inert so a screen reader never wanders into a scene the
 * visitor can't see past.
 */
export function Drawer({
  open,
  onClose,
  title,
  eyebrow,
  accent = "cyan",
  side = "right",
  children,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  eyebrow?: string;
  accent?: "magenta" | "cyan" | "amber" | "red" | "green";
  side?: "right" | "centre";
  children: ReactNode;
}) {
  const panelRef = useRef<HTMLDivElement>(null);
  const restoreTo = useRef<HTMLElement | null>(null);
  const titleId = useId();
  const { motion: motionLevel } = useScene();

  // Remember the trigger, move focus in, and put it back on the way out.
  useEffect(() => {
    if (!open) return;

    restoreTo.current = document.activeElement as HTMLElement | null;
    const panel = panelRef.current;
    const first = panel?.querySelector<HTMLElement>(FOCUSABLE);
    (first ?? panel)?.focus();

    return () => {
      const target = restoreTo.current;
      if (target && document.contains(target)) target.focus();
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.stopPropagation();
        onClose();
        return;
      }

      if (event.key !== "Tab") return;

      const panel = panelRef.current;
      if (!panel) return;

      const targets = [...panel.querySelectorAll<HTMLElement>(FOCUSABLE)].filter(
        (element) => element.offsetParent !== null || element === document.activeElement,
      );
      if (targets.length === 0) return;

      const first = targets[0];
      const last = targets[targets.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown, true);
    return () => document.removeEventListener("keydown", onKeyDown, true);
  }, [open, onClose]);

  const instant = motionLevel === "still";

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 flex"
          style={{
            zIndex: "var(--z-drawer)",
            justifyContent: side === "right" ? "flex-end" : "center",
            alignItems: side === "right" ? "stretch" : "center",
          }}
        >
          <motion.button
            type="button"
            aria-label="Close panel"
            onClick={onClose}
            className="absolute inset-0 h-full w-full cursor-default bg-[rgba(2,3,8,0.72)] backdrop-blur-[3px]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: instant ? 0 : 0.22 }}
            tabIndex={-1}
          />

          <motion.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            tabIndex={-1}
            className={`accent-${accent} relative flex flex-col overflow-hidden border-[color:var(--rule-strong)] bg-[color:var(--panel-solid)] outline-none`}
            style={{
              width: side === "right" ? "min(560px, 100vw)" : "min(920px, 94vw)",
              maxHeight: side === "right" ? "100dvh" : "88dvh",
              height: side === "right" ? "100dvh" : "auto",
              borderLeftWidth: side === "right" ? 1 : 0,
              borderWidth: side === "centre" ? 1 : undefined,
              borderRadius: side === "centre" ? "var(--radius-lg)" : 0,
              boxShadow:
                "0 0 0 1px color-mix(in srgb, var(--accent) 22%, transparent), 0 30px 90px rgba(0,0,0,0.72)",
            }}
            initial={
              instant
                ? { opacity: 1 }
                : side === "right"
                  ? { x: 40, opacity: 0 }
                  : { y: 24, opacity: 0, scale: 0.98 }
            }
            animate={{ x: 0, y: 0, opacity: 1, scale: 1 }}
            exit={
              instant
                ? { opacity: 1 }
                : side === "right"
                  ? { x: 40, opacity: 0 }
                  : { y: 16, opacity: 0, scale: 0.99 }
            }
            transition={{ duration: instant ? 0 : 0.26, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* top neon rule */}
            <div
              aria-hidden="true"
              className="h-[2px] w-full"
              style={{
                background:
                  "linear-gradient(90deg, transparent, var(--accent), transparent)",
                boxShadow: "0 0 12px var(--accent)",
              }}
            />

            <header className="flex items-start justify-between gap-4 border-b border-[color:var(--rule)] px-6 py-5">
              <div className="min-w-0">
                {eyebrow && (
                  <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-[color:var(--ink-faint)]">
                    {eyebrow}
                  </p>
                )}
                <h2
                  id={titleId}
                  className="neon-text mt-1 font-[family-name:var(--font-display)] text-3xl leading-none tracking-[0.04em]"
                >
                  {title}
                </h2>
              </div>

              <button
                type="button"
                onClick={onClose}
                className="shrink-0 rounded-[4px] border border-[color:var(--rule-strong)] px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-[color:var(--ink-dim)] transition-colors hover:border-[color:var(--accent)] hover:text-[color:var(--ink)]"
              >
                Close
                <span className="sr-only"> panel (Escape)</span>
              </button>
            </header>

            <div className="drawer-scroll flex-1 px-6 py-5">{children}</div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
