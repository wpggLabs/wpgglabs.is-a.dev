"use client";

import { useCallback, useEffect, useState, type ReactNode } from "react";
import { AppLink } from "@/context/DeploymentContext";

export function ActionLink({
  href,
  children,
  primary = false,
}: {
  href: string;
  children: ReactNode;
  primary?: boolean;
}) {
  const external = /^https?:/i.test(href);

  const className =
    "inline-flex items-center gap-2 rounded-[5px] px-4 py-2 font-mono text-[11px] uppercase tracking-[0.16em] transition-all";
  const style: React.CSSProperties = primary
    ? {
        background: "var(--accent)",
        color: "var(--night-0)",
        boxShadow: "0 0 18px color-mix(in srgb, var(--accent) 45%, transparent)",
      }
    : { border: "1px solid var(--rule-strong)", color: "var(--ink)" };

  // AppLink applies the deployment's path prefix and selects native navigation
  // for GitHub Pages, where there is no server to answer Next RSC requests.
  if (!external) {
    return (
      <AppLink href={href} className={className} style={style}>
        {children}
      </AppLink>
    );
  }

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
      style={style}
    >
      {children}
      <span aria-hidden="true">↗</span>
      <span className="sr-only">(opens in a new tab)</span>
    </a>
  );
}

export function MetaRow({ label, value }: { label: string; value: ReactNode }) {
  return (
    <div className="flex items-baseline justify-between gap-4 border-b border-[color:var(--rule)] py-2.5">
      <dt className="font-mono text-[10px] uppercase tracking-[0.2em] text-[color:var(--ink-faint)]">
        {label}
      </dt>
      <dd className="text-right text-sm text-[color:var(--ink)]">{value}</dd>
    </div>
  );
}

/**
 * Copy-to-clipboard with an honest failure mode: if the clipboard API is
 * blocked, the address is still selectable text right next to the button.
 */
export function CopyButton({ value, label }: { value: string; label: string }) {
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");

  useEffect(() => {
    if (state === "idle") return;
    const timer = window.setTimeout(() => setState("idle"), 2400);
    return () => window.clearTimeout(timer);
  }, [state]);

  const copy = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(value);
      setState("copied");
    } catch {
      setState("failed");
    }
  }, [value]);

  return (
    <button
      type="button"
      onClick={copy}
      className="inline-flex items-center gap-2 rounded-[5px] border border-[color:var(--rule-strong)] px-4 py-2 font-mono text-[11px] uppercase tracking-[0.16em] text-[color:var(--ink)] transition-colors hover:border-[color:var(--accent)]"
    >
      {state === "copied" ? "Copied" : state === "failed" ? "Select it manually" : label}
      <span aria-live="polite" className="sr-only">
        {state === "copied"
          ? `${value} copied to clipboard`
          : state === "failed"
            ? "Copying was blocked by the browser"
            : ""}
      </span>
    </button>
  );
}

export function Prose({ children }: { children: ReactNode }) {
  return <p className="text-[15px] leading-relaxed text-[color:var(--ink-dim)]">{children}</p>;
}
