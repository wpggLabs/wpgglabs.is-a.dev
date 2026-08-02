import type { CityLayout, SceneEventKind } from "@/types/city";
import { resolveSiteUrl } from "@/lib/site-url";

/**
 * Scene geometry.
 *
 * The city is drawn inside a fixed 16:9 "stage" that is scaled to fit the
 * viewport (see `.city-stage` in globals.css), so every coordinate below is a
 * percentage of that stage and the whole composition holds its proportions from
 * 1366×768 up to an ultrawide display without anything being re-laid-out.
 *
 * Depth is *not* what produces the perspective — the walls are real rotated
 * planes and CSS projects them against `perspective-origin`, which sits on the
 * vanishing point. `depth` (0 = nearest the viewer, 1 = at the vanishing point)
 * only drives atmospheric haze and stacking, the two things CSS perspective
 * cannot do on its own.
 */

/** Vanishing point, as a percentage of the stage. Sits low so the street takes
 *  the bottom of the frame and the buildings tower over the viewer. */
export const VANISHING_POINT = { x: 50, y: 55 } as const;

/** How hard the side walls turn away from the viewer. */
export const WALL_ROTATION_DEG = 25;

/** Distance from the eye to the projection plane. Smaller = a tighter canyon. */
export const SCENE_PERSPECTIVE_PX = 1250;

/**
 * Wall-space coordinates. `x` is the distance from the wall's *outer* edge —
 * the edge nearest the viewer — for both walls, so the two sides stay
 * symmetrical and readable. `y` runs top to bottom. Widths are wall-relative.
 */
export const CITY_LAYOUT: CityLayout = {
  hero: { wall: "centre", x: 50, y: 13, width: 27, depth: 0.55, format: "marquee", tier: "primary" },

  // ── Left facade ──────────────────────────────────────────────────────
  // A rooftop sign on the skyline, a painted board, a bulb marquee, then the
  // small stuff: a ticker strip and a vertical blade down at shopfront level.
  "left-1": { wall: "left", x: 3, y: 2, width: 34, height: 11, depth: 0.04, format: "rooftop", tier: "primary" },
  "left-2": { wall: "left", x: 4, y: 18, width: 32, height: 12.5, depth: 0.07, format: "board", tier: "primary" },
  "left-3": { wall: "left", x: 4.5, y: 35, width: 31, height: 12.5, depth: 0.1, format: "marquee", tier: "primary" },
  "left-4": { wall: "left", x: 5, y: 52, width: 29, height: 5.5, depth: 0.13, format: "strip", tier: "secondary" },
  "left-5": { wall: "left", x: 5, y: 61, width: 7.5, height: 27, depth: 0.16, format: "blade", tier: "secondary" },

  // ── Right facade ─────────────────────────────────────────────────────
  "right-1": { wall: "right", x: 3, y: 3, width: 34, height: 13.5, depth: 0.04, format: "curved", tier: "primary" },
  "right-2": { wall: "right", x: 4, y: 21, width: 32, height: 12.5, depth: 0.07, format: "board", tier: "primary" },
  "right-3": { wall: "right", x: 4.5, y: 38, width: 31, height: 12.5, depth: 0.1, format: "board", tier: "primary" },
  "right-4": { wall: "right", x: 4, y: 55, width: 15, height: 15, depth: 0.13, format: "square", tier: "primary" },
  "right-5": { wall: "right", x: 22, y: 56, width: 14, height: 5, depth: 0.14, format: "strip", tier: "secondary" },
  // Pushed further down the facade so the newsstand doesn't sit on top of it.
  "right-6": { wall: "right", x: 22, y: 65, width: 7, height: 20, depth: 0.17, format: "blade", tier: "secondary" },

  // ── Second depth band: signs projecting out over the pavement ────────
  "sign-1": { wall: "left", x: 41, y: 24, width: 6, height: 20, depth: 0.44, format: "projecting", tier: "secondary" },
  "sign-2": { wall: "left", x: 47, y: 58, width: 16, height: 5, depth: 0.5, format: "strip", tier: "secondary" },
  "sign-3": { wall: "right", x: 41, y: 28, width: 6, height: 19, depth: 0.44, format: "projecting", tier: "secondary" },
  "sign-4": { wall: "right", x: 48, y: 60, width: 15, height: 5, depth: 0.5, format: "strip", tier: "secondary" },

  // Never rendered on a wall — directory and deep links only.
  directory: { wall: "centre", x: 50, y: 50, width: 0, depth: 1, format: "strip", tier: "secondary" },
};

/** Road lanes, as a percentage of stage height. Front lanes are nearer. */
export const TRAFFIC_LANES = [
  { y: 58, scale: 0.2, speed: 17000, layer: "rear" },
  { y: 63, scale: 0.34, speed: 14000, layer: "rear" },
  { y: 71, scale: 0.58, speed: 10500, layer: "rear" },
  { y: 81, scale: 0.9, speed: 8000, layer: "front" },
  { y: 93, scale: 1.3, speed: 6000, layer: "front" },
] as const;

