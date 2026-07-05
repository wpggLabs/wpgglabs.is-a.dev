import type { MetadataRoute } from "next";
import { getPrivacyPolicies } from "@/lib/privacy";

export const dynamic = "force-static";

const base = "https://wpggLabs.is-a.dev";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const privacy = getPrivacyPolicies().map((p) => ({
    url: `${base}/privacy/${p.slug}`,
    lastModified: now,
  }));

  return [
    { url: base, lastModified: now, priority: 1 },
    { url: `${base}/privacy`, lastModified: now },
    ...privacy,
  ];
}
