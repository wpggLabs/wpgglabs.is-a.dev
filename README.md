# wpggLabs.is-a.dev — Somewhere on the Internet

**wpggLabs.is-a.dev** is a single-screen retro television broadcast showing one philosophical quotation, observation, or dry internet joke at a time from a curated, copyright-audited local collection of 88 entries.

- **Production:** https://wpgglabs.is-a.dev
- **Repository:** Public GitHub repository (`wpggLabs/wpgglabs.is-a.dev`)
- **Identity:** Anonymous corner of the internet (`wpggLabs` only — no biography, location, contact email, analytics, cookies, or tracking)
- **Status:** Maintenance-only

## Experience & Interaction

- **One viewport:** Fits inside a single desktop or mobile viewport under normal conditions while allowing natural scrolling when content exceeds the viewport for accessibility.
- **Scroll, click, tap, or keyboard:**
  - Mouse wheel or trackpad down advances one quotation; up returns to the previous quotation. A gesture latch prevents trackpad momentum from skipping entries.
  - Clicking or tapping the main stage advances one quotation while ignoring links, buttons, popovers, text selections, and footer elements.
  - Vertical and horizontal swipes work on touch screens with synthetic-click suppression.
  - Keyboard arrows (`ArrowRight`/`ArrowDown`/`PageDown` and `ArrowLeft`/`ArrowUp`/`PageUp`) replay exact backward and forward history. `Escape` closes open popovers.
- **No auto-cycling:** Entries never change while a visitor is reading.
- **Minimal presentation:** Direct public-domain quotes display the text, optional inline SVG artwork, and author; paraphrases append `(paraphrase)`. A discreet `i` toggle reveals full source, work, year, classification, translator, and tradition metadata.
- **Permanent footer:** `GigLocale` (`https://giglocale.com`), `GitHub` (`https://github.com/wpggLabs`), and `X` (`https://x.com/wpggx`), plus discreet access to `Privacy` and `Terms`.

## Technology Stack

- **Framework:** Next.js 16 (App Router), React 19, TypeScript (strict)
- **Styling & Graphics:** Tailwind CSS v4, custom CSS tokens & CRT transitions, original inline SVG graphics
- **Typography:** Self-hosted via `next/font/google` (`Newsreader`, `Space Grotesk`, `IBM Plex Mono`)
- **Testing & Quality:** ESLint, TypeScript (`--noUnusedLocals --noUnusedParameters`), Vitest, Playwright
- **Runtime footprint:** Zero external runtime APIs, zero third-party browser requests, zero extra UI/animation packages

## Repository Structure

```text
.github/workflows/ci.yml   Audit, lint, typecheck, unit tests, static export & Playwright E2E
next.config.ts             Canonical server headers/CSP and optional EXPORT_STATIC=1 target
scripts/
  build-static.mjs         Prefixed /wpgglabs.is-a.dev static-export test fixture builder
  serve-static.mjs         Local HTTP server for Playwright static-export verification
src/
  app/
    layout.tsx             Self-hosted fonts, metadata, anonymous WebSite JSON-LD, static CSP meta
    page.tsx               Renders <BroadcastExperience /> + <noscript> fallback
    globals.css            Single-screen TV layout, CRT textures, 8 brief transition animations
    tokens.css             Monochrome + muted analog color tokens and typography scales
    opengraph-image.tsx    Static 1200×630 social preview card
    not-found.tsx          404 broadcast card
    robots.ts              Canonical allow / preview disallow
    sitemap.ts             Home, /privacy, /privacy/[slug], and /terms/*
    privacy/               Preserved app privacy policy routes
    terms/                 Preserved app terms routes
  components/
    broadcast/             BroadcastExperience.tsx (TV shell & gestures) + BroadcastArt.tsx (SVG)
    legal/, privacy/, ui/  Shared legal document shells and Container primitive
  config/site.ts           Canonical URL, footer links, legal route map & deep-link map
  content/privacy/         Per-app privacy policy content (synchronized from source apps)
  context/                 DeploymentContext.tsx (basePath handling for static exports)
  data/
    quotes.ts              88-entry audited collection + copyright/source metadata
    quotes.test.ts         Collection integrity, copyright, and non-repeat deck tests
    legal-content.ts       Terms content for QuickReceipt, FinishDose, and DriverWatch NYC
  lib/
    broadcast.ts           Seeded shuffle deck, cycle non-repeat logic, exact history
    privacy.ts             Privacy policy loader
    site-url.ts            Canonical vs. preview URL resolution
    cn.ts                  Classname helper
tests/e2e/broadcast.spec.ts Single-screen UI, gestures, momentum, anonymity, legal routes
```

