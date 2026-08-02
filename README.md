# wpggLabs.is-a.dev — the City of Projects

This repository contains **wpggLabs.is-a.dev**: a single-screen neon city where
each project is a billboard you can walk up to and read. The standard Next.js
build is the canonical Vercel deployment. The prefixed static export is still
built and tested in CI, but it is no longer published anywhere.

It is a portfolio first and a piece of atmosphere second. Every project name,
description, metric, ticker headline and button is real HTML — nothing that
matters is painted into the artwork, and the whole site still works with
JavaScript throttled, canvas unavailable, GitHub down, audio blocked or motion
switched off.

- **Production:** https://wpggLabs.is-a.dev
- **Deep link to a project:** `/?project=commonpact`

### Local development

```bash
npm install
npm run dev
```

Then open http://localhost:3000. Verification and build scripts:

```bash
npm run lint
npm run typecheck
npm test
npm run build
npm run test:e2e
npm run verify
```

`test:e2e` builds the prefixed `/wpgglabs.is-a.dev` static export, starts a local
prefix-aware server, and drives Chromium over the result. The prefix is a test
fixture — it is what keeps the `AppLink` prefix logic and the exported legal
routes under regression cover.

### Environment variables

| Variable | Required | What it does |
| --- | --- | --- |
| `GH_PAT` | No | Raises the GitHub API rate limit. The site builds and runs fine without it, on anonymous requests. `GITHUB_TOKEN` / `GH_TOKEN` are accepted as aliases. |
| `EXPORT_STATIC` | No | Set to `1` for the static-export target, which CI builds and tests but no longer publishes. `npm run build:static` sets this for you. |
| `NEXT_PUBLIC_BASE_PATH` | No | Path prefix for the static export. Used by CI as `/wpgglabs.is-a.dev`; empty on the Vercel deployment. |
| `NEXT_PUBLIC_SITE_URL` | No | URL represented by this build; preview builds use it for canonical metadata and `noindex`. |

There is nothing else to configure. No analytics keys, no CMS, no mail provider,
no third-party API accounts.

> The token **never** widens what is requested. See "How private repositories
> stay private" below.

## Architecture

```
src/
  app/                 routes: home, privacy/[slug], terms/*, robots, sitemap, opengraph-image
  components/
    city/              the scene — environment, walls, billboards, traffic, weather
    controls/          scene controls, street directory, first-visit guide
    panels/            drawers: project, directory, news, about, contact
    ticker/            the two crawls
    accessibility/     skip link + the text equivalent of the scene
    legal/             the shared document shell for privacy and terms
    privacy/           privacy-specific header, layout and sections
    ui/                small shared primitives
  config/              projects.ts · city.ts · news-sources.ts · plate.ts   ← edit these
  content/             per-app privacy policy content
  context/             scene preferences (motion, sound, drawers, viewport)
  hooks/               scene clock, page visibility, persisted preferences
  lib/                 github.ts · news.ts · rss.ts · project-data.ts · audio.ts
                       homography.ts · site-url.ts · sanitize-url.ts · privacy.ts
  data/                lab news + committed GitHub/news fallbacks
  types/               project · city · news
```

### The stage is swappable

The visual environment and the interaction layer are separate. The app can run
its stage two ways:

- **Plate stage** — a cinematic background image whose blank sign faces have
  live HTML perspective-mapped onto them via a homography (`src/lib/homography.ts`).
- **Procedural stage** — the CSS/SVG city, used automatically when no plate
  asset is present.

Either way the signs, weather, tickers, drawers, controls and accessibility
behaviour are identical. Vector traffic and pedestrians only run on the
procedural stage because the plate already contains photographed street life.
Installing a plate is dropping a file into `public/city/environment/`. See
[`docs/PLATE.md`](docs/PLATE.md).

The procedural scene is **2.5D**, not 3D: layered HTML with two real
CSS-perspective walls.
CSS projects the billboards against a shared vanishing point, so a sign halfway
down the street converges on its own with no per-element maths and its text
stays flat enough to read. There is no WebGL, no game engine and no 3D models.

