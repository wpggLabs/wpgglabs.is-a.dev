# The city — how it is built

Reference notes for changing the scene without breaking it.

---

## 1. Scene layout

Everything lives inside `.city-stage`: a fixed 16:9 box sized
`min(100vw, 100dvh × 16/9)`, centred and letterboxed. It is a container-query
container, and all scene typography is sized in `cqw` against it, so every
desktop width is the same composition at a different scale rather than a
different layout. The page itself never scrolls — the viewport is `position:
fixed`, so there is no document flow to scroll.

```
┌──────────────────────────────────────────────────────────────┐
│ ▶▶ activity ticker                            LAB STATUS     │ 0–4.6%
├────────┬────────────────────────────────────┬────────────────┤
│ DIRECT │                                    │  SOUND         │
│ ORY    │        ┌──────────────┐            │  MOTION        │
│ (nav)  │        │  WPGG LABS   │            │  GUIDE         │  ← gutters
│        │        └──────────────┘            │  INDEX         │    0–8.5%
│ ┌────┐ │        ┌──────────────┐            │        ┌────┐  │    and
│ │ L1 │ │        │  FEATURED    │            │        │ R1 │  │    91.5–100%
│ ├────┤ │        └──────────────┘            │        ├────┤  │
│ │ L2 │ │   sign-1              sign-3       │        │ R2 │  │
│ ├────┤ │            ·  ·  ·  ·              │        ├────┤  │
│ │ L3 │ │         vanishing point            │        │ R3 │  │  ← y 46%
│ ├────┤ │   sign-2              sign-4       │        │ R4 │  │
│ │ L4 │ │                                    │        │ R5 │  │
│ ├────┤ │            [visitor]               │        │ R6 │  │
│ │ L5 │ │                                    │        └────┘  │
│ └────┘ │                                    │                │
│ ☎  ✉   │           wet road                 │      newsstand │
├────────┴────────────────────────────────────┴────────────────┤
│ ▶▶ CITY DESK  [Lab][Tech][NYC][GitHub]  headlines…  ALL NEWS │ 94.8–100%
└──────────────────────────────────────────────────────────────┘
```

The two side gutters are reserved: the street directory sits in the left one and
the control cluster in the right one, and the walls are inset past them. Nothing
important ever competes with a billboard for the same pixels.

### The perspective

Two real rotated planes:

```css
.wall-left  { left: 8.5%;  transform-origin: left center;  transform: rotateY(22deg); }
.wall-right { right: 8.5%; transform-origin: right center; transform: rotateY(-22deg); }
.city-stage { perspective: 1500px; perspective-origin: 50% 46%; }
```

Because `perspective-origin` sits on the vanishing point, CSS converges the
walls — and everything positioned on them — correctly and for free. There is no
per-billboard maths. 22° is a deliberate compromise: enough to read as a street,
gentle enough that billboard text stays legible.

`depth` in the layout config does **not** produce the perspective. It only
drives atmospheric haze and stacking, the two things CSS perspective cannot do.

### Billboard zones

Defined in `src/config/city.ts` as `CITY_LAYOUT`. `x` is distance from the
wall's *outer* edge for both walls, so the sides stay symmetrical.

| Zone | Wall | Used for |
| --- | --- | --- |
| `hero` | centre | Identity sign + rotating featured project |
| `left-1` … `left-5` | left | Products |
| `right-1` … `right-6` | right | Platforms, systems, automation |
| `sign-1` … `sign-4` | both, further down | Experiments (desktop only) |
| `directory` | — | Directory only, never rendered on a wall |

Board heights are fixed by clamping taglines to one line — that is what lets the
columns sit at a fixed rhythm without colliding. If you make boards taller,
increase the `y` spacing to match, and re-check with the overlap assertion in
the test notes below.

Roughly a quarter of the visible signs are interactive. The rest are decorative
(`PerspectiveWall`), never clickable, and carry generic city copy so the
clickable ones stay obvious.

---

## 2. The event scheduler

`src/components/city/SceneEventSystem.tsx`. Cadences live in `EVENT_CADENCE`.

