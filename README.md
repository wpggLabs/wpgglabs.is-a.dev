# wpgglabs.is-a.dev

The web mirror of my [GitHub profile](https://github.com/wpggLabs) — same
PowerShell-terminal look, same voice, same live data so it can't go stale. A
Windows Terminal window that types out who I am, then lists whatever I've most
recently pushed.

## How it stays current

The homepage reads from the GitHub API in a Server Component with hourly ISR
(`src/lib/github.ts`):

- **Builds** — the 6 most-recently-pushed public repos, first-clause descriptions.
- **Languages** — aggregated language bytes across every repo, as a bar.
- **Stats** — public / private / stars / language counts.

There is no hand-maintained project list. If the API is rate-limited or down,
it falls back to a committed last-known-good snapshot so the page never renders
empty.

### The token

Set an env var **`GH_PAT`** in the Vercel project (Settings → Environment
Variables). A fine-grained PAT with **Contents: Read** + **Metadata: Read** on
all your repos — or a classic PAT with `repo` scope — lifts the API rate limit
and folds private-repo counts into the stats (never by name). Without it the
build still works on public data. The same token is used by the profile repo.

## Local dev

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # type-check + lint + production build

GH_PAT=<token> npm run build   # to include private counts locally
```

## Stack

Next.js 16 (App Router) · React 19 · TypeScript (strict) · Tailwind v4 ·
Framer Motion · Cascadia Code + Geist. Deployed on Vercel.

## Structure

```
src/
  app/            routes: home, privacy/[slug], terms/*, robots, sitemap
  components/     layout · sections · legal · privacy · ui
  content/        per-app privacy policy content
  lib/github.ts   GitHub snapshot — the auto-update source
```
