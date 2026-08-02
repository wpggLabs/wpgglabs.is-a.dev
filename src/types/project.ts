// The shape of a project as the city knows it. Everything here is safe to send
// to the browser — see `src/config/projects.ts` for the public/private rules.

export type ProjectCategory =
  | "product"
  | "platform"
  | "automation"
  | "experiment"
  | "infrastructure";

export type ProjectStatus =
  | "shipping"
  | "active"
  | "prototype"
  | "documented"
  | "paused";

export type Accent = "magenta" | "cyan" | "amber" | "red" | "green";

/**
 * Where a project sits in the scene. `hero` is the centre billboard, `left-*`
 * the product wall, `right-*` the platform wall, `sign-*` the small side signs.
 * Zones are mapped to coordinates in `src/config/city.ts`.
 */
export type BillboardZone =
  | "hero"
  | "left-1"
  | "left-2"
  | "left-3"
  | "left-4"
  | "left-5"
  | "right-1"
  | "right-2"
  | "right-3"
  | "right-4"
  | "right-5"
  | "right-6"
  | "sign-1"
  | "sign-2"
  | "sign-3"
  | "sign-4"
  | "directory"; // present in the directory only, not on a wall

export interface ProjectLink {
  label: string;
  href: string;
}

export interface ProjectConfig {
  id: string;
  name: string;
  displayName: string;
  /** Only set when the repository is genuinely public. */
  repository?: string;
  /** Hard allowlist: live GitHub data is merged in for these only. */
  publicRepository: boolean;
  /** A live, verified destination. Never a URL that 404s. */
  homepage?: string;
  category: ProjectCategory;
  status: ProjectStatus;
  tagline: string;
  description: string;
  billboardZone: BillboardZone;
  featured: boolean;
  accent: Accent;
  /** Hand-written stack line, used when there is no public repo to read from. */
  tech: string;
  screenshot?: string;
  /** Extra destinations — privacy policies, terms, docs. */
  links?: ProjectLink[];
  fallbackStats?: {
    language?: string;
    updatedAt?: string;
    stars?: number;
  };
}

/** A project after any public GitHub metadata has been folded in. */
export interface ProjectView extends ProjectConfig {
  live: {
    language: string | null;
    topics: string[];
    stars: number;
    forks: number;
    pushedAt: string | null;
    latestRelease: string | null;
    /** true when this came from the API rather than the committed snapshot. */
    fromApi: boolean;
  } | null;
}
