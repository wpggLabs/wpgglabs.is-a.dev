// GitHub data for the homepage, fetched with hourly ISR. Same idea as the
// profile repo's scripts/build.py. Degrades gracefully: no token → public
// data only; API down → a committed fallback so the page never renders empty.

const USER = "wpggLabs";
const API = "https://api.github.com";

// Optional. A token lifts the 60 req/hr anon limit and (if it's a user PAT)
// folds private repos into the counts — never by name. Public build works without it.
const TOKEN = process.env.GH_PAT || process.env.GITHUB_TOKEN || process.env.GH_TOKEN;

// ISR window: the fetch result is cached and revalidated hourly at the edge.
const REVALIDATE = 3600; // 1 hour

export type Build = {
  name: string;
  description: string;
  language: string | null;
  homepage: string | null;
  url: string;
  pushedAt: string;
  icon: string;
};

export type LangSlice = { name: string; pct: number; bytes: number };

export type Snapshot = {
  builds: Build[];
  langs: LangSlice[];
  stats: { publicRepos: number; privateRepos: number; stars: number; langCount: number };
  live: boolean; // true = came from the API, false = fallback snapshot
};

// Markup languages don't belong in a "languages I write" bar.
const MARKUP = new Set(["HTML", "CSS", "SCSS", "Vue", "Svelte", "MDX"]);

// Per-repo emoji, mirroring the profile README. Unknown repos get a neutral mark.
const ICON: Record<string, string> = {
  blockmaxxing: "🛡️",
  "live-ratings": "⚡",
  pdf2vid: "🎬",
  muraldesk: "🖼️",
  nothi: "🗒️",
  gitsule: "📚",
  "wpgglabs.is-a.dev": "🌐",
};

type Repo = {
  name: string;
  description: string | null;
  language: string | null;
  homepage: string | null;
  html_url: string;
  pushed_at: string;
  fork: boolean;
  private: boolean;
  archived: boolean;
  stargazers_count: number;
};

async function gh<T>(path: string): Promise<T> {
  const res = await fetch(`${API}${path}`, {
    headers: {
      Accept: "application/vnd.github+json",
      "User-Agent": "wpgglabs-site",
      ...(TOKEN ? { Authorization: `Bearer ${TOKEN}` } : {}),
    },
    next: { revalidate: REVALIDATE },
  });
  if (!res.ok) throw new Error(`GitHub ${path} → ${res.status}`);
  return res.json() as Promise<T>;
}

// Trim a GitHub description down to its first clause, the way the profile does.
function firstClause(name: string, desc: string | null): string {
  let d = (desc ?? "").trim();
  if (d.toLowerCase().startsWith(name.toLowerCase())) {
    d = d.slice(name.length).replace(/^[\s—–\-:·]+/, "").trim();
  }
  for (const sep of [" — ", " – ", ". "]) {
    const i = d.indexOf(sep);
    if (i !== -1) {
      d = d.slice(0, i).trim();
      break;
    }
  }
  return d;
}

