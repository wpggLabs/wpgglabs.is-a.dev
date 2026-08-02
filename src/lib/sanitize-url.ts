/**
 * External URLs arrive from third-party RSS feeds, so they are treated as
 * untrusted input: https only, no credentials, no javascript:/data: smuggling.
 * Returns null for anything that doesn't survive.
 */
export function sanitizeExternalUrl(raw: string | undefined | null): string | null {
  const value = raw?.trim();
  if (!value) return null;

  let url: URL;
  try {
    url = new URL(value);
  } catch {
    return null;
  }

  if (url.protocol !== "https:") return null;
  if (url.username || url.password) return null;
  if (!url.hostname.includes(".")) return null;

  return url.toString();
}

/** Host, minus a leading www., for source attribution. */
export function hostLabel(url: string): string {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return "";
  }
}

/**
 * GitHub's `homepage` field frequently omits the scheme, which would otherwise
 * resolve relative to this site. Internal (leading-slash) paths pass through.
 */
export function normalizeProjectUrl(raw: string | null | undefined): string | null {
  const value = raw?.trim();
  if (!value) return null;
  if (value.startsWith("//") || value.includes("\\")) return null;
  if (value.startsWith("/")) return value;
  if (/^[a-z][a-z0-9+.-]*:/i.test(value) && !/^https:\/\//i.test(value)) return null;
  return sanitizeExternalUrl(
    /^https:\/\//i.test(value) ? value : `https://${value.replace(/^\/+/, "")}`,
  );
}
