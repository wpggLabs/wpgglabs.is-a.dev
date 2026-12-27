"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { LEGAL_DEEP_LINK_MAP, LEGAL_TERMS_LINKS, PUBLIC_LINKS } from "@/config/site";
import { AppLink } from "@/context/DeploymentContext";
import { BROADCAST_COLLECTION, type BroadcastEntry } from "@/data/quotes";
import {
  createInitialChannelState,
  stepNextChannel,
  stepPreviousChannel,
  THEME_ART,
  type ChannelHistoryState,
} from "@/lib/broadcast";
import { BroadcastArt } from "./BroadcastArt";

const RETRY_LINES = [
  "No signal yet.",
  "Checked under the couch. Just lint and an old cable.",
  "Maybe it isn’t a file. Continue anyway.",
  "Status unchanged. Tea helped slightly.",
];

const INITIAL_SSR_SEED = 1995;
const SWITCH_COOLDOWN_MS = 360;
const WHEEL_THRESHOLD = 24;
const WHEEL_IDLE_MS = 200;
const SWIPE_THRESHOLD_PX = 44;

const INTERACTIVE_SELECTOR =
  "a, button, summary, details, input, textarea, select, [contenteditable], .tv-source-pop, .tv-terms-pop, .tv-legal-banner";
const SCROLL_IGNORE_SELECTOR =
  "input, textarea, select, [contenteditable], .tv-source-pop, .tv-terms-pop, .tv-legal-banner";

