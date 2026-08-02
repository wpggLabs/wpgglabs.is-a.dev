"use client";

import { relativeTime } from "@/lib/time";
import type { ProjectView } from "@/types/project";
import { Drawer } from "./Drawer";

const GROUPS: { id: ProjectView["category"]; label: string }[] = [
  { id: "product", label: "Products" },
  { id: "platform", label: "Platforms" },
  { id: "infrastructure", label: "Infrastructure" },
  { id: "automation", label: "Automation" },
  { id: "experiment", label: "Experiments" },
];

/**
 * Every project in one plain list — the escape hatch for anyone who would
 * rather read an index than explore a street.
 */
export function ProjectDirectory({
  open,
  projects,
  githubLive,
  syncedAt,
  renderedAt,
  onClose,
  onOpenProject,
}: {
  open: boolean;
  projects: ProjectView[];
  githubLive: boolean;
  syncedAt: string | null;
  renderedAt: string;
  onClose: () => void;
  onOpenProject: (id: string) => void;
}) {
  return (
    <Drawer
      open={open}
      onClose={onClose}
      title="All projects"
      eyebrow={`${projects.length} in the city`}
      accent="cyan"
      side="centre"
    >
      <div className="space-y-8">
        {GROUPS.map((group) => {
          const items = projects.filter((p) => p.category === group.id);
          if (items.length === 0) return null;

          return (
            <section key={group.id}>
              <h3 className="font-mono text-[10px] uppercase tracking-[0.24em] text-[color:var(--ink-faint)]">
                {group.label}
              </h3>

              <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                {items.map((project) => (
                  <li key={project.id}>
                    <button
                      type="button"
                      onClick={() => onOpenProject(project.id)}
                      className={`accent-${project.accent} group flex w-full flex-col gap-1 rounded-[6px] border border-[color:var(--rule)] px-4 py-3 text-left transition-colors hover:border-[color:var(--accent)]`}
                    >
                      <span className="flex items-center gap-2">
                        <span
                          aria-hidden="true"
                          className="inline-block h-1.5 w-1.5 rounded-full"
                          style={{ background: "var(--accent)", boxShadow: "0 0 6px var(--accent)" }}
                        />
                        <span className="text-[15px] text-[color:var(--ink)]">
                          {project.displayName}
                        </span>
                      </span>
                      <span className="text-[13px] leading-snug text-[color:var(--ink-dim)]">
                        {project.tagline}
                      </span>
                      <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[color:var(--ink-faint)]">
                        {project.status}
                        {" · "}
                        {project.live?.language ?? project.tech}
                        {project.publicRepository ? " · public source" : " · private source"}
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            </section>
          );
        })}

        <p className="border-t border-[color:var(--rule)] pt-4 font-mono text-[11px] text-[color:var(--ink-faint)]">
          {githubLive
            ? `Public repository data last synced ${relativeTime(syncedAt, renderedAt) ?? "just now"}.`
            : "Showing the last known good snapshot — GitHub was unreachable on the most recent sync."}
        </p>
      </div>
    </Drawer>
  );
}
