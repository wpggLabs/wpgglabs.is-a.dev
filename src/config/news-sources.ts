import type { NewsCategory } from "@/types/news";

export interface FeedSource {
  /** Shown as the attribution line under a headline. */
  name: string;
  url: string;
  category: Exclude<NewsCategory, "lab">;
  /** Most headlines to take from this feed per refresh. */
  take: number;
}

/**
 * External headline feeds. Everything here is a public RSS/Atom endpoint that
 * needs no API key. Add or remove a source by editing this list — nothing else
 * in the news pipeline knows the names of individual publications.
 *
 * Only headline, source, timestamp and link are ever used. Article bodies are
 * not fetched, stored or displayed.
 */
export const FEED_SOURCES: FeedSource[] = [
  {
    name: "Ars Technica",
    url: "https://feeds.arstechnica.com/arstechnica/index",
    category: "technology",
    take: 6,
  },
  {
    name: "Hacker News",
    url: "https://hnrss.org/frontpage",
    category: "technology",
    take: 6,
  },
  {
    name: "The Verge",
    url: "https://www.theverge.com/rss/index.xml",
    category: "technology",
    take: 5,
  },
  {
    name: "Gothamist",
    url: "https://gothamist.com/feed",
    category: "nyc",
    take: 7,
  },
  {
    name: "amNewYork",
    url: "https://www.amny.com/feed/",
    category: "nyc",
    take: 5,
  },
];

/** Per-feed network timeout. A slow feed must never hold up the page. */
export const FEED_TIMEOUT_MS = 6000;

/** Maximum decoded response body accepted from any one feed. */
export const FEED_MAX_BYTES = 512 * 1024;

/** Cache window for external feeds. */
export const FEED_REVALIDATE_SECONDS = 900; // 15 minutes

/** Upper bound on headlines kept per category after merge + dedupe. */
export const MAX_ITEMS_PER_CATEGORY = 14;

/** Upper bound on items scrolling in the bottom ticker. */
export const MAX_TICKER_ITEMS = 10;
