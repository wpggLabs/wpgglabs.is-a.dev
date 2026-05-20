"use client";

import { motion } from "framer-motion";
import { activityItems, stackItems } from "@/data/stack";
import { Container } from "@/components/ui/Container";

export function Stack() {
  return (
    <section id="stack" className="relative pb-8">
      <Container>
        <div className="grid gap-3 lg:grid-cols-[minmax(0,1.35fr)_minmax(18rem,0.65fr)]">
          <section className="border border-white/[0.08] bg-black/70">
            <div className="flex items-center justify-between border-b border-white/[0.07] px-4 py-2.5">
              <div>
                <p className="section-label">stack</p>
                <h2 className="mt-1 text-lg font-medium tracking-tight text-white">
                  production toolchain
                </h2>
              </div>
              <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-zinc-500">
                online
              </span>
            </div>
            <ul className="flex list-none flex-wrap gap-px bg-white/[0.06]">
              {stackItems.map((item, index) => (
                <motion.li
                  key={item.name}
                  initial={{ opacity: 0, y: 8 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.28, delay: index * 0.025 }}
                  className="min-w-[9.25rem] flex-1 bg-black/95 px-3 py-2.5"
                >
                  <p className="font-mono text-xs text-zinc-200">{item.name}</p>
                  <p className="mt-0.5 truncate font-mono text-[10px] uppercase tracking-[0.12em] text-zinc-500">
                    {item.status}
                  </p>
                </motion.li>
              ))}
            </ul>
          </section>

          <section id="activity" className="border border-white/[0.08] bg-black/70">
            <div className="border-b border-white/[0.07] px-4 py-2.5">
              <p className="section-label">activity rail</p>
              <h2 className="mt-1 text-lg font-medium tracking-tight text-white">
                recent ops
              </h2>
            </div>
            <ol className="list-none divide-y divide-white/[0.06]">
              {activityItems.map((item, index) => (
                <motion.li
                  key={item}
                  initial={{ opacity: 0, x: -6 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.28, delay: index * 0.035 }}
                  className="grid grid-cols-[3.25rem_minmax(0,1fr)_auto] items-center gap-3 px-4 py-2.5"
                >
                  <span className="font-mono text-[10px] text-zinc-500">
                    T-{String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="truncate font-mono text-xs text-zinc-300">{item}</span>
                  <span className="h-1.5 w-1.5 bg-[var(--color-blueprint)]" />
                </motion.li>
              ))}
            </ol>
          </section>
        </div>
      </Container>
    </section>
  );
}
