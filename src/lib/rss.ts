// A deliberately small RSS 2.0 / Atom reader. A full XML parser is a large
// dependency for a job this narrow: pull title, link and date out of each item,
// strip everything else, and never hand raw markup on to React.

export interface RawFeedItem {
  title: string;
  link: string;
  published: string | null;
}

const ENTITIES: Record<string, string> = {
  amp: "&",
  lt: "<",
  gt: ">",
  quot: '"',
  apos: "'",
  "#39": "'",
  nbsp: " ",
  hellip: "…",
  mdash: "—",
  ndash: "–",
  rsquo: "’",
  lsquo: "‘",
  ldquo: "“",
  rdquo: "”",
};

function decodeEntities(input: string): string {
  return input.replace(/&(#x?[0-9a-fA-F]+|[a-zA-Z]+);/g, (match, code: string) => {
    if (code[0] === "#") {
      const num =
        code[1] === "x" || code[1] === "X"
          ? Number.parseInt(code.slice(2), 16)
          : Number.parseInt(code.slice(1), 10);
      // Ignore anything outside the basic multilingual plane or non-finite.
      if (!Number.isFinite(num) || num < 32 || num > 0x10ffff) return "";
      return String.fromCodePoint(num);
    }
    return ENTITIES[code.toLowerCase()] ?? match;
  });
}

/** Strip CDATA wrappers, tags and entities down to flat text. */
export function toPlainText(input: string): string {
  const withoutCdata = input.replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1");
  const withoutTags = withoutCdata.replace(/<[^>]*>/g, " ");
  return decodeEntities(withoutTags).replace(/\s+/g, " ").trim();
}

function firstTag(block: string, tag: string): string | null {
  const match = block.match(
    new RegExp(`<${tag}(?:\\s[^>]*)?>([\\s\\S]*?)</${tag}>`, "i"),
  );
  return match ? match[1] : null;
}

/** Atom links live in an attribute rather than the element body. */
function atomLink(block: string): string | null {
  const alternate = block.match(
    /<link[^>]*rel=["']alternate["'][^>]*href=["']([^"']+)["'][^>]*>/i,
  );
  if (alternate) return alternate[1];
  const plain = block.match(/<link[^>]*href=["']([^"']+)["'][^>]*>/i);
  return plain ? plain[1] : null;
}

export function parseFeed(xml: string, limit = 20): RawFeedItem[] {
  const blocks = [
    ...xml.matchAll(/<item(?:\s[^>]*)?>([\s\S]*?)<\/item>/gi),
    ...xml.matchAll(/<entry(?:\s[^>]*)?>([\s\S]*?)<\/entry>/gi),
  ];

  const items: RawFeedItem[] = [];
  for (const block of blocks) {
    if (items.length >= limit) break;
    const body = block[1];

    const title = toPlainText(firstTag(body, "title") ?? "");
    if (!title) continue;

    const rawLink = firstTag(body, "link");
    const link = toPlainText(rawLink ?? "") || atomLink(body) || "";
    if (!link) continue;

    const published =
      firstTag(body, "pubDate") ??
      firstTag(body, "published") ??
      firstTag(body, "updated") ??
      firstTag(body, "dc:date");

    items.push({
      title,
      link: decodeEntities(link.trim()),
      published: published ? toPlainText(published) : null,
    });
  }

  return items;
}

/** Only accept dates we can actually parse — never invent a timestamp. */
export function parseDate(input: string | null): string | undefined {
  if (!input) return undefined;
  const time = Date.parse(input);
  if (Number.isNaN(time)) return undefined;
  // Reject absurd values (bad feeds sometimes emit year 1970 or 3000).
  const year = new Date(time).getUTCFullYear();
  if (year < 2000 || year > 2100) return undefined;
  return new Date(time).toISOString();
}
