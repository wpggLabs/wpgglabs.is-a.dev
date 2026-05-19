"use client";

import { motion } from "framer-motion";
import { stackCategories } from "@/data/stack";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function Stack() {
  return (
    <section id="stack" className="relative border-t border-white/[0.06] py-28 sm:py-36">
      <Container>
        <SectionHeader
          label="Stack"
          title="Tools of the laboratory"
          description="A focused toolchain — chosen for shipping fast without compromising quality."
        />

        <ul className="grid gap-px bg-white/[0.06] sm:grid-cols-2 lg:grid-cols-3 list-none">
          {stackCategories.map((category, i) => (
            <motion.li
              key={category.label}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.06 }}
              className="border border-transparent bg-black p-8 sm:p-10"
            >
              <p className="section-label mb-6">{category.label}</p>
              <ul className="space-y-3 list-none">
                {category.items.map((item) => (
                  <li
                    key={item}
                    className="font-mono text-sm tracking-wide text-zinc-400"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </motion.li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
