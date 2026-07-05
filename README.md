# wpgglabs.is-a.dev

The web mirror of my [GitHub profile](https://github.com/wpggLabs) — same
PowerShell-terminal look, same voice, same live data so it can't go stale. A
Windows Terminal window that types out who I am, then lists whatever I've most
recently pushed.

## How it stays current

The homepage reads from the GitHub API at build time (`src/lib/github.ts`):

- **Builds** — the 6 most-recently-pushed public repos, first-clause descriptions.
- **Languages** — aggregated language bytes across every repo, as a bar.
- **Stats** — public / private / stars / language counts.

There is no hand-maintained project list. If the API is rate-limited or down,
it falls back to a committed last-known-good snapshot so the page never renders
empty.

The site is a **static export** deployed to **GitHub Pages**. A scheduled
GitHub Actions workflow (`.github/workflows/deploy.yml`) rebuilds it daily, so
new repos and pushes show up without touching the code.

### The token

Set a repo secret named **`GH_PAT`** (Settings → Secrets and variables →
Actions). A fine-grained PAT with **Contents: Read** + **Metadata: Read** on all
your repos — or a classic PAT with `repo` scope — lifts the API rate limit and
folds private-repo counts into the stats (never by name). Without it the build
still works on public data. The same token is used by the profile repo.

## Local dev

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # type-check + lint + static export → ./out
```

`GH_PAT=<token> npm run build` locally if you want the private counts.

## Stack

Next.js 16 (App Router, static export) · React 19 · TypeScript (strict) ·
Tailwind v4 · Framer Motion · Cascadia Code + Geist.

## Structure

```
src/
  app/            routes: home, privacy/[slug], terms/*, robots, sitemap
  components/     layout · sections · legal · privacy · ui
  content/        per-app privacy policy content
  lib/github.ts   GitHub snapshot — the auto-update source
```

## Notes

GitHub Pages can't set custom response headers (CSP, HSTS, etc.). For a static
personal site that's an accepted trade-off; move to Cloudflare Pages if headers
become a requirement.
