import { PROJECTS } from "@/config/projects";
import { getGithubSnapshot, type GithubSnapshot } from "@/lib/github";
import { LAB_NEWS } from "@/data/lab-news";
import type { ProjectView } from "@/types/project";

/**
 * Joins the curated roster to whatever public GitHub metadata is available.
 *
 * A project only receives a `live` block if it is on the public allowlist, so
 * the object handed to the browser for a private project contains exactly what
 * `src/config/projects.ts` says and nothing more.
 */
export function mergeProjects(snapshot: GithubSnapshot): ProjectView[] {
  return PROJECTS.map((project) => {
    if (!project.publicRepository) {
      return { ...project, live: null };
    }

    const meta = snapshot.repos[project.id];
    if (!meta) {
      // Public repo, but the API and the snapshot both came up empty. Fall back
      // to the hand-written stats rather than showing a project with no signal.
      const stats = project.fallbackStats;
      return {
        ...project,
        live: stats
          ? {
              language: stats.language ?? null,
              topics: [],
              stars: stats.stars ?? 0,
              forks: 0,
              pushedAt: stats.updatedAt ?? null,
              latestRelease: null,
              fromApi: false,
            }
          : null,
      };
    }

    return {
      ...project,
      // The curated description wins over GitHub's — it is written for a
      // billboard, not for a repo listing. GitHub supplies the live signal.
      live: {
        language: meta.language,
        topics: meta.topics,
        stars: meta.stars,
        forks: meta.forks,
        pushedAt: meta.pushedAt,
        latestRelease: meta.latestRelease,
        fromApi: snapshot.live,
      },
    };
  });
}

export interface CityData {
  projects: ProjectView[];
  activity: { id: string; text: string; url?: string }[];
  githubLive: boolean;
  syncedAt: string | null;
}

/** Everything the scene needs from the server, in one pass. */
export async function getCityData(): Promise<CityData> {
  const snapshot = await getGithubSnapshot();
  const projects = mergeProjects(snapshot);

  // The activity ticker mixes public repo signal with hand-written lab updates,
  // so it still reads as a living lab when GitHub is quiet or unreachable.
  const activity = [
    ...snapshot.activity.map((item) => ({ id: item.id, text: item.text, url: item.url })),
    ...LAB_NEWS.slice(0, 6).map((item) => ({
      id: item.id,
      text: item.title,
      url: item.url,
    })),
  ].slice(0, 14);

  return {
    projects,
    activity,
    githubLive: snapshot.live,
    syncedAt: snapshot.syncedAt,
  };
}

// `relativeTime` lives in `src/lib/time.ts` — it is needed by client components,
// and re-exporting it from here would pull this server-only module (and the
// GitHub client with it) straight into the browser bundle.
