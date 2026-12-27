# wpggLabs.is-a.dev — Somewhere on the Internet

**wpggLabs.is-a.dev** is a single-screen retro television broadcast showing one philosophical quotation, observation, or dry internet joke at a time from a curated, copyright-audited local collection of 88 entries.

- **Production:** https://wpgglabs.is-a.dev
- **Identity:** Anonymous public corner of the internet (`wpggLabs` only — no biography, location, contact email, analytics, cookies, or tracking).
- **Status:** Maintenance-only.
- **Rollback baseline:** Local branch `checkpoint/neon-city-baseline` (`f3a29e0`) preserves the previous Neon City design and documentation.

## Experience & Interaction

- **One viewport:** Fits inside a single desktop or mobile viewport under normal conditions while allowing natural scrolling when content exceeds the viewport for accessibility.
- **Scroll, click, tap, or keyboard:**
  - Mouse wheel / trackpad down advances one quotation; up returns to the previous quotation. A gesture latch prevents trackpad momentum from skipping entries.
  - Clicking or tapping the main stage advances one quotation while ignoring links, buttons, popovers, text selections, and footer elements.
  - Vertical and horizontal swipes work on touch screens with synthetic-click suppression.
  - Keyboard arrows (`ArrowRight`/`ArrowDown`/`PageDown` and `ArrowLeft`/`ArrowUp`/`PageUp`) replay exact backward and forward history. `Escape` closes open popovers.
- **No auto-cycling:** Entries never change while a visitor is reading.
- **Minimal presentation:** Direct public-domain quotes display the text, optional inline SVG artwork, and author; paraphrases append `(paraphrase)`. A discreet `i` toggle reveals full source, work, year, classification, translator, and tradition metadata without cluttering the stage.
- **Permanent footer:** `GigLocale` (`https://giglocale.com`), `GitHub` (`https://github.com/wpggLabs`), and `X` (`https://x.com/wpggx`), plus discreet access to `Privacy` and `Terms`.
- **Accessibility & reduced motion:** Self-hosted fonts via `next/font/google` (`Newsreader`, `Space Grotesk`, `IBM Plex Mono`), semantic landmarks, keyboard navigation, polite live region announcements, and full `prefers-reduced-motion` support (`?static=1` also forces static mode). Background tabs pause idle LED/blink animations.

## Local Development & Verification

```bash
npm install
npm run dev
```

Open http://localhost:3000. Scripts:

```bash
npm run lint          # ESLint
npm run typecheck     # Strict TypeScript (--noUnusedLocals --noUnusedParameters)
npm test              # Vitest unit tests
npm run build         # Canonical Next.js build (Vercel target)
npm run build:static  # Prefixed /wpgglabs.is-a.dev static export (CI fixture)
npm run test:e2e      # Builds static export and runs Playwright E2E checks
npm run verify        # lint + typecheck + test + build
```

## Architecture

```text
src/
  app/
    layout.tsx          Self-hosted fonts, metadata, anonymous WebSite JSON-LD, static CSP meta
    page.tsx            Renders <BroadcastExperience /> + readable <noscript> fallback
    globals.css         Single-screen TV layout, CRT textures, 8 brief transition animations
    tokens.css          Monochrome + muted analog color tokens and typography scales
    opengraph-image.tsx Static 1200×630 social preview card
    not-found.tsx       404 broadcast card
    robots.ts           Canonical allow / preview disallow
    sitemap.ts          Home, /privacy, /privacy/[slug], and /terms/*
    privacy/            Preserved app privacy policy routes
    terms/              Preserved app terms routes
  components/
    broadcast/
      BroadcastExperience.tsx  Client TV shell, gesture-locked navigation, popovers, deep links
      BroadcastArt.tsx         Original inline SVG retro graphics
    legal/, privacy/, ui/      Shared legal document shells and primitives
  config/
    site.ts             Canonical URL, public footer links, legal route map & deep-link map
  content/privacy/      Per-app privacy policy content (synchronized from source apps)
  context/
    DeploymentContext.tsx      Handles basePath prefixing for static-export tests
  data/
    quotes.ts           88-entry audited collection (public-domain quotes, paraphrases, notes, humor)
    quotes.test.ts      Collection integrity, copyright classification, and history-deck tests
    legal-content.ts    Terms content for QuickReceipt, FinishDose, and DriverWatch NYC
  lib/
    broadcast.ts        Seeded shuffle deck, cycle non-repeat logic, exact history transitions
    privacy.ts          Privacy policy loader
    site-url.ts         Canonical vs. preview URL resolution
    cn.ts               Classname helper
tests/
  e2e/broadcast.spec.ts Single-screen UI, gestures, momentum, anonymity, legal routes, viewports
scripts/
  build-static.mjs      Static export helper with /wpgglabs.is-a.dev fixture basePath
  serve-static.mjs      Local HTTP server for Playwright static-export verification
```

### Quotation Integrity Policy

All 88 entries live locally in `src/data/quotes.ts` (zero external quotation APIs, zero runtime AI generation):

- **`quote` (46):** Verified US public-domain texts or pre-1931 English translations (`public_domain_us`), recording author, work, year, translator when applicable, and source URL.
- **`paraphrase` (22):** Original paraphrases of documented ideas by post-1930 thinkers (`original_paraphrase`), explicitly marked `(paraphrase)` on screen.
- **`observation` (8) & `humor` (12):** Original `wpggLabs` notes and dry internet humor (`original_wpgglabs`).

### Privacy & Anonymity

- No analytics, tracking pixels, cookies, `localStorage`, or `sessionStorage`.
- Zero runtime third-party browser requests (`connect-src 'self'`, `font-src 'self'`).
- Minimal `WebSite` JSON-LD with no personal name, address, location, or email.
- Legacy `?project=<slug>` deep links surface only safe links to existing public `Privacy` and `Terms` routes (`quickreceipt`, `finishdose`, `driverwatch-nyc`). Unknown slugs show nothing.

### Legal Routes

Preserved routes:

- `/privacy`
- `/privacy/quickreceipt`, `/terms/quickreceipt`
- `/privacy/finishdose`, `/terms/finishdose`
- `/privacy/driverwatch-nyc`, `/terms/driverwatch-nyc`

Synchronize any legal updates from each app's authoritative policy source first.

## Deployment & Security

- **Canonical host:** Vercel deploys automatically from `main` using `npm run build`, preserving security headers and CSP defined in `next.config.ts`.
- **CI validation:** `.github/workflows/ci.yml` runs `npm audit --audit-level=low`, `lint`, `typecheck`, `test`, prefixed `build:static`, and Playwright E2E checks on pushes and pull requests to `main`, plus a monthly dependency audit schedule.
- **No GitHub Pages deploy:** The repository is private; the prefixed `/wpgglabs.is-a.dev` export is built and tested solely as a regression fixture.
- **Security pins:** `overrides` for `postcss` and `sharp` in `package.json` patch transitive dependencies beneath Next.js 16.2.12. Keep them until a newer tested Next.js release resolves them.

## Rollback

To restore the previous Neon City site from the local baseline checkpoint:

```bash
git checkout main
git reset --hard checkpoint/neon-city-baseline   # f3a29e0
# Or revert cleanly on main instead of rewriting history:
git revert <release-commit-sha>
git push origin main
```

For production emergencies without touching Git history, promote the prior production deployment (`f3a29e0`) in the Vercel dashboard.
