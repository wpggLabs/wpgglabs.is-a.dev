import type { NextConfig } from "next";

/**
 * Two build targets.
 *
 * The default is a standard Next.js build (response headers and CSP below) for
 * the canonical Vercel deployment. Setting `EXPORT_STATIC=1` produces a fully
 * static `out/` directory (exercised in CI as a portability and legal-route
 * fixture, and ready for root-path static hosting).
 *
 * On static exports there are no Next.js response headers, so `layout.tsx`
 * emits a matching `<meta>` CSP covering directives supported by meta tags
 * (excluding `frame-ancestors` and HSTS, which must be set by the host).
 */
const isStaticExport = process.env.EXPORT_STATIC === "1";

// Empty on root deployments, "/wpgglabs.is-a.dev" in the CI prefixed fixture.
// Next rewrites its own chunk URLs from this; AppLink prefixes internal routes.
const basePath = (process.env.NEXT_PUBLIC_BASE_PATH || "").replace(/\/$/, "");

// React's dev mode needs eval() for debugging; production never uses it.
const scriptSrc =
  process.env.NODE_ENV === "development"
    ? "script-src 'self' 'unsafe-inline' 'unsafe-eval'"
    : "script-src 'self' 'unsafe-inline'";

// The browser never contacts third parties at runtime: fonts are self-hosted
// by next/font, artwork is inline SVG, and quotation data is bundled locally.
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
        // Optional basePath prefix (exercised by CI as /wpgglabs.is-a.dev).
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
