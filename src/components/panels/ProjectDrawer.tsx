"use client";

import { relativeTime } from "@/lib/time";
import type { ProjectView } from "@/types/project";
import { Drawer } from "./Drawer";
import { ActionLink, MetaRow, Prose } from "./ui";

const STATUS_COPY: Record<ProjectView["status"], string> = {
  shipping: "Shipping",
  active: "Active",
  prototype: "Prototype",
  documented: "Documented",
  paused: "Paused",
};

const CATEGORY_COPY: Record<ProjectView["category"], string> = {
  product: "Product",
  platform: "Platform",
  automation: "Automation",
  experiment: "Experiment",
  infrastructure: "Infrastructure",
};

/**
 * A billboard opens here rather than firing the visitor straight at GitHub —
 * context first, destinations second, and the destinations are explicit.
 */
export function ProjectDrawer({
  project,
  related,
  renderedAt,
  onClose,
  onOpenProject,
}: {
  project: ProjectView | undefined;
  related: ProjectView | undefined;
  renderedAt: string;
  onClose: () => void;
  onOpenProject: (id: string) => void;
}) {
  return (
    <Drawer
      open={Boolean(project)}
      onClose={onClose}
      title={project?.displayName ?? ""}
      eyebrow={project ? `${CATEGORY_COPY[project.category]} · WPGG Labs` : undefined}
      accent={project?.accent ?? "cyan"}
    >
      {project && (
        <div className="space-y-6">
          <p className="text-lg leading-snug text-[color:var(--ink)]">{project.tagline}</p>

          <Prose>{project.description}</Prose>

          <dl className="mt-2">
            <MetaRow label="Status" value={STATUS_COPY[project.status]} />
            <MetaRow label="Category" value={CATEGORY_COPY[project.category]} />
            <MetaRow label="Built with" value={project.live?.language ?? project.tech} />
            {project.live?.pushedAt && (
              <MetaRow
                label="Last public update"
                value={relativeTime(project.live.pushedAt, renderedAt) ?? "—"}
              />
            )}
            {project.live && (
              <MetaRow
                label="Stars / forks"
                value={`${project.live.stars} / ${project.live.forks}`}
              />
            )}
            {project.live?.latestRelease && (
              <MetaRow label="Latest release" value={project.live.latestRelease} />
            )}
          </dl>

          {project.live && project.live.topics.length > 0 && (
            <ul className="flex flex-wrap gap-2">
              {project.live.topics.map((topic) => (
                <li
                  key={topic}
                  className="rounded-full border border-[color:var(--rule-strong)] px-3 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-[color:var(--ink-dim)]"
                >
                  {topic}
                </li>
              ))}
            </ul>
          )}

          <div className="flex flex-wrap gap-3">
            {project.homepage && (
              <ActionLink href={project.homepage} primary>
                Visit project
              </ActionLink>
            )}
            {project.publicRepository && project.repository && (
              <ActionLink href={project.repository}>View repository</ActionLink>
            )}
            {project.links?.map((link) => (
              <ActionLink key={link.href} href={link.href}>
                {link.label}
              </ActionLink>
            ))}
          </div>

          {!project.publicRepository && (
            <p className="rounded-[6px] border border-[color:var(--rule)] bg-[color:var(--surface)] px-4 py-3 text-[13px] leading-relaxed text-[color:var(--ink-dim)]">
              This one is built in a private repository, so there is no source link and no
              repository data on this page. What you see above is what the lab has chosen to
              publish about it.
            </p>
          )}

          {related && (
            <div className="border-t border-[color:var(--rule)] pt-5">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[color:var(--ink-faint)]">
                Related
              </p>
              <button
                type="button"
                onClick={() => onOpenProject(related.id)}
                className="mt-2 block w-full rounded-[6px] border border-[color:var(--rule)] px-4 py-3 text-left transition-colors hover:border-[color:var(--accent)]"
              >
                <span className="block text-[15px] text-[color:var(--ink)]">
                  {related.displayName}
                </span>
                <span className="mt-0.5 block text-[13px] text-[color:var(--ink-dim)]">
                  {related.tagline}
                </span>
              </button>
            </div>
          )}
        </div>
      )}
    </Drawer>
  );
}
