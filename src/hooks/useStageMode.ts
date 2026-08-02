"use client";

import { useMemo, useSyncExternalStore } from "react";

export type StageMode = "auto" | "plate" | "procedural";

/**
 * Stage overrides, read from the URL.
 *
 * `?stage=plate` forces the plate stage even if the image has not loaded, and
 * `?stage=procedural` forces the fallback. This exists because the automatic
 * fallback is *silent* by design — which is exactly what you do not want while
 * verifying a new plate, where a mistyped filename would quietly hand you a
 * screenshot of the procedural city and look like the plate simply rendered
 * badly.
 *
 * `?calibrate=1` overlays the billboard quads and hotspot boxes so they can be
 * measured against whatever plate is installed.
 *
 * The query string is an external value, so it is read through
 * `useSyncExternalStore` as a plain string — returning a parsed object from the
 * snapshot would hand React a new identity every call and spin.
 */

// These flags only change on a full navigation, so there is nothing to observe.
const subscribe = () => () => {};
const getSnapshot = () => window.location.search;
const getServerSnapshot = () => "";

export function useStageMode(): { mode: StageMode; calibrate: boolean } {
  const search = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  return useMemo(() => {
    const params = new URLSearchParams(search);
    const raw = params.get("stage");
    return {
      mode: (raw === "plate" || raw === "procedural" ? raw : "auto") as StageMode,
      calibrate: params.get("calibrate") === "1",
    };
  }, [search]);
}
