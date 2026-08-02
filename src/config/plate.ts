import type { Quad } from "@/lib/homography";
import type { BillboardZone } from "@/types/project";

/**
 * The hybrid stage.
 *
 * The environment is a single cinematic background plate — an original image of
 * a rain-soaked neon intersection whose sign faces are deliberately BLANK. The
 * app then perspective-maps live HTML onto those faces, so project copy is
 * never baked into the artwork: it stays indexable, selectable, translatable,
 * screen-reader readable, and updated hourly from GitHub without touching the
 * image.
 *
 * If the plate file is missing the app falls back to the procedural CSS/SVG
 * city, so the site is never broken by a missing asset.
 *
 * ── Replacing the plate ──────────────────────────────────────────────
 * Drop any 16:9 image matching `PLATE_SPEC` at public/city/environment/, then
 * re-measure: load `?stage=plate&calibrate=1` and adjust `BILLBOARD_QUADS`
 * until each outline sits on a sign face. See docs/PLATE.md.
 */

export const PLATE = {
  /**
   * Probed in order on mount; the first that loads wins.
   *
   * Only list formats that are actually present. A speculative entry costs
   * every visitor a guaranteed 404 and a console error before the probe falls
   * through — add `city-plate.avif` back here at the same time as the file,
   * not before.
   */
  sources: ["/city/environment/city-plate.webp", "/city/environment/city-plate.png"],
  width: 1920,
  height: 1080,
} as const;

/** What a replacement plate has to contain for the mapping to line up. */
export const PLATE_SPEC = {
  aspect: "16:9",
  vanishingPoint: { x: 50, y: 55 },
  requirements: [
    "Street-level one-point perspective, vanishing point at 50% / 55%",
    "Buildings filling the left and right thirds from the top edge to the pavement",
    "Wet road across the lower half, narrowing toward the vanishing point",
    "Sign faces BLANK — frames, brackets and bulb borders visible, no text or artwork",
    "No readable words, no brand marks, no traced real locations",
  ],
} as const;

/**
 * `buildQuad` and the wall profiles below are the *generator* for a plate whose
 * boards converge with the facade. The plate currently installed does not — its
 * boards are constant-width parallelograms — so the live quads further down are
 * measured directly instead. Kept because a differently-composed plate will
 * likely want the generator again.
 */

interface WallProfile {
  nearX: number;
  farX: number;
  nearTop: number;
  nearBottom: number;
  farTop: number;
  farBottom: number;
}

export const LEFT: WallProfile = {
  nearX: 3,
  farX: 33,
  nearTop: 0,
  nearBottom: 93,
  farTop: 27,
  farBottom: 67,
};

export const RIGHT: WallProfile = {
  nearX: 97,
  farX: 67,
  nearTop: 0,
  nearBottom: 93,
  farTop: 27,
  farBottom: 67,
};

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

/**
 * @param wall  which facade
 * @param xa    near-edge position, 0 = the wall's near edge, 1 = its far edge
 * @param xb    far-edge position, same scale
 * @param t0    top of the sign, 0 = roofline, 1 = pavement
 * @param t1    bottom of the sign
 */
export function buildQuad(
  wall: WallProfile,
  xa: number,
  xb: number,
  t0: number,
  t1: number,
): Quad {
  const edge = (f: number, t: number) => {
    const x = lerp(wall.nearX, wall.farX, f);
    const top = lerp(wall.nearTop, wall.farTop, f);
    const bottom = lerp(wall.nearBottom, wall.farBottom, f);
    return { x, y: lerp(top, bottom, t) };
  };

  const quad: Quad = [edge(xa, t0), edge(xb, t0), edge(xb, t1), edge(xa, t1)];

  // On the right-hand wall the near edge is the *right* edge, so building the
  // quad near-first winds it anticlockwise and the homography mirrors the
  // content. Re-order to screen space — top-left first — whenever that happens.
  return quad[0].x > quad[1].x ? [quad[1], quad[0], quad[3], quad[2]] : quad;
}

