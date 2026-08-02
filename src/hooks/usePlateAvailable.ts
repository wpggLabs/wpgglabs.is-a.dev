"use client";

import { useEffect, useState } from "react";
import { PLATE } from "@/config/plate";

/**
 * Resolve which background plate is actually installed.
 *
 * Returns the URL that loaded, `null` if none did, or `undefined` while still
 * probing — so the caller can hold the black loading frame rather than flashing
 * the procedural fallback and then swapping.
 *
 * This deliberately probes and returns a *concrete* URL rather than letting
 * `<picture>` choose. A `<source type="image/avif">` is selected on format
 * support alone: Chrome takes it and then 404s, with no fall-through to the
 * `<img>` below. Probing means the element is only ever pointed at a file that
 * has already loaded.
 *
 * The plate is optional. With none installed the scene renders the procedural
 * CSS/SVG city, so dropping an image into `public/city/environment/` is the
 * entire upgrade — no code change.
 *
 * `basePath` is threaded down from a server component rather than read from
 * `process.env` here: the plate URL is a raw string that Next's basePath
 * rewriting does not touch, and the NEXT_PUBLIC_ inlining did not reach this
 * bundle reliably. Passing it explicitly removes the guesswork.
 */
export function usePlateSource(basePath = ""): string | null | undefined {
  const [src, setSrc] = useState<string | null | undefined>(undefined);

  useEffect(() => {
    let cancelled = false;

    const probe = (index: number) => {
      if (index >= PLATE.sources.length) {
        if (!cancelled) setSrc(null);
        return;
      }

      const candidate = `${basePath}${PLATE.sources[index]}`;
      const image = new Image();
      image.decoding = "async";
      image.onload = () => {
        if (!cancelled) setSrc(candidate);
      };
      image.onerror = () => {
        if (!cancelled) probe(index + 1);
      };
      image.src = candidate;
    };

    probe(0);
    return () => {
      cancelled = true;
    };
  }, [basePath]);

  return src;
}
