"use client";

import { motion } from "framer-motion";

export function Background() {
  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden>
      <div className="grid-bg absolute inset-0" />
      <div className="noise-bg absolute inset-0" />
      <motion.div
        className="absolute inset-x-0 top-0 h-px bg-[var(--color-terminal)] opacity-0"
        animate={{ y: ["0svh", "100svh"], opacity: [0, 0.11, 0] }}
        transition={{ duration: 9, repeat: Infinity, ease: "linear" }}
      />
      <motion.div
        className="absolute inset-x-0 top-12 h-px bg-[var(--color-terminal)]"
        animate={{ opacity: [0.14, 0.34, 0.14] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
      />
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
    </div>
  );
}