| Event | Interval | Major |
| --- | --- | --- |
| taxi | 8–20 s | no |
| van | 12–26 s | no |
| bus | 18–40 s | no |
| steam | 20–50 s | no |
| marquee | 45–90 s | no |
| plane | 90–180 s | **yes** |
| helicopter | 110–210 s | **yes** |
| siren | 150–300 s | **yes** |

Vehicle events are scheduled only on the procedural stage. The photographic
plate already contains traffic, so overlaying vector vehicles there is both
visually inconsistent and unnecessary work. Lighting, weather, steam and major
atmospheric events remain available on both stages.

Rules the scheduler enforces:

- **One major at a time.** A major event sets a flag cleared only when it ends.
- **Nothing dramatic immediately** — majors are suppressed for the first 42 s
  (`FIRST_MAJOR_EVENT_DELAY_MS`) so the visitor can look around.
- **Never the same event twice running.**
- **Queue capped** at 6 concurrent events.
- **Timers torn down** whenever ambient motion stops — hidden tab, open drawer,
  reduced/still motion, or unmount. The cleanup also empties the stage, so
  nothing accumulates and no timer leaks.

Ambient motion is gated by one derived value, `ambientActive` in
`ScenePreferencesContext`:

```
visible && motion === "full" && no drawer open && viewport !== "mobile"
```

Siren events are light on buildings and nothing more — no crashes, no weapons,
no depicted danger.

---

## 3. Data flow

```
                    ┌───────────────────────────────┐
                    │ src/config/projects.ts        │  ← hand-curated, the
                    │   publicRepository: allowlist │    source of truth
                    └───────────────┬───────────────┘
                                    │
              ┌─────────────────────┴──────────────────────┐
              ▼                                            ▼
  lib/github.ts (server-only)                    lib/news.ts (server-only)
  fetches ONLY allowlisted repos                 RSS/Atom, per-feed timeout
  by name · hourly ISR                           15-min cache · independent
  fallback: data/github-fallback.json            fallback: data/news-fallback.json
              │                                            │
              └─────────────► lib/project-data.ts ◄────────┘
                                    │
                         getCityData() → ProjectView[]
                                    │
                        app/page.tsx (server component)
                         └── CityViewport (client boundary, server-rendered)
                              ├── SemanticProjectList  (text equivalent, always in DOM)
                              └── CityScene / MobileScene
```

Client components may only `import type` from `lib/project-data.ts`. Both
`github.ts` and `news.ts` throw on import in the browser — that guard is what
caught `relativeTime` being pulled into the client bundle during development,
which is why it now lives in `lib/time.ts`.

---

## 4. Public / private safeguards

The important one, restated because it is easy to undo by accident:

`src/lib/github.ts` requests repositories **by name from the allowlist**. It
never calls `/user/repos` or `/users/:u/repos`. That is deliberate — listing the
account and filtering afterwards means one bad filter leaks private repository
names, descriptions or commit messages. Fetching by name means private data
never enters the process at all.

If you change `github.ts`, keep that property. A token must never widen what is
requested.

A private project renders exactly the fields written by hand in
`projects.ts` — no `live` block, no repository link — and its drawer says so in
plain language rather than leaving a suspicious gap.

---

## 5. Accessibility design

- **Billboards are `<button>`s** with an `aria-label` of `View <name> — <tagline>`,
  real text inside, and a visible focus ring.
- **Drawers** (`components/panels/Drawer.tsx`) implement the modal contract:
  `role="dialog"`, `aria-modal`, focus moved in on open and returned to the
  triggering element on close, Tab trapped, Escape closes, and the complete
  background — stage plus semantic navigation — marked `inert` so assistive tech
  cannot wander behind the panel.
- **`SemanticProjectList`** is the text equivalent of the entire city: every
  project with name, tagline, description, status, stack and links, plus contact
  details, as ordinary HTML. It is compact until targeted or focused, then
  expands into a visible scrollable reading surface. This preserves the
  no-JavaScript and screen-reader fallback without invisible keyboard stops.
- **News tabs** use roving `tabIndex`, arrow/Home/End keyboard navigation,
  `aria-controls`, and labelled tab panels.
- **Motion**: `prefers-reduced-motion` seeds the control; an explicit choice
  wins and persists. Still mode swaps scrolling tickers for stepped ones so
  information keeps updating.
