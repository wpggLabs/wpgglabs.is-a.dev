"use client";

import { useRef, useState } from "react";
import { useScene } from "@/context/ScenePreferencesContext";
import type { CityData } from "@/lib/project-data";
import type { NewsBundle } from "@/types/news";
import { AtmosphericCanvas } from "./AtmosphericCanvas";
import { CityEnvironment } from "./CityEnvironment";
import { ProjectGlyph } from "./ProjectGlyph";

/**
 * The phone build.
 *
 * Not the desktop composition shrunk down — a different arrangement of the same
 * content: one project at a time, three large destinations, and the atmosphere
 * dialled back to a static backdrop. Sound stays off, cinematic events never
 * schedule, and nothing here requires discovering that a mailbox is a button.
 */
export function MobileScene({ data, news }: { data: CityData; news: NewsBundle }) {
  const { openDrawer } = useScene();
  const [index, setIndex] = useState(0);
  const touchStart = useRef<number | null>(null);

  const projects = data.projects;
  const project = projects[index];
  const headline = news.items.find((item) => item.category === "lab") ?? news.items[0];

  const step = (delta: number) =>
    setIndex((current) => (current + delta + projects.length) % projects.length);

  return (
    <div
      className="relative flex h-full w-full flex-col"
      onTouchStart={(event) => {
        touchStart.current = event.touches[0]?.clientX ?? null;
      }}
      onTouchEnd={(event) => {
        const start = touchStart.current;
        const end = event.changedTouches[0]?.clientX;
        touchStart.current = null;
        if (start === null || end === undefined) return;
        const distance = end - start;
        if (Math.abs(distance) > 48) step(distance < 0 ? 1 : -1);
      }}
    >
      <CityEnvironment variant="simple" />
      {/* Rain stays — it is the cheapest part of the atmosphere and the budget
          is already a third of the desktop count. */}
      <AtmosphericCanvas />

      {/* header */}
      <header className="relative z-10 flex items-center justify-between border-b border-[color:var(--rule)] bg-[rgba(3,4,10,0.86)] px-4 py-3">
        <div>
          <p className="neon-text accent-magenta font-[family-name:var(--font-display)] text-2xl leading-none tracking-[0.05em]">
            WPGG LABS
          </p>
          <p className="mt-0.5 font-mono text-[9px] uppercase tracking-[0.18em] text-[color:var(--ink-faint)]">
            The city of projects
          </p>
        </div>
        <button
          type="button"
          onClick={() => openDrawer({ kind: "directory" })}
          className="rounded-[5px] border border-[color:var(--rule-strong)] px-3 py-2 font-mono text-[10px] uppercase tracking-[0.14em] text-[color:var(--ink)]"
        >
          Projects
        </button>
      </header>

      {/* one featured billboard */}
      <section
        aria-label="Featured project"
        className="relative z-10 flex flex-1 flex-col justify-center px-4 py-4"
      >
        {project && (
          <div
            className={`accent-${project.accent} neon-frame rounded-[var(--radius-lg)] p-5`}
            style={{ background: "linear-gradient(165deg,#0a0f1eee,#05070ff5)" }}
          >
            <div className="flex items-start gap-3">
              <span className="h-9 w-9 shrink-0">
                <ProjectGlyph category={project.category} className="h-full w-full" />
              </span>
              <div className="min-w-0">
                <h2 className="neon-text font-[family-name:var(--font-display)] text-3xl leading-none tracking-[0.04em]">
                  {project.displayName}
                </h2>
                <p className="mt-1 text-[15px] leading-snug text-[color:var(--ink-dim)]">
                  {project.tagline}
                </p>
              </div>
            </div>

            <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.14em] text-[color:var(--ink-faint)]">
              {project.status} · {project.live?.language ?? project.tech}
              {project.publicRepository ? " · public source" : " · private source"}
            </p>

            <button
              type="button"
              onClick={() => openDrawer({ kind: "project", id: project.id })}
              className="mt-4 w-full rounded-[6px] px-4 py-3 font-mono text-[12px] uppercase tracking-[0.16em]"
              style={{ background: "var(--accent)", color: "var(--night-0)" }}
            >
              Open {project.displayName}
            </button>
          </div>
        )}

        {/* pager */}
        <div className="mt-4 flex items-center justify-between">
          <button
            type="button"
            onClick={() => step(-1)}
            aria-label="Previous project"
            className="rounded-[6px] border border-[color:var(--rule-strong)] px-4 py-2.5 text-[color:var(--ink)]"
          >
            ‹
          </button>

          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[color:var(--ink-faint)]">
            {index + 1} / {projects.length}
          </p>

          <button
            type="button"
            onClick={() => step(1)}
            aria-label="Next project"
            className="rounded-[6px] border border-[color:var(--rule-strong)] px-4 py-2.5 text-[color:var(--ink)]"
          >
            ›
          </button>
        </div>

        {headline && (
          <button
            type="button"
            onClick={() => openDrawer({ kind: "news" })}
            className="mt-5 w-full rounded-[6px] border border-[color:var(--rule)] bg-[rgba(4,6,14,0.7)] px-4 py-3 text-left"
          >
            <span className="block font-mono text-[9px] uppercase tracking-[0.18em] text-[color:var(--ink-faint)]">
              From the newsstand
            </span>
            <span className="mt-1 block text-[13px] leading-snug text-[color:var(--ink)]">
              {headline.title}
            </span>
          </button>
        )}
      </section>

      {/* the three destinations, as big targets */}
      <nav
        aria-label="Sections"
        className="relative z-10 grid grid-cols-3 gap-2 border-t border-[color:var(--rule)] bg-[rgba(3,4,10,0.9)] p-3"
      >
        {[
          { label: "News", sub: "Newsstand", action: () => openDrawer({ kind: "news" }) },
          { label: "About", sub: "Phone booth", action: () => openDrawer({ kind: "about" }) },
          { label: "Contact", sub: "Mailbox", action: () => openDrawer({ kind: "contact" }) },
        ].map((item) => (
          <button
            key={item.label}
            type="button"
            onClick={item.action}
            className="rounded-[6px] border border-[color:var(--rule-strong)] px-2 py-3 text-center"
          >
            <span className="block font-[family-name:var(--font-display)] text-lg leading-none tracking-[0.08em] text-[color:var(--ink)]">
              {item.label}
            </span>
            <span className="mt-1 block font-mono text-[8px] uppercase tracking-[0.14em] text-[color:var(--ink-faint)]">
              {item.sub}
            </span>
          </button>
        ))}
      </nav>
    </div>
  );
}
