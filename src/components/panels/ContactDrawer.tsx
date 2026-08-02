"use client";

import { CONTACT } from "@/config/city";
import { Drawer } from "./Drawer";
import { ActionLink, CopyButton, Prose } from "./ui";

const mailto = `mailto:${CONTACT.email}?subject=${encodeURIComponent("Hello from the city")}`;

/**
 * No contact form: this project has no mail provider configured, and a form
 * that silently drops messages is worse than an address that works.
 */
export function ContactDrawer({ open, onClose }: { open: boolean; onClose: () => void }) {
  return (
    <Drawer open={open} onClose={onClose} title="Contact" eyebrow="The mailbox" accent="cyan">
      <div className="space-y-6">
        <p className="text-lg leading-snug text-[color:var(--ink)]">
          Mail goes straight to an inbox a person reads.
        </p>

        <Prose>
          Best for: questions about a project, bug reports, collaboration on anything
          local-first or open-protocol, and the occasional &ldquo;does this thing still
          work?&rdquo; Slowest for: anything that starts with &ldquo;quick partnership
          opportunity&rdquo;.
        </Prose>

        <div className="rounded-[6px] border border-[color:var(--rule)] bg-[color:var(--surface)] px-4 py-4">
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[color:var(--ink-faint)]">
            Email
          </p>
          <p className="mt-1.5 font-mono text-[15px] break-all text-[color:var(--ink)] select-all">
            {CONTACT.email}
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <ActionLink href={mailto} primary>
            Write an email
          </ActionLink>
          <CopyButton value={CONTACT.email} label="Copy address" />
          <ActionLink href={CONTACT.github}>GitHub</ActionLink>
        </div>

        <div className="border-t border-[color:var(--rule)] pt-5">
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[color:var(--ink-faint)]">
            Working together
          </p>
          <p className="mt-2 text-[13px] leading-relaxed text-[color:var(--ink-dim)]">
            CommonPact and PactRide are open protocols and genuinely want implementers,
            reviewers and awkward questions — those live on GitHub, and issues there get read.
            The private products are a one-person operation; feedback is welcome, roadmap
            promises are not on offer.
          </p>
        </div>
      </div>
    </Drawer>
  );
}