function Attribution({
  item,
  sourceOpen,
  onToggleSource,
}: {
  item: BroadcastEntry;
  sourceOpen: boolean;
  onToggleSource: () => void;
}) {
  const isOriginal = item.type === "observation" || item.type === "humor";
  const authorText = isOriginal
    ? item.author
    : item.type === "paraphrase"
      ? `${item.author} (paraphrase)`
      : item.author;

  const hasSource = !isOriginal && Boolean(item.work || item.year || item.sourceUrl || item.translator);
  const meta = [item.work, item.year].filter(Boolean).join(", ");
  const kindLabel =
    item.type === "paraphrase"
      ? "Paraphrase of idea"
      : item.type === "quote"
        ? "Public domain"
        : item.type === "humor"
          ? "Original humor"
          : "Original note";

  return (
    <div className="tv-attribution">
      <div className="tv-attribution-row">
        <strong className="tv-author">— {authorText}</strong>
        {hasSource && (
          <div className="tv-source-wrap">
            <button
              type="button"
              className="tv-source-toggle"
              aria-expanded={sourceOpen}
              aria-controls="source-popover"
              aria-label="Source information"
              title="Source information"
              onClick={onToggleSource}
            >
              i
            </button>
            {sourceOpen && (
              <div
                id="source-popover"
                className="tv-source-pop"
                role="region"
                aria-label="Source information"
              >
                <div className="tv-source-pop-work">
                  {item.sourceUrl ? (
                    <a href={item.sourceUrl} target="_blank" rel="noopener noreferrer">
                      {meta || "Source"} ↗
                    </a>
                  ) : (
                    meta
                  )}
                </div>
                <div className="tv-source-pop-meta">
                  {[kindLabel, item.translator, item.tradition].filter(Boolean).join(" · ")}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export function BroadcastExperience() {
  const [state, setState] = useState<ChannelHistoryState>(() =>
    createInitialChannelState(BROADCAST_COLLECTION, INITIAL_SSR_SEED),
  );
  const [snowBurst, setSnowBurst] = useState(0);
  const [retryCount, setRetryCount] = useState(0);
  const [legalNoticeSlug, setLegalNoticeSlug] = useState<string | null>(null);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [sourceOpen, setSourceOpen] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);

  const touchStartRef = useRef<{ x: number; y: number; scrollY: number } | null>(null);
  const snowTimerRef = useRef<number | null>(null);
  const cursorRef = useRef(0);
  const lastSwitchAtRef = useRef(0);
  const suppressClickUntilRef = useRef(0);
  const termsDetailsRef = useRef<HTMLDetailsElement | null>(null);
  const wheelLockRef = useRef<{
    locked: boolean;
    accum: number;
    lastDir: number;
    lastTime: number;
    unlockTimer: number | null;
  }>({
    locked: false,
    accum: 0,
    lastDir: 0,
    lastTime: 0,
    unlockTimer: null,
  });

  // Pick a fresh random order per visit (unless ?seed= pins it for tests),
  // respect OS reduced-motion, and handle legacy ?project= legal links safely.
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const seedParam = params.get("seed");
    const nextSeed = seedParam
      ? Number(seedParam) || INITIAL_SSR_SEED
      : Math.floor(Math.random() * 1e9);
    const projectSlug = params.get("project")?.toLowerCase() ?? "";
    const matchedLegal = projectSlug && projectSlug in LEGAL_DEEP_LINK_MAP ? projectSlug : null;

    const mql = window.matchMedia("(prefers-reduced-motion: reduce)");
    const isReduced = mql.matches || params.get("static") === "1";

    queueMicrotask(() => {
      if (!seedParam) {
        setState(createInitialChannelState(BROADCAST_COLLECTION, nextSeed));
      }
      if (isReduced) {
        setReducedMotion(true);
      }
      if (matchedLegal) {
        setLegalNoticeSlug(matchedLegal);
      }
    });

    const onMotionChange = (event: MediaQueryListEvent) => setReducedMotion(event.matches);
    mql.addEventListener("change", onMotionChange);

    const onVisibility = () => {
      document.body.classList.toggle("tv-tab-hidden", document.hidden);
    };
    document.addEventListener("visibilitychange", onVisibility);

    const wheelLock = wheelLockRef.current;
    return () => {
      mql.removeEventListener("change", onMotionChange);
      document.removeEventListener("visibilitychange", onVisibility);
      if (snowTimerRef.current !== null) window.clearTimeout(snowTimerRef.current);
      if (wheelLock.unlockTimer !== null) window.clearTimeout(wheelLock.unlockTimer);
    };
  }, []);

  useEffect(() => {
    document.body.classList.toggle("tv-reduced", reducedMotion);
  }, [reducedMotion]);

  useEffect(() => {
    cursorRef.current = state.cursor;
  }, [state.cursor]);

  const pulseSnow = useCallback(
    (transition: string) => {
      if (reducedMotion) return;
      if (transition !== "channel-switch" && transition !== "vhs-tracking") return;
      setSnowBurst((n) => n + 1);
      if (snowTimerRef.current !== null) window.clearTimeout(snowTimerRef.current);
      snowTimerRef.current = window.setTimeout(() => {
        snowTimerRef.current = null;
        setSnowBurst(0);
      }, 220);
    },
    [reducedMotion],
  );

  const resetOverlaysAndScroll = useCallback(() => {
    setSourceOpen(false);
    if (termsDetailsRef.current?.open) termsDetailsRef.current.open = false;
    if (window.scrollY > 0) window.scrollTo(0, 0);
  }, []);

  const goNext = useCallback(() => {
    lastSwitchAtRef.current = performance.now();
    setRetryCount(0);
    setHasInteracted(true);
    resetOverlaysAndScroll();
    setState((prev) => {
      const next = stepNextChannel(prev, BROADCAST_COLLECTION, Math.floor(Math.random() * 1e9));
      pulseSnow(next.transition);
      return next;
    });
  }, [pulseSnow, resetOverlaysAndScroll]);

  const goPrev = useCallback(() => {
    if (cursorRef.current <= 0) return;
    lastSwitchAtRef.current = performance.now();
    setRetryCount(0);
    setHasInteracted(true);
    resetOverlaysAndScroll();
    setState((prev) => {
      if (prev.cursor <= 0) return prev;
      const next = stepPreviousChannel(prev);
      pulseSnow(next.transition);
      return next;
    });
  }, [pulseSnow, resetOverlaysAndScroll]);

  const guardedNext = useCallback(() => {
    if (performance.now() - lastSwitchAtRef.current < SWITCH_COOLDOWN_MS) return;
    goNext();
  }, [goNext]);

  const guardedPrev = useCallback(() => {
    if (performance.now() - lastSwitchAtRef.current < SWITCH_COOLDOWN_MS) return;
    goPrev();
  }, [goPrev]);

  // Keyboard navigation + Escape to close discreet popovers
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSourceOpen(false);
        if (termsDetailsRef.current?.open) termsDetailsRef.current.open = false;
        return;
      }
      const target = event.target instanceof Element ? event.target : null;
      if (target?.closest("input, textarea, select, [contenteditable]")) return;
      if (event.key === "ArrowRight" || event.key === "ArrowDown" || event.key === "PageDown") {
        event.preventDefault();
        goNext();
      } else if (event.key === "ArrowLeft" || event.key === "ArrowUp" || event.key === "PageUp") {
        event.preventDefault();
        goPrev();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [goNext, goPrev]);

  // Gesture-locked wheel scrolling (1 deliberate scroll gesture = 1 quotation)
  useEffect(() => {
    const onWheel = (event: WheelEvent) => {
      if (event.ctrlKey) return;
      const target = event.target instanceof Element ? event.target : null;
      if (target?.closest(SCROLL_IGNORE_SELECTOR)) return;

      const scale =
        event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? window.innerHeight : 1;
      const raw =
        Math.abs(event.deltaY) >= Math.abs(event.deltaX) ? event.deltaY : event.deltaX;
      const delta = raw * scale;
      if (Math.abs(delta) < 1) return;

      const dir = delta > 0 ? 1 : -1;
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (maxScroll > 2) {
        const atBottom = window.scrollY >= maxScroll - 2;
        const atTop = window.scrollY <= 2;
        if ((dir > 0 && !atBottom) || (dir < 0 && !atTop)) {
          return;
        }
      }

      event.preventDefault();

      const lock = wheelLockRef.current;
      const now = performance.now();
      const gap = now - lock.lastTime;
      lock.lastTime = now;

      if (lock.unlockTimer !== null) window.clearTimeout(lock.unlockTimer);
      lock.unlockTimer = window.setTimeout(() => {
        lock.locked = false;
        lock.accum = 0;
        lock.lastDir = 0;
        lock.unlockTimer = null;
      }, WHEEL_IDLE_MS);

      // Permit a deliberate opposite-direction push after a short pause
      if (lock.locked && dir !== lock.lastDir && Math.abs(delta) >= WHEEL_THRESHOLD && gap > 80) {
        lock.locked = false;
        lock.accum = 0;
      }

      if (lock.locked) return;

      if (dir !== lock.lastDir) {
        lock.accum = 0;
        lock.lastDir = dir;
      }
      lock.accum += Math.abs(delta);
      if (lock.accum < WHEEL_THRESHOLD) return;

      lock.locked = true;
      lock.accum = 0;
      lock.lastDir = dir;
      if (dir > 0) guardedNext();
      else guardedPrev();
    };

    window.addEventListener("wheel", onWheel, { passive: false });
    return () => window.removeEventListener("wheel", onWheel);
  }, [guardedNext, guardedPrev]);

  const currentIdx = state.history[state.cursor] ?? 0;
  const item = BROADCAST_COLLECTION[currentIdx];
  const artKind = item ? THEME_ART[item.theme] : null;
  const legalTarget = legalNoticeSlug ? LEGAL_DEEP_LINK_MAP[legalNoticeSlug] : null;
  const retryMessage = retryCount > 0 ? RETRY_LINES[(retryCount - 1) % RETRY_LINES.length] : "";
  const txClass = !reducedMotion && state.turn > 0 ? `tv-tx-${state.transition}` : "";

  const isHumor = item?.type === "humor";
  const isBumper = item?.theme === "intermission_404";
  const textClass = isHumor
    ? "tv-quote tv-humor"
    : item && item.text.length > 120
      ? "tv-quote tv-compact"
      : "tv-quote";

  const handleMainClick = (event: React.MouseEvent<HTMLElement>) => {
    if (performance.now() < suppressClickUntilRef.current) return;
    const target = event.target as HTMLElement | null;
    if (target?.closest(INTERACTIVE_SELECTOR)) return;

    const selection = window.getSelection();
    if (selection && selection.toString().length > 0) return;

    if (sourceOpen || termsDetailsRef.current?.open) {
      setSourceOpen(false);
      if (termsDetailsRef.current?.open) termsDetailsRef.current.open = false;
      return;
    }

    guardedNext();
  };

  const handleMainTouchStart = (event: React.TouchEvent<HTMLElement>) => {
    if (event.touches.length !== 1) {
      touchStartRef.current = null;
      return;
    }
    const target = event.target as HTMLElement | null;
    if (target?.closest(INTERACTIVE_SELECTOR)) {
      touchStartRef.current = null;
      return;
    }
    const touch = event.touches[0];
    if (touch) {
      touchStartRef.current = { x: touch.clientX, y: touch.clientY, scrollY: window.scrollY };
    }
  };

  const handleMainTouchEnd = (event: React.TouchEvent<HTMLElement>) => {
    const start = touchStartRef.current;
    const end = event.changedTouches[0];
    touchStartRef.current = null;
    if (!start || !end) return;

    const dx = end.clientX - start.x;
    const dy = end.clientY - start.y;
    const absX = Math.abs(dx);
    const absY = Math.abs(dy);

    if (absX > SWIPE_THRESHOLD_PX && absX > absY * 1.2) {
      suppressClickUntilRef.current = performance.now() + 450;
      if (dx < 0) guardedNext();
      else guardedPrev();
      return;
    }

    if (absY > SWIPE_THRESHOLD_PX && absY > absX * 1.2) {
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (maxScroll > 2) {
        const atBottom = start.scrollY >= maxScroll - 4 && window.scrollY >= maxScroll - 4;
        const atTop = start.scrollY <= 4 && window.scrollY <= 4;
        if ((dy < 0 && !atBottom) || (dy > 0 && !atTop)) return;
      }
      suppressClickUntilRef.current = performance.now() + 450;
      if (dy < 0) guardedNext();
      else guardedPrev();
    }
  };

  return (
    <div className="tv-shell">
      <div className="tv-crt-boot" aria-hidden="true">
        <div className="tv-crt-boot-line" />
      </div>
      <div className="tv-crt-glass" aria-hidden="true" />
      <div className="tv-film-grain" aria-hidden="true" />
      {snowBurst > 0 && <div className="tv-fx-snow" aria-hidden="true" />}

      {/* Minimal branding only */}
      <header className="tv-header">
        <div className="tv-brand">
          <span className="tv-led" aria-hidden="true" />
          <span className="tv-brand-name">wpggLabs</span>
        </div>
      </header>

      {/* Entire main visual area is interactive */}
      <main
        className="tv-main"
        aria-live="polite"
        onClick={handleMainClick}
        onTouchStart={handleMainTouchStart}
        onTouchEnd={handleMainTouchEnd}
      >
        {item && (
          <article
            key={`${state.turn}-${item.id}`}
            className={`tv-frame ${txClass}`}
            data-quote-id={item.id}
            data-quote-type={item.type}
            data-transition={state.transition}
          >
            {isBumper ? (
              <div className="tv-bumper">
                <p className="tv-error-tag">{item.code ?? "ERROR 404"}</p>
                <h1 className="tv-quote">{item.text}</h1>
                <p className="tv-bumper-sub">{item.subtext ?? "Continue anyway."}</p>
                <button
                  type="button"
                  className="tv-retry-btn"
                  onClick={() => setRetryCount((count) => count + 1)}
                >
                  Retry
                </button>
                {retryMessage && (
                  <p className="tv-retry-msg" aria-live="polite">
                    {retryMessage}
                  </p>
                )}
              </div>
            ) : (
              <div className="tv-content">
                {artKind && (
                  <div className="tv-art">
                    <BroadcastArt kind={artKind} />
                  </div>
                )}
                <blockquote className={textClass}>{item.text}</blockquote>
                {item.subtext && <p className="tv-subtext">{item.subtext}</p>}
                <Attribution
                  item={item}
                  sourceOpen={sourceOpen}
                  onToggleSource={() => setSourceOpen((open) => !open)}
                />
              </div>
            )}
          </article>
        )}

        <p className={`tv-hint${hasInteracted ? " tv-hint-hidden" : ""}`} aria-hidden="true">
          scroll · tap
        </p>
      </main>

      {legalTarget && (
        <div className="tv-legal-banner" role="status">
          <span>{legalTarget.name}:</span>
          <AppLink href={legalTarget.privacyHref}>Privacy</AppLink>
          <AppLink href={legalTarget.termsHref}>Terms</AppLink>
          <button type="button" onClick={() => setLegalNoticeSlug(null)}>
            Dismiss
          </button>
        </div>
      )}

      {/* Permanent minimal bottom links + discreet legal access */}
      <footer className="tv-footer">
        <nav className="tv-ext-links" aria-label="External links">
          {PUBLIC_LINKS.map((link, index) => (
            <span key={link.href} className="tv-ext-item">
              {index > 0 && (
                <span className="tv-ext-sep" aria-hidden="true">
                  ·
                </span>
              )}
              <a href={link.href} target="_blank" rel="noopener noreferrer">
                {link.label} ↗
              </a>
            </span>
          ))}
        </nav>
        <div className="tv-legal-links">
          <AppLink href="/privacy">Privacy</AppLink>
          <details className="tv-terms-details" ref={termsDetailsRef}>
            <summary>Terms</summary>
            <div className="tv-terms-pop">
              {LEGAL_TERMS_LINKS.map((entry) => (
                <AppLink key={entry.href} href={entry.href}>
                  {entry.label}
                </AppLink>
              ))}
            </div>
          </details>
        </div>
      </footer>
    </div>
  );
}
