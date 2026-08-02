/**
 * Client-safe time formatting.
 *
 * Deliberately its own module: this is needed by billboards and drawers, which
 * are client components, and it must not drag the server-only GitHub client
 * into the browser bundle along with it.
 */
export function relativeTime(
  iso: string | null | undefined,
  relativeTo: string | null | undefined,
): string | null {
  if (!iso || !relativeTo) return null;
  const time = Date.parse(iso);
  const reference = Date.parse(relativeTo);
  if (Number.isNaN(time) || Number.isNaN(reference)) return null;

  // The reference instant is supplied by the server and serialized with the
  // page. Never read Date.now() during render: a static page may hydrate days
  // after it was built, which would make the server and client text disagree.
  const seconds = Math.round((reference - time) / 1000);
  if (seconds < 0) return null;
  if (seconds < 3600) return `${Math.max(1, Math.floor(seconds / 60))}m ago`;
  if (seconds < 86400) return `${Math.floor(seconds / 3600)}h ago`;
  if (seconds < 2592000) return `${Math.floor(seconds / 86400)}d ago`;
  if (seconds < 31536000) return `${Math.floor(seconds / 2592000)}mo ago`;
  return `${Math.floor(seconds / 31536000)}y ago`;
}
