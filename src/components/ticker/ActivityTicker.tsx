"use client";

import { useEffect, useState } from "react";
import { useScene } from "@/context/ScenePreferencesContext";

export interface ActivityEntry {
  id: string;
  text: string;
  url?: string;
}

/**
 * The overhead activity crawl.
 *
 * In `still` mode it stops scrolling and steps through entries one at a time
 * instead, so the information keeps updating for people who have asked the page
 * to hold still.
 */
export function ActivityTicker({ items }: { items: ActivityEntry[] }) {
  const { motion } = useScene();
  const [index, setIndex] = useState(0);
  const still = motion === "still";

  useEffect(() => {
    if (!still || items.length < 2) return;
    const timer = window.setInterval(() => setIndex((i) => (i + 1) % items.length), 6000);
    return () => window.clearInterval(timer);
  }, [still, items.length]);

  if (items.length === 0) return null;

  const duration = Math.max(40, items.length * 7);

  return (
    <div
      className="absolute inset-x-0 top-0 flex items-center border-b border-[color:var(--rule)] bg-[rgba(3,4,10,0.86)] backdrop-blur-[2px]"
      style={{ height: "4.6%", zIndex: "var(--z-ticker)" }}
    >
      <p
        className="accent-magenta neon-tube shrink-0 border-r border-[color:var(--rule)] px-[1cqw] font-[family-name:var(--font-display)] tracking-[0.2em] whitespace-nowrap"
        style={{ fontSize: "clamp(8px,0.68cqw,15px)" }}
      >
        ▶▶ LIVE FROM THE LAB
      </p>

      <div className="min-w-0 flex-1 overflow-hidden px-[0.8cqw]">
        {still ? (
          <p
            className="truncate font-[family-name:var(--font-mono)] uppercase tracking-[0.14em] text-[color:var(--ink-dim)]"
            style={{ fontSize: "clamp(8px,0.62cqw,14px)" }}
            aria-live="polite"
          >
            {items[index]?.text}
          </p>
        ) : (
          <div
            className="ticker-track"
            style={{ ["--ticker-duration" as string]: `${duration}s` }}
          >
            {[0, 1].map((copy) => (
              <span key={copy} aria-hidden={copy === 1} className="flex items-center">
                {items.map((item) => (
                  <span
                    key={`${copy}-${item.id}`}
                    className="flex items-center font-[family-name:var(--font-mono)] uppercase tracking-[0.14em] text-[color:var(--ink-dim)]"
                    style={{ fontSize: "clamp(8px,0.62cqw,14px)" }}
                  >
                    <span className="px-[1.1cqw]">{item.text}</span>
                    <span className="text-[color:var(--neon-cyan)]" aria-hidden="true">
                      •
                    </span>
                  </span>
                ))}
              </span>
            ))}
          </div>
        )}
      </div>

      <p
        className="accent-green neon-tube shrink-0 border-l border-[color:var(--rule)] px-[1cqw] font-[family-name:var(--font-display)] tracking-[0.18em] whitespace-nowrap"
        style={{ fontSize: "clamp(8px,0.66cqw,15px)" }}
      >
        LAB STATUS: ONLINE
      </p>
    </div>
  );
}
