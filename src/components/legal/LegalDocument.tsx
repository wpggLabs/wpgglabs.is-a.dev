import { Container } from "@/components/ui/Container";
import { AppLink } from "@/context/DeploymentContext";

type LegalSection = {
  title: string;
  paragraphs: string[];
};

type LegalDocumentProps = {
  type: "Privacy Policy" | "Terms of Service";
  appName: string;
  lastUpdated: string;
  sections: LegalSection[];
};

export function LegalDocument({
  type,
  appName,
  lastUpdated,
  sections,
}: LegalDocumentProps) {
  return (
    <article className="relative z-10 pt-28 pb-24 sm:pt-32 sm:pb-32">
      <Container className="max-w-3xl">
        <AppLink
          href="/"
          className="section-label mb-12 inline-block transition-colors hover:text-zinc-400"
        >
          ← wpggLabs
        </AppLink>

        <header className="mb-16 border-b border-white/[0.06] pb-12">
          <p className="section-label mb-4">{type}</p>
          <h1 className="text-3xl font-medium tracking-tight text-white sm:text-4xl">
            {appName}
          </h1>
          <p className="mt-4 font-mono text-xs text-zinc-600">
            Last updated: {lastUpdated}
          </p>
        </header>

        <div className="space-y-12">
          {sections.map((section) => (
            <section key={section.title}>
              <h2 className="mb-4 text-lg font-medium tracking-tight text-white">
                {section.title}
              </h2>
              <div className="space-y-4 text-sm leading-relaxed text-zinc-500">
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph.slice(0, 40)}>{paragraph}</p>
                ))}
              </div>
            </section>
          ))}
        </div>

        <footer className="mt-16 border-t border-white/[0.06] pt-8">
          <p className="text-sm text-zinc-600">
            Questions?{" "}
            <a
              href="mailto:wpgglabs@gmail.com"
              className="text-zinc-400 transition-colors hover:text-white"
            >
              wpgglabs@gmail.com
            </a>
          </p>
        </footer>
      </Container>
    </article>
  );
}
