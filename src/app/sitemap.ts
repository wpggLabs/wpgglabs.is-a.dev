import type { MetadataRoute } from "next";
import { SITE_URL } from "@/config/city";
import { getTermsSlugs } from "@/data/legal-content";
import { getPrivacyPolicies } from "@/lib/privacy";

export const dynamic = "force-static";

const base = SITE_URL;

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const privacy = getPrivacyPolicies().map((p) => ({
    url: `${base}/privacy/${p.slug}`,
    lastModified: now,
  }));
  const terms = getTermsSlugs().map((slug) => ({
    url: `${base}/terms/${slug}`,
    lastModified: now,
  }));

  return [
    { url: base, lastModified: now, priority: 1 },
    { url: `${base}/privacy`, lastModified: now },
    ...privacy,
    ...terms,
  ];
}