Everything lives inside a fixed 16:9 stage that scales to the viewport and
letterboxes on odd aspect ratios. All typography is sized in container-query
units against that stage, so 1366×768 and 2560×1440 are the same composition at
different sizes rather than different layouts.

### How private repositories stay private

Most of the projects in this city are built in private repositories, so this got
designed defensively rather than filtered after the fact:

1. `src/config/projects.ts` marks each project `publicRepository: true | false`.
   That flag is an **allowlist**, not a hint.
2. `src/lib/github.ts` fetches repositories **by name, from that allowlist** —
   it never lists the account. Private repository names, descriptions, commits
   and statistics therefore never enter the process, so there is no filtering
   step that can be got wrong later.
3. A repository that has since been flipped to private is dropped even if it is
   still on the allowlist.
4. Only allowlisted projects receive a `live` block in the payload sent to the
   browser. A private project ships exactly the hand-written fields in the
   config and nothing else, and its drawer says so in plain language.
5. `github.ts` and `news.ts` both throw if they are ever imported into a client
   component, so the boundary fails loudly at runtime rather than silently
   leaking into a bundle.

`GH_PAT` only raises the rate limit. It does not change which endpoints are
called.

### GitHub synchronisation

Public repository metadata (description, language, topics, stars, forks, last
push, latest release, plus a couple of cleaned commit subjects for the ticker)
is fetched server-side and cached with hourly ISR. Dependency-bot and merge
commits are filtered out of the ticker, and entries are truncated and
de-duplicated.

If GitHub is unreachable, `src/data/github-fallback.json` is served instead. The
project directory then says so, with the date of the last good sync — the city
never renders empty or throws an error page at a visitor.

### News

`src/config/news-sources.ts` is the whole configuration. Add or remove a feed
there and nothing else needs to change:

```ts
{ name: "Ars Technica", url: "https://…", category: "technology", take: 6 }
```

- Feeds are RSS/Atom, fetched **server-side only** and cached for 15 minutes —
  the visitor's browser never contacts a publisher.
- Each feed has its own timeout and fails independently; a dead source hides
  itself and the newsstand carries on.
- Each response is streamed through a 512 KB hard limit, even when the remote
  server omits or lies about `Content-Length`.
- Only headline, source, timestamp and link are used. Article bodies are never
  fetched or stored. Timestamps that don't parse are omitted rather than invented.
- External URLs must be `https:` and are sanitised before rendering.
- Parsing uses a ~120-line reader in `src/lib/rss.ts` rather than an XML
  dependency.
- If every feed fails, `src/data/news-fallback.json` is used. The lab tab is
  local data, so it is never empty either way.

Lab updates are hand-written in `src/data/lab-news.ts`, newest first.

### Privacy and terms sources

The legal routes are publication copies of the current app-specific sources,
not generic templates:

- QuickReceipt privacy and terms follow the release-critical
  `artifacts/quickreceiptpro/constants/legalPolicy.js` source in the
  QuickReceipt repository (effective July 16, 2026). Its primary policy and
  terms remain at `quick-receipt.com`.
- FinishDose privacy follows its native repository's `public/privacy.html` and
  `docs/PRIVACY.md` release facts (updated July 22, 2026).
- DriverWatch NYC privacy follows
  `src/constants/privacyPolicyContent.json` in the app repository (effective
  May 20, 2026); its terms preserve the product's conservative public-data and
  no-driving-eligibility boundaries.

When any app changes storage, permissions, providers, purchases, deletion,
backup behavior, or legal boundaries, update that app's authoritative source
first and then synchronize this site. The route tests assert the most critical
dates and disclosures so a generic policy cannot silently replace them again.

### Adding a project

Add an entry to `src/config/projects.ts` and give it a free `billboardZone` from
`src/config/city.ts`. Zones map to coordinates; nothing else needs touching. Set
`publicRepository: true` and a `repository` URL only if the repo really is
public, and only give `homepage` a URL you have actually checked returns 200 —
several older GitHub Pages links died when their repos went private, and a
billboard pointing at a 404 is worse than one pointing nowhere.

### Sound

Synthesised, not sampled. `src/lib/audio.ts` builds rain, traffic rumble and
room tone from filtered noise, and horns, sirens, aircraft and steam from
oscillators. There are no audio files to download, license or attribute, and
nothing here is passed off as a real recording of a real street.

