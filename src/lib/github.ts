import { PROJECTS } from "@/config/projects";
import githubFallback from "@/data/github-fallback.json";
import { normalizeProjectUrl } from "@/lib/sanitize-url";

/**
 * Public GitHub metadata for the allowlisted repositories.
 *
 * The important design decision: this module fetches repositories *by name*,
 * from the allowlist in `src/config/projects.ts`, rather than listing the
 * account and filtering afterwards. A token (`GH_PAT`) raises the rate limit
 * but changes nothing about what is requested, so private repository data never
 * enters this process — there is no filtering step to get wrong, and no way for
 * a private name, description or commit message to reach a response payload.
 *
 * Server-only. Cached with hourly ISR.
 */

const OWNER = "wpggLabs";
const API = "https://api.github.com";
const REVALIDATE = 3600; // 1 hour
const REQUEST_TIMEOUT_MS = 6000;

const TOKEN = process.env.GH_PAT || process.env.GITHUB_TOKEN || process.env.GH_TOKEN;

if (typeof window !== "undefined") {
  throw new Error("github.ts is server-only and must not be imported by a client component");
}

export interface RepoMeta {
  name: string;
  description: string | null;
  language: string | null;
  topics: string[];
  stars: number;
  forks: number;
  pushedAt: string | null;
  homepage: string | null;
  url: string;
  archived: boolean;
  latestRelease: string | null;
}

export interface ActivityItem {
  id: string;
  text: string;
  url?: string;
  at: string | null;
}

export interface GithubSnapshot {
  repos: Record<string, RepoMeta>;
  activity: ActivityItem[];
  /** true = came from the API this cycle, false = committed snapshot. */
  live: boolean;
  syncedAt: string | null;
}

const FALLBACK = githubFallback as GithubSnapshot;

/** Repo names to request, taken straight from the public allowlist. */
const ALLOWED = PROJECTS.filter((p) => p.publicRepository && p.repository).map((p) => ({
  id: p.id,
  repo: p.repository!.split("/").pop()!,
}));

async function gh<T>(path: string): Promise<T> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);
  try {
    const res = await fetch(`${API}${path}`, {
      signal: controller.signal,
      headers: {
        Accept: "application/vnd.github+json",
        "X-GitHub-Api-Version": "2022-11-28",
        "User-Agent": "wpgglabs-city",
        ...(TOKEN ? { Authorization: `Bearer ${TOKEN}` } : {}),
      },
      next: { revalidate: REVALIDATE },
    });
    if (!res.ok) throw new Error(`GitHub ${path} → ${res.status}`);
    return (await res.json()) as T;
  } finally {
    clearTimeout(timer);
  }
}

type ApiRepo = {
  name: string;
  description: string | null;
  language: string | null;
  topics?: string[];
  stargazers_count: number;
  forks_count: number;
  pushed_at: string;
  homepage: string | null;
  html_url: string;
  archived: boolean;
  private: boolean;
};

type ApiRelease = { tag_name?: string; name?: string; draft?: boolean; prerelease?: boolean };
type ApiCommit = {
  sha: string;
  html_url: string;
  commit: { message: string; author?: { date?: string } };
};

/** Dependency bots and merge chores are noise, not headlines. */
const NOISE =
  /^(chore\(deps\)|build\(deps\)|bump |merge (pull request|branch)|update dependencies|dependabot|revert )/i;

function cleanCommitMessage(message: string): string | null {
  const first = message.split("\n")[0].trim();
  if (!first || NOISE.test(first)) return null;
  // Drop a conventional-commit prefix so the ticker reads like prose.
  const stripped = first.replace(/^[a-z]+(\([^)]*\))?!?:\s*/i, "").trim();
  const text = stripped || first;
  if (text.length < 6) return null;
  return text.length > 88 ? `${text.slice(0, 87)}…` : text;
}

async function loadRepo(repo: string): Promise<RepoMeta | null> {
  try {
    const data = await gh<ApiRepo>(`/repos/${OWNER}/${repo}`);

    // Belt and braces: if a repo on the allowlist has since been flipped to
    // private, drop it rather than publishing anything about it.
    if (data.private) {
      console.warn(`[github] ${repo} is private — omitted from the public payload`);
      return null;
    }

    let latestRelease: string | null = null;
    try {
      const release = await gh<ApiRelease>(`/repos/${OWNER}/${repo}/releases/latest`);
      if (release && !release.draft) latestRelease = release.tag_name ?? release.name ?? null;
    } catch {
      // No releases published — entirely normal.
    }

    return {
      name: data.name,
      description: data.description,
      language: data.language,
      topics: (data.topics ?? []).slice(0, 8),
      stars: data.stargazers_count,
      forks: data.forks_count,
      pushedAt: data.pushed_at,
      homepage: normalizeProjectUrl(data.homepage),
      url: data.html_url,
      archived: data.archived,
      latestRelease,
    };
  } catch (error) {
    console.warn(`[github] ${repo} unavailable:`, (error as Error).message);
    return null;
  }
}

async function loadCommits(repo: string): Promise<ActivityItem[]> {
  try {
    const commits = await gh<ApiCommit[]>(`/repos/${OWNER}/${repo}/commits?per_page=5`);
    const items: ActivityItem[] = [];
    for (const commit of commits) {
      const text = cleanCommitMessage(commit.commit.message);
      if (!text) continue;
      items.push({
        id: `commit-${commit.sha.slice(0, 10)}`,
        text: `${repo} · ${text}`,
        url: commit.html_url,
        at: commit.commit.author?.date ?? null,
      });
      if (items.length >= 2) break;
    }
    return items;
  } catch {
    return [];
  }
}

function buildActivity(repos: RepoMeta[], commits: ActivityItem[]): ActivityItem[] {
  const items: ActivityItem[] = [];

  for (const repo of repos) {
    if (repo.latestRelease) {
      items.push({
        id: `release-${repo.name}-${repo.latestRelease}`,
        text: `${repo.name} ${repo.latestRelease} released`,
        url: `${repo.url}/releases/latest`,
        at: repo.pushedAt,
      });
    }
    items.push({
      id: `push-${repo.name}`,
      text: `${repo.name} updated`,
      url: repo.url,
      at: repo.pushedAt,
    });
  }

  items.push(...commits);

  const seen = new Set<string>();
  return items
    .sort((a, b) => (b.at ? Date.parse(b.at) : 0) - (a.at ? Date.parse(a.at) : 0))
    .filter((item) => {
      const key = item.text.toLowerCase();
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    })
    .slice(0, 12);
}

export async function getGithubSnapshot(): Promise<GithubSnapshot> {
  if (ALLOWED.length === 0) {
    return { repos: {}, activity: [], live: false, syncedAt: null };
  }

  const [repoResults, commitResults] = await Promise.all([
    Promise.all(ALLOWED.map(({ repo }) => loadRepo(repo))),
    Promise.all(ALLOWED.map(({ repo }) => loadCommits(repo))),
  ]);

  const loaded = repoResults.filter((r): r is RepoMeta => r !== null);

  // Nothing came back — serve the last-known-good snapshot rather than a page
  // with holes in it.
  if (loaded.length === 0) return FALLBACK;

  const repos: Record<string, RepoMeta> = {};
  for (const { id, repo } of ALLOWED) {
    const match = loaded.find((r) => r.name.toLowerCase() === repo.toLowerCase());
    if (match) repos[id] = match;
  }

  return {
    repos,
    activity: buildActivity(loaded, commitResults.flat()),
    live: true,
    syncedAt: new Date().toISOString(),
  };
}
