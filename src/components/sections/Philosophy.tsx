"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";

const principles = [
  {
    index: "I",
    title: "Privacy by design",
    body: "Data stays where it belongs — on the device, under the user's control. No surveillance economics.",
  },
  {
    index: "II",
    title: "Utility over spectacle",
    body: "Software should solve a real problem cleanly. Every feature earns its place in the interface.",
  },
  {
    index: "III",
    title: "Restrained craft",
    body: "Monochrome, precise, calm. The lab favors typography and spacing over decoration.",
  },
];

export function Philosophy() {
  return (
    <section id="philosophy" className="relative border-t border-white/[0.06] py-28 sm:py-36">
      <Container>
        <SectionHeader
          label="Philosophy"
          title="How the lab thinks"
          description="A small set of principles that guide every build — from receipt tools to arcade experiments."
        />

        <ul className="space-y-0 divide-y divide-white/[0.06] list-none">
          {principles.map((item, i) => (
            <motion.li
              key={item.index}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="grid gap-6 py-12 sm:grid-cols-[6rem_1fr] sm:gap-12 sm:py-16"
            >
              <span className="font-mono text-sm text-zinc-600">{item.index}</span>
              <article>
                <h3 className="text-xl font-medium tracking-tight text-white sm:text-2xl">
                  {item.title}
                </h3>
                <p className="mt-4 max-w-2xl text-sm leading-relaxed text-zinc-500 sm:text-base">
                  {item.body}
                </p>
              </article>
            </motion.li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
