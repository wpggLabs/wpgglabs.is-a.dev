/**
 * Perspective-mapping a rectangle onto an arbitrary quadrilateral.
 *
 * This is what lets live HTML sit on a billboard in a photographic plate: given
 * the four corners of the sign face as they appear in the image, we solve the
 * homography that maps the element's own rectangle onto that quad and hand it
 * to CSS as a `matrix3d`. The text stays real HTML — selectable, translatable,
 * readable by a screen reader — while appearing to lie on the surface.
 */

export interface Point {
  x: number;
  y: number;
}

/** Corners in order: top-left, top-right, bottom-right, bottom-left. */
export type Quad = [Point, Point, Point, Point];

/**
 * Solve the homography taking the unit square (0,0) (1,0) (1,1) (0,1) to the
 * given quad, then rescale it so the source is a `width` x `height` rectangle.
 *
 * Returns a CSS `matrix3d(...)` string, or null if the quad is degenerate.
 */
export function quadToMatrix3d(quad: Quad, width: number, height: number): string | null {
  if (width <= 0 || height <= 0) return null;

  const [p0, p1, p2, p3] = quad;

  const dx1 = p1.x - p2.x;
  const dx2 = p3.x - p2.x;
  const dx3 = p0.x - p1.x + p2.x - p3.x;
  const dy1 = p1.y - p2.y;
  const dy2 = p3.y - p2.y;
  const dy3 = p0.y - p1.y + p2.y - p3.y;

  let a: number;
  let b: number;
  let c: number;
  let d: number;
  let e: number;
  let f: number;
  let g: number;
  let h: number;

  if (Math.abs(dx3) < 1e-9 && Math.abs(dy3) < 1e-9) {
    // The quad is a parallelogram — the mapping is affine.
    a = p1.x - p0.x;
    b = p3.x - p0.x;
    c = p0.x;
    d = p1.y - p0.y;
    e = p3.y - p0.y;
    f = p0.y;
    g = 0;
    h = 0;
  } else {
    const den = dx1 * dy2 - dy1 * dx2;
    if (Math.abs(den) < 1e-9) return null;

    g = (dx3 * dy2 - dy3 * dx2) / den;
    h = (dx1 * dy3 - dy1 * dx3) / den;
    a = p1.x - p0.x + g * p1.x;
    b = p3.x - p0.x + h * p3.x;
    c = p0.x;
    d = p1.y - p0.y + g * p1.y;
    e = p3.y - p0.y + h * p3.y;
    f = p0.y;
  }

  // The homography above maps the unit square. Rescale so it maps the
  // element's own pixel box instead.
  const a1 = a / width;
  const d1 = d / width;
  const g1 = g / width;
  const b1 = b / height;
  const e1 = e / height;
  const h1 = h / height;

  // CSS matrix3d is column-major.
  const m = [a1, d1, 0, g1, b1, e1, 0, h1, 0, 0, 1, 0, c, f, 0, 1];

  if (m.some((v) => !Number.isFinite(v))) return null;

  return `matrix3d(${m.map((v) => Number(v.toFixed(6))).join(",")})`;
}

/** Axis-aligned bounds of a quad — used to size the element before warping. */
export function quadBounds(quad: Quad) {
  const xs = quad.map((p) => p.x);
  const ys = quad.map((p) => p.y);
  const left = Math.min(...xs);
  const top = Math.min(...ys);
  return {
    left,
    top,
    width: Math.max(...xs) - left,
    height: Math.max(...ys) - top,
  };
}

/** Move a quad into a local space whose origin is the element's own corner. */
export function localiseQuad(quad: Quad, originX: number, originY: number): Quad {
  return quad.map((p) => ({ x: p.x - originX, y: p.y - originY })) as Quad;
}
