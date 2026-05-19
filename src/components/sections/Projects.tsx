import { projects } from "@/data/projects";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ProjectCard } from "@/components/ui/ProjectCard";

export function Projects() {
  return (
    <section id="projects" className="relative py-28 sm:py-36">
      <Container>
        <SectionHeader
          label="Selected Work"
          title="Laboratory output"
          description="Utility software and quiet experiments — each designed for clarity, privacy, and daily use."
        />
        <ul className="grid gap-px bg-white/[0.06] sm:grid-cols-2 list-none">
          {projects.map((project) => (
            <li key={project.id}>
              <ProjectCard project={project} />
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
