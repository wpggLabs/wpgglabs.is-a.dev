import type { NextConfig } from "next";

/**
 * Two build targets.
 *
 * The default is a normal server build (ISR, response headers). Setting
 * `EXPORT_STATIC=1` produces a fully static `out/` directory for GitHub Pages.
 *
 * Two things genuinely change on the static target, both unavoidable:
 *
 *  1. **No response headers.** GitHub Pages cannot set them, so the CSP and the
 *     other security headers below simply do not apply. A `<meta>` CSP is
 *     emitted in the layout instead, which covers most of it but cannot express
 *     `frame-ancestors` or HSTS.
 *  2. **No ISR.** GitHub and news data are baked at build time rather than
 *     revalidated hourly, so the site is only as fresh as its last build. The
 *     Pages workflow runs on a schedule to compensate.
 */
const isStaticExport = process.env.EXPORT_STATIC === "1";

// Empty on a root deployment, "/wpgglabs.is-a.dev" on the GitHub Pages project site.
// Next rewrites its own chunk URLs from this. AppLink handles internal page
// destinations, while raw asset paths receive the prefix from app/page.tsx.
const basePath = (process.env.NEXT_PUBLIC_BASE_PATH || "").replace(/\/$/, "");

// React's dev mode needs eval() for debugging; production never uses it.
const scriptSrc =
  process.env.NODE_ENV === "development"
    ? "script-src 'self' 'unsafe-inline' 'unsafe-eval'"
    : "script-src 'self' 'unsafe-inline'";

// The browser never talks to a third party: GitHub and the news feeds are
// fetched server-side, fonts are self-hosted by next/font, the artwork is
// markup and the audio is synthesised. So the policy can stay this tight.
export const csp = [
  "default-src 'self'",
  "img-src 'self' data:",
  scriptSrc,
  "style-src 'self' 'unsafe-inline'",
  "font-src 'self'",
  "connect-src 'self'",
  "media-src 'none'",
  "object-src 'none'",
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "form-action 'self'",
].join("; ");

const nextConfig: NextConfig = {
  ...(isStaticExport
    ? {
        output: "export" as const,
        trailingSlash: true,
        images: { unoptimized: true },
        // GitHub Pages serves this as a *project* site — the repo is named
        // `wpgglabs.is-a.dev`, not `wpggLabs.github.io` — so everything lives under
        // /wpgglabs.is-a.dev. Without this every asset 404s.
        basePath,
        assetPrefix: basePath || undefined,
      }
    : {
        async headers() {
          return [
            {
              source: "/:path*",
              headers: [
                { key: "Content-Security-Policy", value: csp },
                { key: "X-Frame-Options", value: "DENY" },
                { key: "X-Content-Type-Options", value: "nosniff" },
                { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
                {
                  key: "Strict-Transport-Security",
                  value: "max-age=63072000; includeSubDomains; preload",
                },
                {
                  key: "Permissions-Policy",
                  value: "camera=(), microphone=(), geolocation=()",
                },
              ],
            },
          ];
        },
      }),
};

export default nextConfig;
