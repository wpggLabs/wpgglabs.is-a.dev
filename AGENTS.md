<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# Project

`wpgglabs.is-a.dev` — a personal site that mirrors the GitHub profile at
`github.com/wpggLabs`: PowerShell-terminal aesthetic, dry first-person voice,
and content pulled live from the GitHub API so nothing goes stale by hand.

## Ground rules

- **Voice matters.** Terminal/PowerShell framing, lowercase, deadpan, honest.
  No marketing tone, no generic "software lab" copy, no filler comments.
- **Content is data-driven.** The homepage's projects, languages, and stats
  come from `src/lib/github.ts` at build time. Don't hardcode a project list.
- **Static export.** `output: "export"` → GitHub Pages. No server at runtime:
  no `headers()`, no route handlers, no server actions, no ISR. Data is baked
  at build; the daily Actions workflow (`.github/workflows/deploy.yml`) refreshes it.
- **Secret:** `GH_PAT` (repo secret) feeds private-repo counts; builds work without it.
- **Hosting:** GitHub Pages via `public/CNAME`. Not Vercel — don't add Vercel config.

## Layout

- `src/app` — routes (home, `privacy/[slug]`, `terms/*`, `robots.ts`, `sitemap.ts`)
- `src/components` — `layout` · `sections` · `legal` · `privacy` · `ui`
- `src/lib/github.ts` — the live-data source
- `src/content/privacy` — per-app privacy policy content
