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
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-30px" }}
      transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        "group relative flex min-h-[16.75rem] flex-col border border-transparent bg-black/90 p-4 transition-[background-color,border-color,box-shadow,transform] duration-300 ease-out hover:-translate-y-px hover:border-[var(--color-rule-strong)] hover:bg-white/[0.028] hover:shadow-[0_0_34px_oklch(82%_0.12_152_/_0.1)] sm:min-h-[17.25rem] sm:p-5",
        className,
      )}
    >
      <div className="mb-5 flex items-start justify-between gap-3">
        <span className="font-mono text-[11px] text-zinc-500">{project.index}</span>
        <span className="border border-white/[0.12] px-2 py-1 font-mono text-[9px] uppercase tracking-[0.14em] text-[var(--color-terminal)] transition-[border-color,box-shadow] duration-300 group-hover:border-[var(--color-terminal)] group-hover:shadow-[0_0_16px_oklch(82%_0.12_152_/_0.14)]">
          {project.status}
        </span>
      </div>

      <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-zinc-500">
        {project.identity}
      </p>
      <h3 className="mt-2 text-2xl font-medium tracking-tight text-white">
        {project.name}
      </h3>
      <p className="mt-2 text-xs leading-5 text-zinc-400">{project.description}</p>

      <div className="mt-auto space-y-3 pt-5">
        <ul className="flex list-none flex-wrap gap-1.5">
          {project.platforms.map((platform) => (
            <li
              key={platform}
              className="border border-white/[0.11] px-2 py-1 font-mono text-[10px] text-zinc-300"
            >
              {platform}
            </li>
          ))}
        </ul>
        <ul className="flex list-none flex-wrap gap-1.5">
          {project.stack.map((tech) => (
            <li
              key={tech}
              className="bg-white/[0.045] px-2 py-1 font-mono text-[10px] tracking-wide text-zinc-400"
            >
              {tech}
            </li>
          ))}
        </ul>
      </div>
    </motion.article>
  );
}
