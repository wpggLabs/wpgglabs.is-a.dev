import { describe, expect, it } from "vitest";
import { resolveSiteUrl } from "./site-url";

const canonicalSiteUrl = "https://wpggLabs.is-a.dev";

describe("resolveSiteUrl", () => {
  it("uses the canonical host outside a preview deployment", () => {
    expect(resolveSiteUrl({}, `${canonicalSiteUrl}/`)).toBe(canonicalSiteUrl);
    expect(
      resolveSiteUrl(
        {
          vercelEnvironment: "production",
          vercelUrl: "wpgglabs-production.vercel.app",
        },
        canonicalSiteUrl,
      ),
    ).toBe(canonicalSiteUrl);
  });

  it("uses an explicit static-preview URL when one is configured", () => {
    expect(
      resolveSiteUrl(
        {
          explicitSiteUrl: " https://wpgglabs.github.io/wpgglabs.is-a.dev/ ",
          vercelEnvironment: "preview",
          vercelUrl: "ignored.vercel.app",
        },
        canonicalSiteUrl,
      ),
    ).toBe("https://wpgglabs.github.io/wpgglabs.is-a.dev");
  });

  it("uses the generated Vercel deployment origin for preview metadata", () => {
    expect(
      resolveSiteUrl(
        {
          vercelEnvironment: "preview",
          vercelUrl: "wpgglabs-git-audit.vercel.app",
        },
        canonicalSiteUrl,
      ),
    ).toBe("https://wpgglabs-git-audit.vercel.app");
  });

  it("fails closed when a Vercel preview URL is missing or insecure", () => {
    expect(() =>
      resolveSiteUrl({ vercelEnvironment: "preview" }, canonicalSiteUrl),
    ).toThrow(/NEXT_PUBLIC_VERCEL_URL/);
    expect(() =>
      resolveSiteUrl(
        {
          vercelEnvironment: "preview",
          vercelUrl: "http://wpgglabs-git-audit.vercel.app",
        },
        canonicalSiteUrl,
      ),
    ).toThrow(/HTTPS/);
  });
});
