import { describe, expect, it } from "vitest";
import { BROADCAST_COLLECTION } from "@/data/quotes";
import {
  buildShuffledDeck,
  createInitialChannelState,
  stepNextChannel,
  stepPreviousChannel,
} from "@/lib/broadcast";

const BANNED_MISATTRIBUTIONS = [
  "everyone else is already taken",
  "be the change you wish to see",
  "definition of insanity",
  "sell your cleverness and buy bewilderment",
];

describe("broadcast quotation collection and single-screen channel deck", () => {
  it("contains 88 unique entries with valid attributions and copyright classifications", () => {
    expect(BROADCAST_COLLECTION.length).toBe(88);
    expect(new Set(BROADCAST_COLLECTION.map((entry) => entry.id)).size).toBe(88);
    expect(new Set(BROADCAST_COLLECTION.map((entry) => entry.text)).size).toBe(88);

    for (const entry of BROADCAST_COLLECTION) {
      expect(entry.author.length, entry.id).toBeGreaterThan(0);
      expect(entry.text.length, entry.id).toBeGreaterThan(0);
      if (entry.type === "quote") {
        expect(entry.copyright, entry.id).toBe("public_domain_us");
        expect(entry.work, entry.id).toBeTruthy();
        expect(entry.year, entry.id).toBeTruthy();
        expect(entry.sourceUrl, entry.id).toMatch(/^https:\/\//);
      }
      if (entry.type === "paraphrase") {
        expect(entry.copyright, entry.id).toBe("original_paraphrase");
        expect(entry.work, entry.id).toBeTruthy();
        expect(entry.year, entry.id).toBeTruthy();
        expect(entry.sourceUrl, entry.id).toMatch(/^https:\/\//);
      }
      if (entry.type === "observation" || entry.type === "humor") {
        expect(entry.copyright, entry.id).toBe("original_wpgglabs");
      }
    }
  });

  it("excludes known misattributions and copyrighted modern paraphrases", () => {
    const joined = BROADCAST_COLLECTION.map((entry) => entry.text.toLowerCase()).join("\n");
    for (const phrase of BANNED_MISATTRIBUTIONS) {
      expect(joined).not.toContain(phrase);
    }
  });

  it("cycles through all 88 entries without repeating before reshuffling", () => {
    let state = createInitialChannelState(BROADCAST_COLLECTION, 1995);
    const seen = new Set<string>([BROADCAST_COLLECTION[state.history[0]].id]);

    for (let i = 1; i < BROADCAST_COLLECTION.length; i++) {
      state = stepNextChannel(state, BROADCAST_COLLECTION, 1000 + i);
      const id = BROADCAST_COLLECTION[state.history[state.cursor]].id;
      expect(seen.has(id)).toBe(false);
      seen.add(id);
    }
    expect(seen.size).toBe(88);

    // Stepping past entry 88 starts a fresh cycle without repeating the boundary entry
    const lastId = BROADCAST_COLLECTION[state.history[state.cursor]].id;
    state = stepNextChannel(state, BROADCAST_COLLECTION, 9999);
    expect(BROADCAST_COLLECTION[state.history[state.cursor]].id).not.toBe(lastId);

    // Going backward restores exact previous entry, forward replays exact visited entry
    const afterCycleId = BROADCAST_COLLECTION[state.history[state.cursor]].id;
    state = stepPreviousChannel(state);
    expect(BROADCAST_COLLECTION[state.history[state.cursor]].id).toBe(lastId);
    state = stepNextChannel(state, BROADCAST_COLLECTION, 1234);
    expect(BROADCAST_COLLECTION[state.history[state.cursor]].id).toBe(afterCycleId);
  });

  it("produces different initial decks for different visit seeds", () => {
    const d1 = buildShuffledDeck(BROADCAST_COLLECTION, 1995);
    const d2 = buildShuffledDeck(BROADCAST_COLLECTION, 2026);
    expect(d1).not.toEqual(d2);
  });
});
