"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

export function Hero() {
  return (
    <section className="relative min-h-[100svh] flex items-center pt-24 pb-20">
      <Container>
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="section-label mb-8"
        >
          wpggLabs
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="text-balance max-w-4xl text-4xl font-medium leading-[1.08] tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl"
        >
          Independent Software Laboratory
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.35 }}
          className="mt-8 max-w-xl text-base leading-relaxed text-zinc-500 sm:text-lg sm:leading-relaxed"
        >
          Privacy-first utility apps and experimental software built for
          real-world use.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="mt-12 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4"
        >
          <Button href="#projects">View Projects</Button>
          <Button href="#contact" variant="secondary">
            Contact
          </Button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="mt-24 flex items-center gap-6 border-t border-white/[0.06] pt-8"
        >
          <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-zinc-600">
            Signal
          </span>
          <span className="h-px flex-1 max-w-xs bg-gradient-to-r from-white/20 to-transparent" />
          <span className="font-mono text-[11px] text-zinc-600">
            04 active experiments
          </span>
        </motion.div>
      </Container>
    </section>
  );
}
