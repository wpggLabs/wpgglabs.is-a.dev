export type NewsCategory = "lab" | "technology" | "nyc";

export interface NewsItem {
  id: string;
  title: string;
  source: string;
  url?: string;
  publishedAt?: string;
  category: NewsCategory;
  external: boolean;
}

export interface NewsBundle {
  items: NewsItem[];
  /** Feed hosts that failed this cycle. Surfaced in the drawer, quietly. */
  degraded: string[];
  /** false when every external feed failed and we fell back to committed data. */
  live: boolean;
  fetchedAt: string;
}
