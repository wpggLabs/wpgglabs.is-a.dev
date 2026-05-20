import { projects } from "@/data/projects";
import { Container } from "@/components/ui/Container";
import { ProjectCard } from "@/components/ui/ProjectCard";

export function Projects() {
  return (
    <section id="projects" className="relative py-7 sm:py-8">
      <Container>
        <div className="mb-3 flex items-end justify-between gap-4 border-b border-white/[0.07] pb-3">
          <div>
            <p className="section-label">projects</p>
            <h2 className="mt-1 text-xl font-medium tracking-tight text-white">
              active product surface
            </h2>
          </div>
          <p className="hidden font-mono text-[11px] uppercase tracking-[0.14em] text-zinc-500 sm:block">
            04 tracked
          </p>
        </div>
        <ul className="grid list-none gap-px bg-white/[0.07] sm:grid-cols-2 xl:grid-cols-4">
          {projects.map((project) => (
            <li key={project.id} className="bg-black">
              <ProjectCard project={project} />
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
