"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/ui/Container";

const statusItems = [
  ["build status", "active"],
  ["latest", "DriverWatch NYC"],
  ["mode", "ship"],
];

const logs = [
  "git push accepted",
  "EAS build success",
  "Supabase migration complete",
  "Vercel deployment ready",
];

export function Hero() {
  return (
    <section className="relative border-b border-white/[0.07] pt-18 pb-7 sm:pt-22 sm:pb-8">
      <Container>
        <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(22rem,33rem)] lg:items-end">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="min-w-0"
          >
            <p className="mb-2.5 font-mono text-[11px] text-[var(--color-terminal)]">
              software lab // mobile apps // automation // AI tools
            </p>
            <h1 className="max-w-[12ch] text-[clamp(2.7rem,7.1vw,6.25rem)] font-semibold leading-[0.84] tracking-tight text-white">
              wpggLabs
            </h1>
            <p className="mt-3 font-mono text-sm text-zinc-400 sm:text-[15px]">
              software lab // shipping small tools fast
            </p>
          </motion.div>

          <motion.aside
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="border border-white/[0.09] bg-black/75 shadow-[0_18px_80px_oklch(0%_0_0_/_0.32)]"
            aria-label="Build status"
          >
            <div className="grid grid-cols-3 divide-x divide-white/[0.07] border-b border-white/[0.07]">
              {statusItems.map(([label, value]) => (
                <div key={label} className="min-w-0 px-3 py-3">
                  <p className="truncate font-mono text-[9px] uppercase tracking-[0.16em] text-zinc-500">
                    {label}
                  </p>
                  <p className="mt-1 truncate font-mono text-[11px] uppercase tracking-[0.1em] text-zinc-200">
                    {value}
                  </p>
                </div>
              ))}
            </div>
            <ol className="list-none divide-y divide-white/[0.055]">
              {logs.map((log, index) => (
                <li key={log} className="flex items-center gap-3 px-3 py-2.5">
                  <span className="h-1.5 w-1.5 bg-[var(--color-terminal)] shadow-[0_0_18px_var(--color-terminal)]" />
                  <span className="font-mono text-[11px] text-zinc-400">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="min-w-0 truncate font-mono text-xs text-zinc-300">
                    {log}
                  </span>
                </li>
              ))}
            </ol>
          </motion.aside>
        </div>
      </Container>
    </section>
  );
}
