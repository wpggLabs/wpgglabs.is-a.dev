import type { MetadataRoute } from "next";
import { IS_CANONICAL_HOST, SITE_URL } from "@/config/city";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  // A preview deployment is a complete copy of the site. Letting it be crawled
  // would put it in competition with production, so previews stay closed.
  if (!IS_CANONICAL_HOST) {
    return { rules: { userAgent: "*", disallow: "/" } };
  }

  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
