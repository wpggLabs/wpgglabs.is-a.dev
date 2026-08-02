import type { BillboardZone } from "./project";

export type MotionLevel = "full" | "reduced" | "still";
export type ViewportClass = "mobile" | "tablet" | "desktop";

/** Which wall a zone belongs to. Drives the perspective transform. */
export type Wall = "left" | "right" | "centre";

/**
 * How a sign is built. A street full of identical rectangles reads as a
 * dashboard; the variety is what makes it read as signage.
 */
export type SignFormat =
  | "board" // large painted board in a metal frame
  | "marquee" // bulb-lit theatre marquee
  | "blade" // tall vertical neon blade
  | "strip" // narrow horizontal ticker strip
  | "square" // square display panel
  | "projecting" // sign standing off the wall, facing down the street
  | "rooftop" // sign standing on the roofline, open steel frame
  | "curved"; // curved corner screen wrapping the building edge

export interface ZonePlacement {
  wall: Wall;
  /** Percentage offsets inside the wall's own coordinate space. */
  x: number;
  y: number;
  /** Sign width in wall-space percent. */
  width: number;
  /** Explicit height in wall-space percent. Omitted = sized by its content. */
  height?: number;
  /** 0 = closest to the viewer, 1 = at the vanishing point. Drives scale + haze. */
  depth: number;
  format: SignFormat;
  /** Primary signs carry full copy; secondary ones are environmental. */
  tier: "primary" | "secondary";
}

export type CityLayout = Record<BillboardZone, ZonePlacement>;

export type SceneEventKind =
  | "taxi"
  | "bus"
  | "van"
  | "plane"
  | "helicopter"
  | "siren"
  | "steam"
  | "marquee";

export interface SceneEvent {
  id: number;
  kind: SceneEventKind;
  /** Milliseconds the event stays on screen. */
  duration: number;
  /** Randomised per firing so repeats don't look identical. */
  lane: number;
  direction: 1 | -1;
}