- **Contrast**: body copy is `--ink` (#f2f5ff) on near-black — around 18:1.
  Colour is decoration; status is always spelled out in words next to its dot.
- **Flicker** is slow, rare, applied only to decorative signage, and never to
  anything you need to read.

---

## 6. Performance decisions

| Decision | Why |
| --- | --- |
| One shared rAF loop (`useSceneClock`) | A page with four independent loops cannot be stopped reliably. Subscribers leave, loop stops. |
| DPR capped at 1.5 | A 3× display would otherwise cost 9× the canvas pixels for rain nobody can resolve. |
| Fog sprite pre-rendered once | Radial gradients are expensive per-frame; `drawImage` is not. |
| Automatic particle shedding | After ~90 long frames the drop count drops 30%. Degrades quietly instead of stuttering. |
| CSS-only traffic and pedestrians | Transform-only animation, compositor-side, zero JS per frame. |
| Full-width mover tracks | Percentage transforms resolve against the stage, not the 2%-wide element. |
| 292 KB WebP plate with HTML overlays | Cinematic realism without baking project copy or interaction into a large raster. |
| Vector traffic gated off on the plate | Avoids duplicate photographed/cartoon vehicles and unnecessary timers. |
| `contain: layout paint style` | Stops scene work invalidating the rest of the page. |

---

## 7. How to…

### …add a project

1. Add an entry to `src/config/projects.ts`.
2. Give it a free `billboardZone`, or `directory` to keep it out of the scene.
3. `publicRepository: true` **only** if the repository is genuinely public — and
   then add `repository`.
4. `homepage` only if you have checked it returns 200.

Nothing else needs editing. The scene, the directory, the semantic list and the
deep link all read from that one file.

### …add a news feed

Add an object to `FEED_SOURCES` in `src/config/news-sources.ts`. That is the
whole change — the pipeline does not know the names of individual publications.
Refresh the committed fallback occasionally so it does not go stale.

### …replace city assets safely

The environment is drawn in code, so "replacing assets" means editing
components, not swapping files:

- Skyline, sky, glow, vignette → `CityEnvironment.tsx` (seeded — change the seed
  numbers to reshuffle the buildings deterministically)
- Road, kerbs, reflections → `WetRoad.tsx`
- Vehicles → `TrafficSystem.tsx`
- Pedestrians → `PedestrianSystem.tsx`
- Street furniture → `Newsstand.tsx`, `PhoneBooth.tsx`, `CityMailbox.tsx`
- Decorative signage → `PerspectiveWall.tsx`

Keep the generators seeded (`src/lib/deterministic.ts`) — `Math.random()` at
render time causes hydration mismatches.

If you introduce a real image or audio file, record it in
`public/city/ASSET_LICENSES.md` and check it against the trademark list there.

---

## 8. Verifying a change

The repository has two durable verification layers:

```bash
npm test          # deterministic unit/invariant tests with Vitest
npm run test:e2e  # static export plus Chromium deployment checks
npm run verify    # lint, strict typecheck, unit tests, normal server build
```

The workflow runs all of them, plus `npm audit`, on pull requests and on
`main`. Its static artifact is no longer published — this repository is
private, so GitHub Pages is unavailable and the export is built purely as a
test fixture. Vercel deploys the standard Next.js server build from `main` to
the canonical domain, and is the only deployment. The browser suite currently
locks down hydration with a shifted client clock,
base-path links, semantic-list focus visibility, modal inert/focus
restoration, roving news tabs, legal routes/sitemap entries, and document sizing
at the production viewport classes.

Checks still worth repeating or adding when scene geometry changes are:

- **No billboard overlaps** — collect `.billboard` bounding boxes and assert no
  pair overlaps by more than ~18px in both axes.
- **The page does not scroll** — `documentElement.scrollHeight <= innerHeight`
  at 1920×1080, 1600×900, 1366×768 and 1024×768.
- **Drawer contract** — click a billboard, assert focus lands inside, press
  Escape, assert focus returns to that billboard.
- **Private projects** — assert no `github.com` link appears in their drawer.
- **Motion** — with `prefers-reduced-motion: reduce` emulated and localStorage
  cleared, assert `.city-stage[data-motion="reduced"]`.
