export interface SiteUrlEnvironment {
  explicitSiteUrl?: string;
  vercelEnvironment?: string;
  vercelUrl?: string;
}

function withoutTrailingSlash(value: string): string {
  return value.replace(/\/+$/, "");
}

/**
 * Resolve the public origin for the current build.
 *
 * Preview builds fail closed when Vercel does not provide a deployment URL.
 * Falling back to production in that state would publish an indexable preview
 * whose canonical metadata incorrectly competes with the live site.
 */
export function resolveSiteUrl(
  environment: SiteUrlEnvironment,
  canonicalSiteUrl: string,
): string {
  const explicitSiteUrl = environment.explicitSiteUrl?.trim();
  if (explicitSiteUrl) return withoutTrailingSlash(explicitSiteUrl);

  if (environment.vercelEnvironment === "preview") {
    const deploymentUrl = environment.vercelUrl?.trim();
    if (!deploymentUrl) {
      throw new Error("A Vercel preview build requires NEXT_PUBLIC_VERCEL_URL.");
    }

    const parsed = new URL(
      deploymentUrl.includes("://") ? deploymentUrl : `https://${deploymentUrl}`,
    );
    if (parsed.protocol !== "https:") {
      throw new Error("A Vercel preview URL must use HTTPS.");
    }

    return parsed.origin;
  }

  return withoutTrailingSlash(canonicalSiteUrl);
}
