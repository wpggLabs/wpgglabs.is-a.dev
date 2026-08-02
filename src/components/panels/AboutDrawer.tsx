"use client";

import { CONTACT } from "@/config/city";
import { Drawer } from "./Drawer";
import { ActionLink, CopyButton, Prose } from "./ui";

export function AboutDrawer({
  open,
  projectCount,
  onClose,
  onOpenDirectory,
}: {
  open: boolean;
  projectCount: number;
  onClose: () => void;
  onOpenDirectory: () => void;
}) {
  return (
    <Drawer
      open={open}
      onClose={onClose}
      title="About the lab"
      eyebrow="WPGG Labs · New York"
      accent="magenta"
    >
      <div className="space-y-6">
        <p className="text-lg leading-snug text-[color:var(--ink)]">
          Independent software built in public, one experiment at a time.
        </p>

        <Prose>
          WPGG Labs is one person building small, local-first tools — the kind you can run,
          read and own rather than rent. No accounts where an account isn&apos;t needed, no
          telemetry, no sign-up-to-continue.
        </Prose>

        <Prose>
          A chronic idea-starter and compulsive finisher: there are always more projects than
          there is time, and the ones that survive get held to a standard that is frankly
          unreasonable. This city is the shelf they sit on — {projectCount} of them, from
          shipping products to protocols to things that are honestly still experiments.
        </Prose>

        <div className="rounded-[6px] border border-[color:var(--rule)] bg-[color:var(--surface)] px-4 py-4">
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[color:var(--ink-faint)]">
            How this site works
          </p>
          <p className="mt-2 text-[13px] leading-relaxed text-[color:var(--ink-dim)]">
            Public repository data comes from the GitHub API on the server, refreshed hourly.
            Private projects appear as product cards with nothing pulled from their
            repositories. Headlines come from public RSS feeds, cached and fetched server-side
            — your browser never talks to them.
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <ActionLink href={CONTACT.github} primary>
            GitHub
          </ActionLink>
          <ActionLink href={CONTACT.x}>X / Twitter</ActionLink>
          <ActionLink href={`mailto:${CONTACT.email}`}>Email</ActionLink>
          <CopyButton value={CONTACT.email} label="Copy email" />
        </div>

        <div className="border-t border-[color:var(--rule)] pt-5">
          <button
            type="button"
            onClick={onOpenDirectory}
            className="rounded-[5px] border border-[color:var(--rule-strong)] px-4 py-2 font-mono text-[11px] uppercase tracking-[0.16em] text-[color:var(--ink)] transition-colors hover:border-[color:var(--accent)]"
          >
            View all projects
          </button>
        </div>
      </div>
    </Drawer>
  );
}
