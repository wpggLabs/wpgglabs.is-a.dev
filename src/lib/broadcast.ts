import type { BroadcastEntry, EntryTheme } from "@/data/quotes";

export type ChannelTransition =
  | "channel-switch"
  | "iris-h"
  | "pixel-cut"
  | "vhs-tracking"
  | "scanline-wipe"
  | "vertical-roll"
  | "split-curtain"
  | "signal-collapse";

export type ArtKind =
  | "crt"
  | "mirror"
  | "signal"
  | "globe"
  | "floppy"
  | "dialog"
  | "hourglass"
  | "orbits"
  | "horizon";

export const CHANNEL_TRANSITIONS: ChannelTransition[] = [
  "channel-switch",
  "iris-h",
  "pixel-cut",
  "vhs-tracking",
  "scanline-wipe",
  "vertical-roll",
  "split-curtain",
  "signal-collapse",
];

/** Maps each theme to an occasional supporting vintage SVG graphic. */
export const THEME_ART: Record<EntryTheme, ArtKind | null> = {
  wonder_internet: "crt",
  critical_thinking: "mirror",
  humor_signal: "signal",
  cosmos_science: "globe",
  freedom_ownership: "floppy",
  humor_tech: "dialog",
  time_consumerism: "hourglass",
  humanity_dignity: "orbits",
  intermission_404: null,
  presence_absurdity: "horizon",
};

export function mulberry32(seed: number): () => number {
  let state = seed | 0;
  return () => {
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * Returns a shuffled permutation of [0 .. length-1]. If `avoidFirstId` is given
 * via the entry array, prevents the new cycle's first item from matching the
 * last item shown in the previous cycle.
 */
export function buildShuffledDeck(
  collection: BroadcastEntry[],
  seed: number,
  avoidFirstId?: string,
): number[] {
  const rng = mulberry32(seed);
  const deck = collection.map((_, index) => index);
  for (let i = deck.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [deck[i], deck[j]] = [deck[j], deck[i]];
  }
  if (avoidFirstId && deck.length > 1 && collection[deck[0]]?.id === avoidFirstId) {
    const swapIdx = 1 + Math.floor(rng() * (deck.length - 1));
    [deck[0], deck[swapIdx]] = [deck[swapIdx], deck[0]];
  }
  return deck;
}

export interface ChannelHistoryState {
  deck: number[];
  /** Indices into `collection`, in exact visited order. */
  history: number[];
  /** Current position inside `history`. */
  cursor: number;
  /** Number of entries consumed from the current shuffled deck. */
  deckOffset: number;
  /** Monotonically increasing transition counter for React animation keying. */
  turn: number;
  /** Current transition style triggered on channel change. */
  transition: ChannelTransition;
}

export function createInitialChannelState(
  collection: BroadcastEntry[],
  seed: number,
): ChannelHistoryState {
  const deck = buildShuffledDeck(collection, seed);
  return {
    deck,
    history: deck.length > 0 ? [deck[0]] : [],
    cursor: 0,
    deckOffset: deck.length > 0 ? 1 : 0,
    turn: 0,
    transition: "channel-switch",
  };
}

export function stepNextChannel(
  state: ChannelHistoryState,
  collection: BroadcastEntry[],
  nextSeed: number,
): ChannelHistoryState {
  const turn = state.turn + 1;
  const transition = CHANNEL_TRANSITIONS[turn % CHANNEL_TRANSITIONS.length];

  // If moving forward inside already-visited history, replay exact entry.
  if (state.cursor < state.history.length - 1) {
    return {
      ...state,
      cursor: state.cursor + 1,
      turn,
      transition,
    };
  }

  let { deck, deckOffset } = state;
  if (deckOffset >= deck.length) {
    const lastId = collection[state.history[state.history.length - 1]]?.id;
    deck = buildShuffledDeck(collection, nextSeed, lastId);
    deckOffset = 0;
  }

  const nextEntryIdx = deck[deckOffset];
  return {
    deck,
    history: [...state.history, nextEntryIdx],
    cursor: state.history.length,
    deckOffset: deckOffset + 1,
    turn,
    transition,
  };
}

export function stepPreviousChannel(state: ChannelHistoryState): ChannelHistoryState {
  if (state.cursor <= 0) return state;
  const turn = state.turn + 1;
  const transition = CHANNEL_TRANSITIONS[turn % CHANNEL_TRANSITIONS.length];
  return {
    ...state,
    cursor: state.cursor - 1,
    turn,
    transition,
  };
}