It starts **muted**. The `AudioContext` is created inside the click that enables
it, layers crossfade rather than jump, a stored "on" preference asks for one
fresh gesture instead of trying to autoplay, a refusal is reported in the UI
rather than swallowed, and audio suspends when the tab goes to the background.
Only a few visible events make a sound.

### Motion

Three modes, in the control cluster: **Full**, **Reduced**, **Still**.

`prefers-reduced-motion` seeds the control; an explicit choice always wins and
persists in `localStorage`. Reduced drops cinematic events and drifting
atmosphere. Still stops everything — and the tickers switch from scrolling to
stepping through entries so the information still updates.

Ambient motion also stands down when the tab is hidden or a drawer is open. The
event scheduler tears its timers down at the same time, so nothing accumulates
behind a background tab.

### Performance

- One `requestAnimationFrame` loop for the whole scene (`useSceneClock`); the
  canvas subscribes rather than starting its own.
- Canvas caps device pixel ratio at 1.5, scales the particle count to the
  viewport, pre-renders the fog sprite once, and sheds particles automatically
  after a sustained run of long frames.
- Traffic and pedestrians are CSS animations on `transform` only — no JS per
  frame, no layout properties animated.
- The preferred cinematic plate is a 292 KB WebP. Its 2.5 MB PNG source remains
  a last-resort fallback but is not requested during a healthy first load; the
  rest of the environment and every interactive sign remain HTML/CSS/canvas.
- `contain: layout paint style` on the stage; movers ride full-width tracks so
  percentage transforms resolve against the stage.

### Accessibility

- The scene is real buttons and links with visible focus, reachable by keyboard.
- Drawers are proper modals: focus moves in, is trapped, returns to the element
  that opened them; Escape closes; the city behind is made `inert`.
- `SemanticProjectList` puts every project — name, tagline, description, status,
  stack and links — in the DOM as an ordinary list, reachable via the skip link.
  The list expands into a visible reading surface whenever it or a child receives
  focus, so keyboard users never encounter clipped focus targets.
- Body copy is near-white on near-black; colour is decoration and never the only
  way information is conveyed. Decorative flicker is slow and rare; nothing
  flashes.
- A street directory (`nav`) reaches every section, so the environment is never
  the only way to navigate.

### Failure behaviour

| If this fails | What happens |
| --- | --- |
| GitHub | Committed snapshot; directory shows the last sync |
| A news feed | That source hides; the rest carry on |
| Every news feed | Committed snapshot; lab news unaffected |
| Canvas | Static CSS rain overlay; all UI works |
| Audio | Control shows "No audio"; nothing else changes |
| JavaScript slow | Server-rendered billboards and the text project list are already there |

### Deployment

The standard `npm run build` deploys to the canonical Vercel project from
`main`, preserving ISR plus the response-header CSP and security headers in
`next.config.ts`.

There is **no GitHub Pages preview**. This repository is private, and Pages is
not available for private repositories on the current plan, so the previous
preview under `/wpggLabs` did not survive the move out of the profile repo.

`.github/workflows/ci.yml` still runs the full gate on pushes and pull
requests — dependency audit, lint, strict type checking, unit tests, the
prefixed static build and the Playwright checks over it — it just does not
publish the result.

To restore the preview: make this repository public, enable Pages with
**GitHub Actions** as the source, then re-add the `configure-pages` and
`upload-pages-artifact` steps and the `deploy` job. The workflow header notes
the same.

The `postcss` and `sharp` entries under `overrides` in `package.json` are
intentional security pins for transitive versions that Next.js 16.2.12 otherwise
locks below their patched releases. Keep them until a tested Next.js release no
longer needs them; CI's full `npm audit` is the removal gate.

### Asset licensing

See [`public/city/ASSET_LICENSES.md`](public/city/ASSET_LICENSES.md). Short
version: the cinematic plate and procedural artwork are original, the audio is
synthesised at runtime, and the typefaces are open-licensed.

### Further reading

[`docs/CITY_EXPERIENCE.md`](docs/CITY_EXPERIENCE.md) — scene map, billboard
zones, the event scheduler, data flow, and how to change the city safely.
