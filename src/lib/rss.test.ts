import { describe, expect, it } from "vitest";
import { parseDate, parseFeed, toPlainText } from "./rss";

describe("RSS parsing", () => {
  it("extracts bounded plain data from RSS and Atom entries", () => {
    const xml = `
      <rss><channel><item>
        <title><![CDATA[City &amp; <b>Lab</b>]]></title>
        <link>https://example.com/story</link>
        <pubDate>Sat, 01 Aug 2026 12:00:00 GMT</pubDate>
      </item></channel></rss>
      <feed><entry>
        <title>Second story</title>
        <link rel="alternate" href="https://example.org/second" />
        <updated>2026-08-01T13:00:00Z</updated>
      </entry></feed>`;

    expect(parseFeed(xml, 2)).toEqual([
      {
        title: "City & Lab",
        link: "https://example.com/story",
        published: "Sat, 01 Aug 2026 12:00:00 GMT",
      },
      {
        title: "Second story",
        link: "https://example.org/second",
        published: "2026-08-01T13:00:00Z",
      },
    ]);
  });

  it("strips markup and rejects absurd or invalid dates", () => {
    expect(toPlainText("<![CDATA[Hello&nbsp;<em>city</em>]]>")).toBe("Hello city");
    expect(parseDate("2026-08-01T12:00:00Z")).toBe("2026-08-01T12:00:00.000Z");
    expect(parseDate("1970-01-01T00:00:00Z")).toBeUndefined();
    expect(parseDate("not a date")).toBeUndefined();
  });
});
