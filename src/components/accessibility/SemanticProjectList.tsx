import { CONTACT } from "@/config/city";
import { AppLink } from "@/context/DeploymentContext";
import type { ProjectView } from "@/types/project";

/**
 * The city in plain HTML.
 *
 * This is the same information the billboards carry, as an ordinary list with
 * real headings and links. It is visually hidden but fully present in the
 * document, which means the site still works with the scene switched off, with
 * canvas unavailable, before JavaScript arrives, for a screen reader, and for
 * anything crawling the page. When it or one of its links receives keyboard
 * focus, CSS expands it into a visible, scrollable reading view — no visitor
 * ever has to tab through clipped links. Nothing essential lives only in the
 * artwork.
 */
export function SemanticProjectList({ projects }: { projects: ProjectView[] }) {
  return (
    <section
      id="project-index"
      className="semantic-project-list"
      tabIndex={-1}
      aria-label="WPGG Labs projects"
    >
      <a href="#city-experience" className="semantic-project-list__return">
        Return to the city experience
      </a>
      <h2>WPGG Labs — projects</h2>
      <p>
        Independent software built in public, one experiment at a time. This list is the text
        equivalent of the interactive city on this page.
      </p>

      <ul>
        {projects.map((project) => (
          <li key={project.id}>
            <h3>{project.displayName}</h3>
            <p>{project.tagline}</p>
            <p>{project.description}</p>
            <p>
              Status: {project.status}. Category: {project.category}. Built with{" "}
              {project.live?.language ?? project.tech}.
              {project.publicRepository
                ? " Source is public."
                : " Source is private; no repository information is published."}
            </p>
            {project.homepage && (
              <p>
                <a href={project.homepage}>Visit {project.displayName}</a>
              </p>
            )}
            {project.publicRepository && project.repository && (
              <p>
                <a href={project.repository}>{project.displayName} repository on GitHub</a>
              </p>
            )}
            {project.links?.map((link) => (
              <p key={link.href}>
                <AppLink href={link.href}>
                  {project.displayName} {link.label}
                </AppLink>
              </p>
            ))}
          </li>
        ))}
      </ul>

      <h2>Contact</h2>
      <ul>
        <li>
          <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
        </li>
        <li>
          <a href={CONTACT.github}>GitHub</a>
        </li>
        <li>
          <a href={CONTACT.x}>X / Twitter</a>
        </li>
        <li>
          <AppLink href="/privacy">Privacy policies</AppLink>
        </li>
      </ul>

      <a href="#city-experience" className="semantic-project-list__return">
        Return to the city experience
      </a>
    </section>
  );
}
