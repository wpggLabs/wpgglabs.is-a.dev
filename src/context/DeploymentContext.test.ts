import { describe, expect, it } from "vitest";
import { buildStaticHref } from "./DeploymentContext";

describe("buildStaticHref", () => {
  it("prefixes and directory-normalizes internal routes", () => {
    expect(buildStaticHref("/privacy/quickreceipt", "/wpgglabs.is-a.dev")).toBe(
      "/wpgglabs.is-a.dev/privacy/quickreceipt/",
    );
    expect(buildStaticHref("/?project=quickreceipt", "/wpgglabs.is-a.dev")).toBe(
      "/wpgglabs.is-a.dev/?project=quickreceipt",
    );
  });

  it("does not double-prefix routes or rewrite files and external URLs", () => {
    expect(buildStaticHref("/wpgglabs.is-a.dev/privacy/", "/wpgglabs.is-a.dev")).toBe(
      "/wpgglabs.is-a.dev/privacy/",
    );
    expect(buildStaticHref("/robots.txt", "/wpgglabs.is-a.dev")).toBe("/wpgglabs.is-a.dev/robots.txt");
    expect(buildStaticHref("https://example.com", "/wpgglabs.is-a.dev")).toBe("https://example.com");
  });
});