/**
 * Traffic that is always on the street rather than scheduled. Negative
 * animation delays start each vehicle part-way through its run, so the road is
 * populated the instant the page paints instead of waiting for a spawn.
 */
export const AMBIENT_TRAFFIC = [
  { lane: 0, kind: "car", direction: -1, delay: -3000 },
  { lane: 1, kind: "taxi", direction: 1, delay: -9000 },
  { lane: 1, kind: "car", direction: 1, delay: -3600 },
  { lane: 2, kind: "car", direction: -1, delay: -2000 },
  { lane: 2, kind: "taxi", direction: -1, delay: -7000 },
  { lane: 3, kind: "taxi", direction: 1, delay: -2600 },
  { lane: 3, kind: "van", direction: -1, delay: -6200 },
  { lane: 3, kind: "car", direction: 1, delay: -300 },
  { lane: 4, kind: "taxi", direction: 1, delay: -4200 },
  { lane: 4, kind: "car", direction: -1, delay: -1400 },
] as const;

/**
 * Event scheduler cadence, in milliseconds. The scheduler picks a delay
 * uniformly between min and max, never repeats the previous kind twice, and
 * runs at most one major event at a time.
 */
export const EVENT_CADENCE: Record<SceneEventKind, { min: number; max: number; major: boolean }> = {
  taxi: { min: 8000, max: 20000, major: false },
  van: { min: 12000, max: 26000, major: false },
  bus: { min: 18000, max: 40000, major: false },
  steam: { min: 20000, max: 50000, major: false },
  marquee: { min: 45000, max: 90000, major: false },
  plane: { min: 90000, max: 180000, major: true },
  helicopter: { min: 110000, max: 210000, major: true },
  siren: { min: 150000, max: 300000, major: true },
};

/** Nothing dramatic fires until the visitor has had time to look around. */
export const FIRST_MAJOR_EVENT_DELAY_MS = 42000;

/** Pedestrian silhouettes alive at once, per viewport class. */
export const PEDESTRIAN_BUDGET = { desktop: 26, tablet: 12, mobile: 0 } as const;

/** Rain particles at 1× stage area, scaled by viewport class. */
export const RAIN_BUDGET = { desktop: 260, tablet: 150, mobile: 70 } as const;

/** Canvas never renders above this device pixel ratio. */
export const MAX_DPR = 1.5;

/**
 * On the path prefix
 * ------------------
 * The site runs at a domain root on Vercel and under /wpgglabs.is-a.dev on the GitHub
 * Pages project site. Two mechanisms cover that, and neither is this module:
 *
 *  - Internal links: `AppLink` in DeploymentContext applies the configured
 *    prefix and uses native navigation for the static GitHub Pages export.
 *    Next's own chunks use `basePath` in next.config.ts.
 *  - The background plate: a raw URL string Next does not rewrite, so the
 *    prefix is read on the server in `app/page.tsx` and threaded down to
 *    `usePlateSource`. Reading `NEXT_PUBLIC_BASE_PATH` in the client bundle
 *    was not reliable — it inlined as empty — so it is passed explicitly.
 */

/** The canonical home of the site. Everything else is a preview. */
export const CANONICAL_SITE_URL = "https://wpggLabs.is-a.dev";

/**
 * Where this particular build is being served from. Static previews set
 * `NEXT_PUBLIC_SITE_URL`; Vercel previews use the framework-prefixed deployment
 * variables that Vercel supplies at build time. Keeping this value public also
 * makes server-rendered metadata and client-side contact links agree.
 */
export const SITE_URL = resolveSiteUrl(
  {
    explicitSiteUrl: process.env.NEXT_PUBLIC_SITE_URL,
    vercelEnvironment: process.env.NEXT_PUBLIC_VERCEL_ENV,
    vercelUrl: process.env.NEXT_PUBLIC_VERCEL_URL,
  },
  CANONICAL_SITE_URL,
);

/**
 * False on a preview host. A full copy of the site competing with production in
 * search results is worse than no preview at all, so previews are de-indexed.
 */
export const IS_CANONICAL_HOST =
  SITE_URL.toLowerCase() === CANONICAL_SITE_URL.toLowerCase();

export const CONTACT = {
  email: "wpgglabs@gmail.com",
  github: "https://github.com/wpggLabs",
  x: "https://twitter.com/wpggLabs",
  site: SITE_URL,
} as const;

/** Environmental copy. Used sparingly on non-interactive signage. */
export const AMBIENT_COPY = [
  "LIVE FROM THE LAB",
  "THE CITY OF PROJECTS",
  "NOW SHIPPING",
  "EXPERIMENTS NEVER SLEEP",
  "INDEPENDENT SOFTWARE DISTRICT",
  "BUILDING NOW",
] as const;