## Local Development & Verification

```bash
npm install
npm run dev
```

Open http://localhost:3000. Verification scripts:

```bash
npm audit --audit-level=low   # Dependency security audit
npm run lint                  # ESLint
npm run typecheck             # Strict TypeScript
npm test                      # Vitest unit tests
npm run build                 # Canonical Next.js build (Vercel target)
npm run build:static          # Prefixed /wpgglabs.is-a.dev static export (CI fixture)
npm run test:e2e              # Static export + Playwright E2E checks
npm run verify                # lint + typecheck + test + build
```

For a root-path static export (`out/` with no prefix):

```bash
EXPORT_STATIC=1 NEXT_PUBLIC_SITE_URL=https://wpgglabs.is-a.dev npm run build
```

## Quotation Maintenance & Copyright Policy

All 88 entries live locally in `src/data/quotes.ts` (zero external quotation APIs, zero runtime AI generation):

- **`quote` (46):** Verified US public-domain texts or pre-1931 English translations (`public_domain_us`), recording author, work, year, translator when applicable, and HTTPS source URL.
- **`paraphrase` (22):** Original paraphrases of documented ideas by post-1930 thinkers (`original_paraphrase`), marked `(paraphrase)` on screen.
- **`observation` (8) & `humor` (12):** Original `wpggLabs` notes and dry internet humor (`original_wpgglabs`).

When updating entries, keep `src/data/quotes.test.ts` green (checks unique IDs/texts, required source/copyright metadata, banned misattributions, full 88-entry non-repeat cycle, and exact history replay).

## Privacy & Accessibility

- Zero analytics, tracking pixels, cookies, `localStorage`, or `sessionStorage`.
- Zero runtime third-party browser requests (`connect-src 'self'`, `font-src 'self'`).
- Minimal `WebSite` JSON-LD with no personal name, address, location, or email.
- Legacy `?project=<slug>` deep links expose only safe links to public `Privacy` and `Terms` routes (`quickreceipt`, `finishdose`, `driverwatch-nyc`).
- Full keyboard navigation, polite live region updates, `prefers-reduced-motion` support (`?static=1` also forces static mode), and background-tab pause for idle LED/blink animations.
- Legal routes (`/privacy`, `/privacy/{quickreceipt,finishdose,driverwatch-nyc}`, `/terms/{quickreceipt,finishdose,driverwatch-nyc}`) must be synchronized from each app's authoritative policy source first.

## Deployment & CI

- **Canonical hosting:** Vercel deploys automatically from `main` via `npm run build`, serving security headers and CSP defined in `next.config.ts`.
- **CI validation:** `.github/workflows/ci.yml` runs `npm audit --audit-level=low`, `lint`, `typecheck`, `test`, prefixed static export, and Playwright E2E on pushes, pull requests to `main`, and a monthly audit schedule.
- **No GitHub Pages deploy:** Pages is not published; the prefixed static export is retained solely as a CI regression fixture.

## Maintenance & Rollback

- **Instant production rollback (no Git change):** Promote the previous healthy Production deployment in the Vercel dashboard (e.g., `f3a29e0`, deployment `5713487491`).
- **Safe Git rollback on `main`:**

```bash
git checkout main
git revert -m 1 13a5a83
git push origin main
```

- **Local baseline checkpoint:** `checkpoint/neon-city-baseline` (`f3a29e0`) preserves the previous design locally. Do not rewrite public Git history or force-push without explicit approval.
