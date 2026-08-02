import { describe, expect, it } from "vitest";
import { normalizeProjectUrl, sanitizeExternalUrl } from "./sanitize-url";

describe("URL boundaries", () => {
  it("accepts only credential-free HTTPS feed links", () => {
    expect(sanitizeExternalUrl("https://example.com/story")).toBe("https://example.com/story");
    expect(sanitizeExternalUrl("http://example.com/story")).toBeNull();
    expect(sanitizeExternalUrl("javascript:alert(1)")).toBeNull();
    expect(sanitizeExternalUrl("https://user:secret@example.com/")).toBeNull();
    expect(sanitizeExternalUrl("https://localhost/story")).toBeNull();
  });

  it("preserves internal project paths and normalizes hostnames", () => {
    expect(normalizeProjectUrl("/privacy/quickreceipt")).toBe("/privacy/quickreceipt");
    expect(normalizeProjectUrl("example.com/project")).toBe("https://example.com/project");
    expect(normalizeProjectUrl("http://example.com/project")).toBeNull();
    expect(normalizeProjectUrl("javascript:alert(1)")).toBeNull();
    expect(normalizeProjectUrl("//example.com/project")).toBeNull();
    expect(normalizeProjectUrl("/\\example.com/project")).toBeNull();
  });
});
