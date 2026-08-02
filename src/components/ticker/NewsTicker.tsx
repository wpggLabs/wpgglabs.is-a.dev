"use client";

import { useEffect, useMemo, useState, type KeyboardEvent as ReactKeyboardEvent } from "react";
import { MAX_TICKER_ITEMS } from "@/config/news-sources";
import { AppLink } from "@/context/DeploymentContext";
import { useScene } from "@/context/ScenePreferencesContext";
import { relativeTime } from "@/lib/time";
import type { NewsCategory, NewsItem } from "@/types/news";

const TABS: { id: NewsCategory | "activity"; label: string }[] = [
  { id: "lab", label: "Lab" },
  { id: "technology", label: "Tech" },
  { id: "nyc", label: "NYC" },
  { id: "activity", label: "GitHub" },
];

/**
 * The kerb-level headline crawl. Headline, source and time only — never an
 * article body — and every external link is marked as leaving the site.
 */
export function NewsTicker({
  news,
  activity,
  renderedAt,
  onOpenNews,
}: {
  news: NewsItem[];
  activity: { id: string; text: string; url?: string }[];
  renderedAt: string;
  onOpenNews: () => void;
}) {
  const { motion } = useScene();
  const [tab, setTab] = useState<NewsCategory | "activity">("lab");
  const [index, setIndex] = useState(0);
  const still = motion === "still";

  const items = useMemo(() => {
    if (tab === "activity") {
      return activity.slice(0, MAX_TICKER_ITEMS).map((entry) => ({
        id: entry.id,
        title: entry.text,
        source: "GitHub",
        url: entry.url,
        publishedAt: undefined,
        external: Boolean(entry.url),
      }));
    }
    return news
      .filter((item) => item.category === tab)
      .slice(0, MAX_TICKER_ITEMS)
      .map((item) => ({ ...item }));
  }, [tab, news, activity]);

  const selectTab = (next: NewsCategory | "activity") => {
    setTab(next);
    setIndex(0);
  };

  const onTabKeyDown = (
    event: ReactKeyboardEvent<HTMLButtonElement>,
    current: NewsCategory | "activity",
  ) => {
    const currentIndex = TABS.findIndex((entry) => entry.id === current);
    let nextIndex: number | null = null;

    if (event.key === "ArrowRight") nextIndex = (currentIndex + 1) % TABS.length;
    if (event.key === "ArrowLeft") nextIndex = (currentIndex - 1 + TABS.length) % TABS.length;
    if (event.key === "Home") nextIndex = 0;
    if (event.key === "End") nextIndex = TABS.length - 1;
    if (nextIndex === null) return;

    event.preventDefault();
    const next = TABS[nextIndex].id;
    selectTab(next);
    document.getElementById(`ticker-tab-${next}`)?.focus();
  };

  useEffect(() => {
    if (!still || items.length < 2) return;
    const timer = window.setInterval(() => setIndex((i) => (i + 1) % items.length), 6500);
    return () => window.clearInterval(timer);
  }, [still, items.length]);

  const duration = Math.max(46, items.length * 9);

  const renderItem = (item: (typeof items)[number], key: string) => {
    const when = relativeTime(item.publishedAt, renderedAt);
    const body = (
      <>
        <span className="text-[color:var(--ink)]">{item.title}</span>
        <span className="text-[color:var(--ink-faint)]"> — {item.source}</span>
        {when && <span className="text-[color:var(--ink-faint)]"> · {when}</span>}
        {item.external && item.url && (
          <span className="text-[color:var(--neon-cyan)]" aria-hidden="true">
            {" "}
            ↗
          </span>
        )}
      </>
    );

    if (item.url) {
      const external = /^https?:/i.test(item.url);
      if (!external) {
        return (
          <AppLink key={key} href={item.url} className="px-[1.1cqw] hover:underline">
            {body}
          </AppLink>
        );
      }

      return (
        <a
          key={key}
          href={item.url}
          {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
          className="px-[1.1cqw] hover:underline"
        >
          {body}
          {external && <span className="sr-only"> (opens in a new tab)</span>}
        </a>
      );
    }
    return (
      <span key={key} className="px-[1.1cqw]">
        {body}
      </span>
    );
  };

  return (
    <div
      className="absolute inset-x-0 bottom-0 flex items-center border-t border-[color:var(--rule)] bg-[rgba(3,4,10,0.9)] backdrop-blur-[2px]"
      style={{ height: "5.2%", zIndex: "var(--z-ticker)" }}
    >
      <p
        className="accent-red neon-tube shrink-0 px-[0.9cqw] font-[family-name:var(--font-display)] tracking-[0.18em] whitespace-nowrap"
        style={{ fontSize: "clamp(8px,0.7cqw,16px)" }}
      >
        ▶▶ CITY DESK
      </p>

      {/* category selection */}
      <div
        className="flex shrink-0 items-center gap-[0.3cqw] border-x border-[color:var(--rule)] px-[0.7cqw]"
        role="tablist"
        aria-label="Headline category"
      >
        {TABS.map((entry) => {
          const selected = entry.id === tab;
          return (
            <button
              key={entry.id}
              id={`ticker-tab-${entry.id}`}
              type="button"
              role="tab"
              aria-selected={selected}
              aria-controls="ticker-headlines-panel"
              tabIndex={selected ? 0 : -1}
              onClick={() => selectTab(entry.id)}
              onKeyDown={(event) => onTabKeyDown(event, entry.id)}
              className="rounded-[3px] px-[0.55cqw] py-[0.2cqw] font-[family-name:var(--font-mono)] uppercase tracking-[0.14em] transition-colors"
              style={{
                fontSize: "clamp(7px,0.56cqw,13px)",
                color: selected ? "var(--night-0)" : "var(--ink-dim)",
                background: selected ? "var(--neon-cyan)" : "transparent",
                border: `1px solid ${selected ? "var(--neon-cyan)" : "var(--rule)"}`,
              }}
            >
              {entry.label}
            </button>
          );
        })}
      </div>

      <div
        id="ticker-headlines-panel"
        role="tabpanel"
        aria-labelledby={`ticker-tab-${tab}`}
        className="min-w-0 flex-1 overflow-hidden"
      >
        {items.length === 0 ? (
          <p
            className="px-[1.1cqw] font-[family-name:var(--font-mono)] text-[color:var(--ink-faint)]"
            style={{ fontSize: "clamp(8px,0.6cqw,14px)" }}
          >
            No headlines in this section right now.
          </p>
        ) : still ? (
          <p
            className="truncate px-[1.1cqw] font-[family-name:var(--font-mono)]"
            style={{ fontSize: "clamp(8px,0.6cqw,14px)" }}
            aria-live="polite"
          >
            {renderItem(items[index], `still-${items[index]?.id}`)}
          </p>
        ) : (
          <div
            className="ticker-track font-[family-name:var(--font-mono)]"
            style={{
              ["--ticker-duration" as string]: `${duration}s`,
              fontSize: "clamp(8px,0.6cqw,14px)",
            }}
          >
            {[0, 1].map((copy) => (
              <span key={copy} aria-hidden={copy === 1} className="flex items-center">
                {items.map((item) => renderItem(item, `${copy}-${item.id}`))}
              </span>
            ))}
          </div>
        )}
      </div>

      <button
        type="button"
        onClick={onOpenNews}
        className="shrink-0 border-l border-[color:var(--rule)] px-[0.9cqw] py-[0.3cqw] font-[family-name:var(--font-mono)] uppercase tracking-[0.16em] text-[color:var(--ink-dim)] transition-colors hover:text-[color:var(--ink)]"
        style={{ fontSize: "clamp(7px,0.56cqw,13px)" }}
      >
        All news
      </button>
    </div>
  );
}
