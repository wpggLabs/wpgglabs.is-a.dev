"use client";

import { useState, type KeyboardEvent as ReactKeyboardEvent } from "react";
import { AppLink } from "@/context/DeploymentContext";
import type { NewsBundle, NewsCategory } from "@/types/news";
import { Drawer } from "./Drawer";

const TABS: { id: NewsCategory; label: string }[] = [
  { id: "lab", label: "WPGG Labs" },
  { id: "technology", label: "Technology" },
  { id: "nyc", label: "NYC" },
];

function formatDate(iso?: string): string | null {
  if (!iso) return null;
  const time = Date.parse(iso);
  if (Number.isNaN(time)) return null;
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "UTC",
  }).format(time);
}

/**
 * The newsstand. Lab updates are local data; the other two tabs are headlines
 * pulled server-side from public feeds — headline, source, time and a link out,
 * never article text.
 */
export function NewsDrawer({
  open,
  news,
  onClose,
}: {
  open: boolean;
  news: NewsBundle;
  onClose: () => void;
}) {
  const [tab, setTab] = useState<NewsCategory>("lab");
  const items = news.items.filter((item) => item.category === tab);

  const selectTab = (next: NewsCategory) => setTab(next);

  const onTabKeyDown = (
    event: ReactKeyboardEvent<HTMLButtonElement>,
    current: NewsCategory,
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
    document.getElementById(`news-tab-${next}`)?.focus();
  };

  return (
    <Drawer open={open} onClose={onClose} title="City News" eyebrow="The newsstand" accent="amber">
      <div className="space-y-5">
        <div className="flex flex-wrap gap-2" role="tablist" aria-label="News section">
          {TABS.map((entry) => {
            const selected = entry.id === tab;
            return (
              <button
                key={entry.id}
                id={`news-tab-${entry.id}`}
                type="button"
                role="tab"
                aria-selected={selected}
                aria-controls="news-tabpanel"
                tabIndex={selected ? 0 : -1}
                onClick={() => selectTab(entry.id)}
                onKeyDown={(event) => onTabKeyDown(event, entry.id)}
                className="rounded-[5px] px-4 py-2 font-mono text-[11px] uppercase tracking-[0.14em] transition-colors"
                style={{
                  color: selected ? "var(--night-0)" : "var(--ink-dim)",
                  background: selected ? "var(--accent)" : "transparent",
                  border: `1px solid ${selected ? "var(--accent)" : "var(--rule-strong)"}`,
                }}
              >
                {entry.label}
              </button>
            );
          })}
        </div>

        <div id="news-tabpanel" role="tabpanel" aria-labelledby={`news-tab-${tab}`}>
          {items.length === 0 ? (
            <p className="text-[15px] text-[color:var(--ink-dim)]">
              Nothing in this section right now. The lab tab always has something.
            </p>
          ) : (
            <ul className="space-y-1">
            {items.map((item) => {
              const when = formatDate(item.publishedAt);
              const external = item.url ? /^https?:/i.test(item.url) : false;

              const content = (
                <>
                  <span className="block text-[15px] leading-snug text-[color:var(--ink)]">
                    {item.title}
                    {external && (
                      <span className="ml-1.5 text-[color:var(--accent)]" aria-hidden="true">
                        ↗
                      </span>
                    )}
                  </span>
                  <span className="mt-1 block font-mono text-[10px] uppercase tracking-[0.14em] text-[color:var(--ink-faint)]">
                    {item.source}
                    {when && ` · ${when}`}
                  </span>
                </>
              );

              return (
                <li key={item.id}>
                  {item.url ? (
                    external ? (
                      <a
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block rounded-[6px] border border-transparent px-3 py-3 transition-colors hover:border-[color:var(--rule-strong)] hover:bg-[color:var(--surface)]"
                      >
                        {content}
                        <span className="sr-only"> (opens in a new tab)</span>
                      </a>
                    ) : (
                      <AppLink
                        href={item.url}
                        className="block rounded-[6px] border border-transparent px-3 py-3 transition-colors hover:border-[color:var(--rule-strong)] hover:bg-[color:var(--surface)]"
                      >
                        {content}
                      </AppLink>
                    )
                  ) : (
                    <div className="px-3 py-3">{content}</div>
                  )}
                </li>
              );
            })}
            </ul>
          )}
        </div>

        <p className="border-t border-[color:var(--rule)] pt-4 font-mono text-[11px] leading-relaxed text-[color:var(--ink-faint)]">
          Headlines and links only, fetched server-side from public feeds and cached for 15
          minutes. Full articles stay with their publishers.
          {news.degraded.length > 0 && (
            <>
              {" "}
              Quiet right now: {news.degraded.join(", ")}.
            </>
          )}
          {!news.live && " Showing a committed snapshot — no feed answered on the last refresh."}
        </p>
      </div>
    </Drawer>
  );
}
