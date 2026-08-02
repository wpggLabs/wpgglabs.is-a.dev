import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { AppLink } from "@/context/DeploymentContext";
import { getPrivacyPolicies } from "@/lib/privacy";

export const metadata: Metadata = {
  title: "Privacy Policies | wpggLabs",
  description: "Privacy policies for wpggLabs apps.",
  alternates: {
    canonical: "/privacy",
  },
  openGraph: {
    title: "Privacy Policies | wpggLabs",
    description: "Privacy policies for wpggLabs apps.",
    url: "/privacy",
    siteName: "wpggLabs",
    type: "website",
  },
};

export default function PrivacyIndexPage() {
  const policies = getPrivacyPolicies();

  return (
    <main className="relative z-10 pt-24 pb-20 sm:pt-28 sm:pb-28">
      <Container className="max-w-4xl">
        <AppLink
          href="/"
          className="section-label mb-10 inline-block transition-colors hover:text-zinc-300"
        >
          Back to main site
        </AppLink>
        <header className="border-b border-white/[0.06] pb-10">
          <p className="section-label mb-4">Legal</p>
          <h1 className="text-3xl font-medium tracking-tight text-white sm:text-4xl">
            Privacy Policies
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-7 text-zinc-400">
            Current privacy policies for wpggLabs apps.
          </p>
        </header>

        <div className="mt-10 divide-y divide-white/[0.06]">
          {policies.map((policy) => (
            <AppLink
              key={policy.slug}
              href={`/privacy/${policy.slug}`}
              className="group grid gap-2 py-6 sm:grid-cols-[1fr_auto] sm:items-center"
            >
              <div>
                <h2 className="text-lg font-medium tracking-tight text-white">
                  {policy.appName}
                </h2>
                <p className="mt-2 text-sm leading-6 text-zinc-500">
                  {policy.description}
                </p>
              </div>
              <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-zinc-600 transition-colors group-hover:text-white">
                Read policy
              </span>
            </AppLink>
          ))}
        </div>
      </Container>
    </main>
  );
}
