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
  come from `src/lib/github.ts` (hourly ISR). Don't hardcode a project list.
- **Hosting:** Vercel (the `is-a.dev` domain points here). Standard Next build
  with ISR + security headers in `next.config.ts`.
- **Secret:** `GH_PAT` is a Vercel env var — it feeds private-repo counts and
  requires the authenticated `/user/repos` endpoint. Builds work without it
  (public data only). The same token is used by the profile repo.

## Layout

- `src/app` — routes (home, `privacy/[slug]`, `terms/*`, `robots.ts`, `sitemap.ts`)
- `src/components` — `layout` · `sections` · `legal` · `privacy` · `ui`
- `src/lib/github.ts` — the live-data source
- `src/content/privacy` — per-app privacy policy content
