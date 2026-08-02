"use client";

import { useSyncExternalStore } from "react";
import type { ViewportClass } from "@/types/city";

const DESKTOP = "(min-width: 1280px)";
const TABLET = "(min-width: 768px)";

function subscribe(onChange: () => void) {
  const desktop = window.matchMedia(DESKTOP);
  const tablet = window.matchMedia(TABLET);
  desktop.addEventListener("change", onChange);
  tablet.addEventListener("change", onChange);
  return () => {
    desktop.removeEventListener("change", onChange);
    tablet.removeEventListener("change", onChange);
  };
}

/**
 * The scene has three builds, not a fluid squeeze: the full city on desktop, a
 * thinner one on tablet, and a deliberately different single-billboard layout
 * on phones. Server-rendered as `desktop` so the semantic markup is always
 * present; corrected on hydration.
 */
export function useViewportClass(): ViewportClass {
  return useSyncExternalStore(
    subscribe,
    () => {
      if (window.matchMedia(DESKTOP).matches) return "desktop" as const;
      if (window.matchMedia(TABLET).matches) return "tablet" as const;
      return "mobile" as const;
    },
    () => "desktop" as const,
  );
}
