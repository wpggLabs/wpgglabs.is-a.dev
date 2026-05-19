"use client";

import { motion } from "framer-motion";
import type { Project } from "@/data/projects";
import { cn } from "@/lib/cn";

type ProjectCardProps = {
  project: Project;
  className?: string;
};

export function ProjectCard({ project, className }: ProjectCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        "group relative flex flex-col border border-white/[0.08] bg-white/[0.02] p-8 transition-colors duration-500 hover:border-white/[0.14] hover:bg-white/[0.04] sm:p-10",
        className,
      )}
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        aria-hidden
      >
        <span className="absolute inset-x-0 top-0 block h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />
      </div>

      <div className="mb-8 flex items-start justify-between gap-4">
        <span className="font-mono text-xs tracking-widest text-zinc-600">
          {project.index}
        </span>
        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-600 transition-colors duration-300 group-hover:text-zinc-400">
          Lab Project
        </span>
      </div>

      <h3 className="mb-3 text-xl font-medium tracking-tight text-white sm:text-2xl">
        {project.name}
      </h3>
      <p className="mb-8 flex-1 text-sm leading-relaxed text-zinc-500 sm:text-base">
        {project.description}
      </p>

      <ul className="flex flex-wrap gap-2">
        {project.stack.map((tech) => (
          <li
            key={tech}
            className="border border-white/[0.06] px-2.5 py-1 font-mono text-[11px] tracking-wide text-zinc-500 transition-colors duration-300 group-hover:border-white/10 group-hover:text-zinc-400"
          >
            {tech}
          </li>
        ))}
      </ul>
    </motion.article>
  );
}
