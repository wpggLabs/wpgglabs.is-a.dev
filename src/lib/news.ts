import {
  FEED_REVALIDATE_SECONDS,
  FEED_MAX_BYTES,
  FEED_SOURCES,
  FEED_TIMEOUT_MS,
  MAX_ITEMS_PER_CATEGORY,
  type FeedSource,
} from "@/config/news-sources";
import fallbackData from "@/data/news-fallback.json";
import { LAB_NEWS } from "@/data/lab-news";
import { readTextWithLimit } from "@/lib/limited-response";
import { parseDate, parseFeed } from "@/lib/rss";
import { sanitizeExternalUrl } from "@/lib/sanitize-url";
import type { NewsBundle, NewsCategory, NewsItem } from "@/types/news";

// Feeds are fetched on the server only. Nothing here should ever be pulled into
// a client bundle — the browser makes no third-party requests for news.
if (typeof window !== "undefined") {
  throw new Error("news.ts is server-only and must not be imported by a client component");
}

const FALLBACK_ITEMS = fallbackData as NewsItem[];

/** Collapse a headline to a comparison key so near-duplicates fold together. */
function dedupeKey(title: string): string {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9 ]+/g, "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 70);
}

async function fetchFeed(source: FeedSource): Promise<NewsItem[]> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), FEED_TIMEOUT_MS);

  try {
    const res = await fetch(source.url, {
      signal: controller.signal,
      headers: {
        Accept: "application/rss+xml, application/atom+xml, application/xml, text/xml",
        "User-Agent": "wpgglabs-city/1.0 (+https://wpggLabs.is-a.dev)",
      },
      next: { revalidate: FEED_REVALIDATE_SECONDS },
    });

    if (!res.ok) throw new Error(`${source.name} → ${res.status}`);

    const xml = await readTextWithLimit(res, FEED_MAX_BYTES);
    const parsed = parseFeed(xml, source.take * 3);

    const items: NewsItem[] = [];
    for (const raw of parsed) {
      if (items.length >= source.take) break;

      const url = sanitizeExternalUrl(raw.link);
      if (!url) continue;

      const title = raw.title.slice(0, 180).trim();
      if (title.length < 8) continue;

      items.push({
        id: `${source.category}-${dedupeKey(title)}`,
        title,
        source: source.name,
        url,
        publishedAt: parseDate(raw.published),
        category: source.category,
        external: true,
      });
    }
    return items;
  } finally {
    clearTimeout(timer);
  }
}

function sortNewestFirst(a: NewsItem, b: NewsItem): number {
  // Items without a trustworthy date sink below the ones that have one.
  if (!a.publishedAt && !b.publishedAt) return 0;
  if (!a.publishedAt) return 1;
  if (!b.publishedAt) return -1;
  return Date.parse(b.publishedAt) - Date.parse(a.publishedAt);
}

function merge(items: NewsItem[]): NewsItem[] {
  const seen = new Set<string>();
  const byCategory: Record<NewsCategory, NewsItem[]> = { lab: [], technology: [], nyc: [] };

  for (const item of [...items].sort(sortNewestFirst)) {
    const key = `${item.category}:${dedupeKey(item.title)}`;
    if (seen.has(key)) continue;
    if (byCategory[item.category].length >= MAX_ITEMS_PER_CATEGORY) continue;
    seen.add(key);
    byCategory[item.category].push(item);
  }

  return [...byCategory.lab, ...byCategory.technology, ...byCategory.nyc];
}

/**
 * Lab news + external headlines. Every feed fails independently: one bad
 * source hides itself and the rest of the newsstand carries on. If all of them
 * fail we fall back to a committed snapshot, and the lab tab — which is local
 * data — is never empty either way.
 */
export async function getNews(): Promise<NewsBundle> {
  const results = await Promise.allSettled(FEED_SOURCES.map(fetchFeed));

  const external: NewsItem[] = [];
  const degraded: string[] = [];

  results.forEach((result, index) => {
    const source = FEED_SOURCES[index];
    if (result.status === "fulfilled" && result.value.length > 0) {
      external.push(...result.value);
    } else {
      degraded.push(source.name);
      if (result.status === "rejected") {
        console.warn(`[news] ${source.name} unavailable:`, result.reason?.message ?? result.reason);
      }
    }
  });

  const live = external.length > 0;
  const headlines = live ? external : FALLBACK_ITEMS;

  return {
    items: merge([...LAB_NEWS, ...headlines]),
    degraded,
    live,
    fetchedAt: new Date().toISOString(),
  };
}

export function byCategory(bundle: NewsBundle, category: NewsCategory): NewsItem[] {
  return bundle.items.filter((item) => item.category === category);
}
