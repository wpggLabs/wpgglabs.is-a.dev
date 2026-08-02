import { Container } from "@/components/ui/Container";
import type { PrivacyPolicy } from "@/content/privacy/types";
import { AppLink } from "@/context/DeploymentContext";
import { PrivacyHeader } from "./PrivacyHeader";
import { PrivacySection } from "./PrivacySection";

type PrivacyLayoutProps = {
  policy: PrivacyPolicy;
};

export function PrivacyLayout({ policy }: PrivacyLayoutProps) {
  return (
    <main className="relative z-10 pt-24 pb-20 sm:pt-28 sm:pb-28">
      <Container className="max-w-5xl">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_220px] lg:items-start">
          <article className="min-w-0">
            <PrivacyHeader policy={policy} />
            <div className="mt-12 space-y-12">
              {policy.sections.map((section) => (
                <PrivacySection key={section.id} section={section} />
              ))}
            </div>
          </article>

          <aside className="hidden lg:sticky lg:top-20 lg:block">
            <nav
              aria-label={`${policy.appName} privacy sections`}
              className="border-l border-white/[0.06] pl-5"
            >
              <p className="section-label mb-4">Sections</p>
              <ol className="space-y-3">
                {policy.sections.map((section) => (
                  <li key={section.id}>
                    <a
                      href={`#${section.id}`}
                      className="block text-xs leading-5 text-zinc-500 transition-colors hover:text-white"
                    >
                      {section.title}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          </aside>
        </div>

        <footer className="mt-16 border-t border-white/[0.06] pt-8">
          <div className="flex flex-col gap-4 font-mono text-[11px] uppercase tracking-[0.12em] text-zinc-500 sm:flex-row sm:items-center sm:gap-6">
            <a
              href="https://github.com/wpggLabs/wpgglabs.is-a.dev"
              className="transition-colors hover:text-white"
            >
              GitHub
            </a>
            <a
              href="mailto:wpgglabs@gmail.com"
              className="transition-colors hover:text-white"
            >
              Email
            </a>
            <AppLink href="/" className="transition-colors hover:text-white">
              Back to main site
            </AppLink>
          </div>
        </footer>
      </Container>
    </main>
  );
}