// GitHub's homepage field often omits the scheme ("example.com/x"). Without it
// an <a href> resolves relative to the site and points at the wrong address.
function normalizeUrl(raw: string | null | undefined): string | null {
  const v = raw?.trim();
  if (!v) return null;
  if (/^https?:\/\//i.test(v)) return v;
  return `https://${v.replace(/^\/+/, "")}`;
}

export async function getSnapshot(): Promise<Snapshot> {
  try {
    // With a token, use the authenticated endpoint so private repos are
    // included in the counts. The public /users/:u/repos endpoint never
    // returns private repos, even when authenticated.
    const repos = TOKEN
      ? await gh<Repo[]>(`/user/repos?per_page=100&affiliation=owner&sort=pushed`)
      : await gh<Repo[]>(`/users/${USER}/repos?per_page=100&sort=pushed`);

    const owned = repos.filter((r) => r.name !== USER && !r.fork);
    const public_ = owned.filter((r) => !r.private && !r.archived);

    // Language bytes, aggregated across repos (parallel, failure-tolerant).
    const langBytes = new Map<string, number>();
    const results = await Promise.allSettled(
      public_.map((r) => gh<Record<string, number>>(`/repos/${USER}/${r.name}/languages`)),
    );
    for (const r of results) {
      if (r.status !== "fulfilled") continue;
      for (const [lang, bytes] of Object.entries(r.value)) {
        if (MARKUP.has(lang)) continue;
        langBytes.set(lang, (langBytes.get(lang) ?? 0) + bytes);
      }
    }

    const sorted = [...langBytes.entries()].sort((a, b) => b[1] - a[1]);
    const top = sorted.slice(0, 5);
    const otherBytes = sorted.slice(5).reduce((s, [, b]) => s + b, 0);
    if (otherBytes) top.push(["Other", otherBytes]);
    const total = top.reduce((s, [, b]) => s + b, 0) || 1;
    const langs: LangSlice[] = top.map(([name, bytes]) => ({
      name,
      bytes,
      pct: (100 * bytes) / total,
    }));

    // Don't let the site list itself as a "build" (it's meta, and its homepage
    // is the raw Vercel alias). Keep it in the language/stat aggregates though.
    const builds: Build[] = public_
      .filter((r) => r.name.toLowerCase() !== "wpgglabs.is-a.dev")
      .slice(0, 6)
      .map((r) => ({
      name: r.name,
      description: firstClause(r.name, r.description) || "—",
      language: r.language,
      homepage: normalizeUrl(r.homepage),
      url: r.html_url,
      pushedAt: r.pushed_at,
      icon: ICON[r.name] ?? "▪️",
    }));

    return {
      builds,
      langs,
      stats: {
        publicRepos: public_.length,
        privateRepos: owned.filter((r) => r.private).length,
        stars: owned.reduce((s, r) => s + r.stargazers_count, 0),
        langCount: langBytes.size,
      },
      live: true,
    };
  } catch {
    return FALLBACK;
  }
}

// Last-known-good, so a rate-limited or offline build still ships something real.
const FALLBACK: Snapshot = {
  builds: [
    { name: "blockmaxxing", description: "a local-first browser extension that blocks stream-level ad injection", language: "TypeScript", homepage: "https://wpgglabs.github.io/blockmaxxing/", url: "https://github.com/wpggLabs/blockmaxxing", pushedAt: "", icon: "🛡️" },
    { name: "live-ratings", description: "Real-time Twitch chat rating overlay for streamers", language: "JavaScript", homepage: "https://live-ratings.wpgglabs.workers.dev", url: "https://github.com/wpggLabs/live-ratings", pushedAt: "", icon: "⚡" },
    { name: "pdf2vid", description: "Local-first desktop studio that turns PDFs into narrated read-along videos", language: "Rust", homepage: "https://wpgglabs.github.io/pdf2vid/", url: "https://github.com/wpggLabs/pdf2vid", pushedAt: "", icon: "🎬" },
    { name: "muraldesk", description: "A local-first desktop mural layer", language: "JavaScript", homepage: "https://wpgglabs.github.io/muraldesk/", url: "https://github.com/wpggLabs/muraldesk", pushedAt: "", icon: "🖼️" },
    { name: "nothi", description: "notes, the way I keep forgetting to take them", language: "TypeScript", homepage: null, url: "https://github.com/wpggLabs/nothi", pushedAt: "", icon: "🗒️" },
    { name: "gitsule", description: "A personal library for GitHub discoveries", language: "TypeScript", homepage: null, url: "https://github.com/wpggLabs/gitsule", pushedAt: "", icon: "📚" },
  ],
  langs: [
    { name: "TypeScript", pct: 52, bytes: 0 },
    { name: "JavaScript", pct: 24, bytes: 0 },
    { name: "Rust", pct: 12, bytes: 0 },
    { name: "Python", pct: 8, bytes: 0 },
    { name: "Other", pct: 4, bytes: 0 },
  ],
  stats: { publicRepos: 8, privateRepos: 9, stars: 1, langCount: 10 },
  live: false,
};