/** A flat quad for a sign that faces the camera square-on. */
export function flatQuad(cx: number, cy: number, w: number, h: number): Quad {
  const x0 = cx - w / 2;
  const x1 = cx + w / 2;
  const y0 = cy - h / 2;
  const y1 = cy + h / 2;
  return [
    { x: x0, y: y0 },
    { x: x1, y: y0 },
    { x: x1, y: y1 },
    { x: x0, y: y1 },
  ];
}

/** Pull a quad in from the neon border so the lit face sits inside the frame. */
function inset(quad: Quad, amount = 0.55): Quad {
  const cx = quad.reduce((s, p) => s + p.x, 0) / 4;
  const cy = quad.reduce((s, p) => s + p.y, 0) / 4;
  return quad.map((p) => {
    const dx = p.x - cx;
    const dy = p.y - cy;
    const len = Math.hypot(dx, dy) || 1;
    return { x: p.x - (dx / len) * amount, y: p.y - (dy / len) * amount };
  }) as Quad;
}

/**
 * Measured off the installed plate (`city-plate.png`, 1672×941) by zooming each
 * column to a 1% grid and reading the frame corners — not derived from
 * `buildQuad`, because these boards are constant-width parallelograms rather
 * than the converging faces the generator assumes.
 *
 * Corners are top-left, top-right, bottom-right, bottom-left **in screen
 * space**. Left-hand boards slant down to the right; right-hand boards slant up
 * to the right. Get that winding wrong and the sign renders mirrored.
 */
export const BILLBOARD_QUADS: Partial<Record<BillboardZone, Quad>> = {
  // The centre marquee is square-on; these are the inner edges of the bulb row.
  hero: inset([
    { x: 38.6, y: 30.3 },
    { x: 61.1, y: 30.3 },
    { x: 61.1, y: 45.6 },
    { x: 38.6, y: 45.6 },
  ]),

  "left-1": inset([
    { x: 12.1, y: 3.1 },
    { x: 28.1, y: 12.0 },
    { x: 28.1, y: 23.9 },
    { x: 12.1, y: 16.1 },
  ]),
  "left-2": inset([
    { x: 11.6, y: 20.4 },
    { x: 27.8, y: 27.2 },
    { x: 27.8, y: 36.7 },
    { x: 11.6, y: 32.4 },
  ]),
  "left-3": inset([
    { x: 11.5, y: 36.9 },
    { x: 27.8, y: 40.9 },
    { x: 27.8, y: 52.0 },
    { x: 11.5, y: 49.6 },
  ]),
  "left-4": inset([
    { x: 11.3, y: 52.0 },
    { x: 27.6, y: 55.5 },
    { x: 27.6, y: 65.0 },
    { x: 11.3, y: 63.9 },
  ]),

  "right-1": inset([
    { x: 68.3, y: 15.9 },
    { x: 84.1, y: 5.2 },
    { x: 84.1, y: 16.9 },
    { x: 68.3, y: 25.3 },
  ]),
  "right-2": inset([
    { x: 68.4, y: 29.8 },
    { x: 84.3, y: 22.3 },
    { x: 84.3, y: 34.1 },
    { x: 68.4, y: 40.0 },
  ]),
  "right-3": inset([
    { x: 68.5, y: 42.2 },
    { x: 84.4, y: 36.6 },
    { x: 84.4, y: 49.7 },
    { x: 68.5, y: 53.1 },
  ]),
  "right-4": inset([
    { x: 68.7, y: 54.5 },
    { x: 83.0, y: 52.0 },
    { x: 83.0, y: 63.0 },
    { x: 68.7, y: 65.0 },
  ]),
};

/**
 * The plate draws the phone booth, mailbox and newsstand as part of the
 * photograph. These are the invisible accessible hotspots laid over them —
 * real buttons with real names, positioned on the objects in the image.
 */
export const ENVIRONMENT_HOTSPOTS = [
  { id: "phone-booth", label: "About", left: 3.2, top: 58.5, width: 6.6, height: 34.5 },
  { id: "mailbox", label: "Contact", left: 12.5, top: 71.5, width: 7.2, height: 21 },
  { id: "newsstand", label: "City news", left: 81, top: 56, width: 18, height: 38 },
] as const;

/** Signs that stay on the stage. Everything else lives in the directory. */
export const PLATE_ZONES = Object.keys(BILLBOARD_QUADS) as BillboardZone[];
