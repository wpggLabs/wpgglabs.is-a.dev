import type { PrivacyPolicy } from "@/content/privacy/types";
import { AppLink } from "@/context/DeploymentContext";

type PrivacyHeaderProps = {
  policy: PrivacyPolicy;
};

export function PrivacyHeader({ policy }: PrivacyHeaderProps) {
  return (
    <header className="border-b border-white/[0.06] pb-10">
      <AppLink
        href="/privacy"
        className="section-label mb-10 inline-block transition-colors hover:text-zinc-300"
      >
        Privacy index
      </AppLink>
      <p className="section-label mb-4">Privacy Policy</p>
      <h1 className="text-3xl font-medium tracking-tight text-white sm:text-4xl">
        {policy.appName}
      </h1>
      <p className="mt-5 max-w-2xl text-base leading-7 text-zinc-300">
        {policy.overview}
      </p>
      <p className="mt-6 font-mono text-xs text-zinc-600">
        Last updated: {policy.lastUpdated}
      </p>
    </header>
  );
}
