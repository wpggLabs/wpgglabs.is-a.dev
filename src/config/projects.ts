import type { ProjectConfig } from "@/types/project";

/**
 * The project roster. This file is the single source of truth for what the city
 * shows, and it is deliberately hand-curated rather than derived from GitHub.
 *
 * PUBLIC / PRIVATE RULE — read before adding anything:
 *
 *   `publicRepository: true` is an allowlist, not a hint. Only ids marked true
 *   ever get a repository URL rendered, and `src/lib/project-data.ts` will only
 *   merge live GitHub metadata into those. Everything else is a private repo
 *   shown as a product card: name, tagline, description and stack that the
 *   owner has chosen to publish, and nothing that GitHub knows.
 *
 *   `homepage` must be a destination that has been checked and returns 200.
 *   Several older GitHub Pages URLs died when their repos went private; a
 *   billboard that links to a 404 is worse than one that links nowhere.
 */
export const PROJECTS: ProjectConfig[] = [
  // ── Left wall · products ────────────────────────────────────────────────
  {
    id: "quickreceipt",
    name: "QuickReceipt",
    displayName: "QuickReceipt",
    publicRepository: false,
    category: "product",
    status: "shipping",
    tagline: "Receipts, offline, in seconds.",
    description:
      "An offline receipt maker for drivers and small businesses. Everything is generated and stored on the device — no account, no upload, no server that has to stay online for a receipt from last March to still open.",
    billboardZone: "left-1",
    featured: true,
    accent: "magenta",
    tech: "React Native · Expo · TypeScript",
    links: [
      { label: "Privacy policy", href: "/privacy/quickreceipt" },
      { label: "Terms", href: "/terms/quickreceipt" },
    ],
  },
  {
    id: "finishdose",
    name: "FinishDose",
    displayName: "FinishDose",
    publicRepository: false,
    category: "product",
    status: "shipping",
    tagline: "A course you actually finish.",
    description:
      "A local-first companion for a finite course of medication: schedule it, log each dose, opt in to reminders, watch the progress, export your own history. Not medical advice and not a drug-interaction service — a tracker that respects the fact the data is yours.",
    billboardZone: "left-2",
    featured: true,
    accent: "green",
    tech: "Expo · React Native · TypeScript",
    links: [
      { label: "Privacy policy", href: "/privacy/finishdose" },
      { label: "Terms", href: "/terms/finishdose" },
    ],
  },
  {
    id: "muraldesk",
    name: "muraldesk",
    displayName: "MuralDesk",
    publicRepository: false,
    category: "product",
    status: "active",
    tagline: "A mural layer for your desktop.",
    description:
      "A local-first visual surface that sits behind your windows — pin ideas, images and fragments to the desktop itself instead of burying them in another app you have to remember to open.",
    billboardZone: "left-3",
    featured: false,
    accent: "cyan",
    tech: "Electron · React · TypeScript",
  },
  {
    id: "driverwatch-nyc",
    name: "DriverWatch NYC",
    displayName: "DriverWatch NYC",
    publicRepository: false,
    category: "product",
    status: "active",
    tagline: "TLC deadlines, caught early.",
    description:
      "Status and deadline monitoring for NYC TLC drivers, built on public data: licence and vehicle status changes, ticket alerts, and the renewal dates that quietly cost people their week when missed.",
    billboardZone: "left-4",
    featured: false,
    accent: "amber",
    tech: "Mobile · TLC open data",
    links: [{ label: "Terms", href: "/terms/driverwatch-nyc" }],
  },
  {
    id: "blockmaxxing",
    name: "blockmaxxing",
    displayName: "BlockMaxxing",
    publicRepository: false,
    category: "product",
    status: "active",
    tagline: "Kills in-stream ad injection.",
    description:
      "A browser extension that blocks ads injected into the stream itself rather than served alongside it. Runs entirely in the browser — no proxy, no account, no traffic routed through anyone else.",
    billboardZone: "left-5",
    featured: false,
    accent: "red",
    tech: "Browser extension · TypeScript",
  },

  // ── Right wall · platforms, systems, automation ─────────────────────────
  {
    id: "commonpact",
    name: "CommonPact",
    displayName: "CommonPact",
    repository: "https://github.com/wpggLabs/CommonPact",
    publicRepository: true,
    homepage: "https://wpgglabs.github.io/CommonPact/",
    category: "platform",
    status: "documented",
    tagline: "Coordination with no owner.",
    description:
      "An open, profile-based coordination protocol: direct discovery, private negotiation, agreements and portable evidence — with no mandatory intermediary sitting in the middle taking a cut and setting the rules.",
    billboardZone: "right-1",
    featured: true,
    accent: "cyan",
    tech: "Protocol · Python",
    fallbackStats: { language: "Python", stars: 0, updatedAt: "2026-07-12T09:23:32Z" },
  },
  {
    id: "pactride",
    name: "PactRide",
    displayName: "PactRide",
    repository: "https://github.com/wpggLabs/PactRide",
    publicRepository: true,
    homepage: "https://wpgglabs.github.io/PactRide/",
    category: "platform",
    status: "documented",
    tagline: "Rides, rider to driver.",
    description:
      "An open ride-coordination protocol and the first CommonPact source profile: direct rider-driver discovery, private negotiation, pickup proof and portable evidence, specified so anyone can implement it.",
    billboardZone: "right-2",
    featured: false,
    accent: "magenta",
    tech: "Protocol · Python",
    fallbackStats: { language: "Python", stars: 1, updatedAt: "2026-07-12T09:23:33Z" },
  },
  {
    id: "company-os",
    name: "Company OS",
    displayName: "Company OS",
    publicRepository: false,
    category: "infrastructure",
    status: "active",
    tagline: "The first app you open all day.",
    description:
      "A local-first work operating system for people who ship alone: import resources, resume projects, drive development tools and review sensitive actions from a single durable control plane that runs on your own machine.",
    billboardZone: "right-3",
    featured: true,
    accent: "green",
    tech: "Tauri · React · TypeScript",
  },
  {
    id: "gitsule",
    name: "gitsule",
    displayName: "Gitsule",
    publicRepository: false,
    category: "product",
    status: "active",
    tagline: "Your stars, as a library.",
    description:
      "A local capsule for GitHub discoveries. Import your starred repositories, sort them into collections, note why you saved each one and what you meant to do with it, then actually find them again months later.",
    billboardZone: "right-5",
    featured: false,
    accent: "amber",
    tech: "Tauri · React · SQLite",
  },
  {
    id: "clippipeline",
    name: "ClipPipeline",
    displayName: "ClipPipeline",
    publicRepository: false,
    category: "automation",
    status: "active",
    tagline: "Shorts made and posted for me.",
    description:
      "An automated vertical-video pipeline: it finds public-domain footage, writes an original script, narrates it, renders 1080×1920 and uploads on a daily schedule. Built so more than one channel can run off the same machine.",
    billboardZone: "right-4",
    featured: false,
    accent: "red",
    tech: "Python · FFmpeg · TTS",
  },
  {
    id: "pdf2vid",
    name: "pdf2vid",
    displayName: "PDF2Vid",
    publicRepository: false,
    category: "product",
    status: "active",
    tagline: "PDFs, read aloud on screen.",
    description:
      "A desktop studio that turns a text-based PDF into a narrated read-along video — the page on screen, the words spoken, the highlight following along. Renders locally; nothing is uploaded to be processed.",
    billboardZone: "right-6",
    featured: false,
    accent: "cyan",
    tech: "Tauri · Rust · React",
  },

  // ── Small side signs · experiments ──────────────────────────────────────
  {
    id: "live-ratings",
    name: "live-ratings",
    displayName: "Live Ratings",
    publicRepository: false,
    homepage: "https://live-ratings.wpgglabs.workers.dev",
    category: "experiment",
    status: "shipping",
    tagline: "Chat votes, scored on stream.",
    description:
      "A Twitch chat rating overlay. Viewers type +1, 0 or -1 and the room's mood becomes a clean, OBS-ready score on the broadcast. Runs on the edge, so there is nothing for a streamer to install.",
    billboardZone: "sign-1",
    featured: false,
    accent: "green",
    tech: "Cloudflare Workers · TypeScript",
  },
  {
    id: "meteor-shield",
    name: "meteor-shield",
    displayName: "Meteor Shield",
    publicRepository: false,
    category: "experiment",
    status: "prototype",
    tagline: "An arcade shooter in a shell.",
    description:
      "A Phaser game running inside a native mobile shell — mostly an experiment in how far a web game engine can be pushed through a WebView before it stops feeling native.",
    billboardZone: "sign-2",
    featured: false,
    accent: "amber",
    tech: "Expo · Phaser 3 · TypeScript",
  },
  {
    id: "crewping",
    name: "CrewPing",
    displayName: "CrewPing",
    publicRepository: false,
    category: "product",
    status: "prototype",
    tagline: "Dispatch, not a group chat.",
    description:
      "Mobile-first dispatch for small ride crews trying to move work out of a WhatsApp group where jobs get lost between memes and nobody can tell what was already taken.",
    billboardZone: "sign-3",
    featured: false,
    accent: "magenta",
    tech: "Expo · Expo Router · TypeScript",
  },
  {
    id: "nothi",
    name: "nothi",
    displayName: "Nothi",
    publicRepository: false,
    category: "experiment",
    status: "prototype",
    tagline: "Notes I forget to take.",
    description:
      "A small notes experiment — the perpetual side quest of every developer who has decided that this time the note-taking app will be the one that sticks.",
    billboardZone: "sign-4",
    featured: false,
    accent: "cyan",
    tech: "Vite · React · TypeScript",
  },
];

/** Ids allowed to receive live GitHub data, derived from the flag above. */
export const PUBLIC_REPO_IDS = PROJECTS.filter((p) => p.publicRepository).map(
  (p) => p.id,
);

/** Repo names (as GitHub spells them) for the allowlisted public projects. */
export const PUBLIC_REPO_NAMES = PROJECTS.filter(
  (p) => p.publicRepository && p.repository,
).map((p) => p.repository!.split("/").pop()!);

export const FEATURED_PROJECTS = PROJECTS.filter((p) => p.featured);

export function getProject(id: string) {
  return PROJECTS.find((p) => p.id === id);
}
