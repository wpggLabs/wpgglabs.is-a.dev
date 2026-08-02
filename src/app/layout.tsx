import type { Metadata, Viewport } from "next";
import { Bebas_Neue, Geist } from "next/font/google";
import localFont from "next/font/local";
import { CONTACT, IS_CANONICAL_HOST, SITE_URL } from "@/config/city";
import { DeploymentProvider } from "@/context/DeploymentContext";
import "./globals.css";

const siteUrl = SITE_URL;

const geist = Geist({ variable: "--font-geist", subsets: ["latin"], display: "swap" });

// Condensed poster face for signage and billboard headlines.
const bebas = Bebas_Neue({
  variable: "--font-bebas",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

// Kept from the previous site: the mono face used for metrics, labels and
// tickers. Regular only — nothing in the city sets bold mono, and the bold TTF
// was 233 KB of the payload for a face that never rendered.
const cascadia = localFont({
  variable: "--font-cascadia",
  src: [{ path: "./fonts/CascadiaCode-Regular.ttf", weight: "400", style: "normal" }],
  display: "swap",
});

const isStaticExport = process.env.EXPORT_STATIC === "1";
const basePath = (process.env.NEXT_PUBLIC_BASE_PATH ?? "").replace(/\/$/, "");

// Mirrors the header policy in next.config.ts, minus the directives a meta tag
// cannot carry.
const STATIC_CSP = [
  "default-src 'self'",
  "img-src 'self' data:",
  "script-src 'self' 'unsafe-inline'",
  "style-src 'self' 'unsafe-inline'",
  "font-src 'self'",
  "connect-src 'self'",
  "media-src 'none'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
].join("; ");

const title = "WPGG Labs — The City of Projects";
const description =
  "Independent software products, platforms, and experiments from WPGG Labs, presented inside a living neon city.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: title, template: "%s | WPGG Labs" },
  description,
  applicationName: "WPGG Labs",
  authors: [{ name: "wpggLabs", url: CONTACT.github }],
  creator: "wpggLabs",
  keywords: [
    "wpggLabs",
    "independent software",
    "local-first",
    "privacy-first",
    "CommonPact",
    "PactRide",
    "indie developer",
    "New York",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    title,
    description,
    url: siteUrl,
    siteName: "WPGG Labs",
    type: "website",
    locale: "en_US",
  },
  twitter: { card: "summary_large_image", title, description, creator: "@wpggLabs" },
  // Previews are de-indexed so they never compete with production in search.
  robots: IS_CANONICAL_HOST
    ? { index: true, follow: true }
    : { index: false, follow: false },
};

export const viewport: Viewport = {
  themeColor: "#03040a",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

// Only claims that are true: a person, their site, and their public profiles.
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "wpggLabs",
  url: siteUrl,
  email: CONTACT.email,
  address: { "@type": "PostalAddress", addressLocality: "New York", addressCountry: "US" },
  sameAs: [CONTACT.github, CONTACT.x],
  description,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${geist.variable} ${bebas.variable} ${cascadia.variable}`}
      suppressHydrationWarning
    >
      <head>
        {/* Static hosting cannot send response headers, so the policy is
            carried in a meta tag instead. It covers everything except
            frame-ancestors and HSTS, which a meta CSP cannot express — those
            only apply on the server build (see next.config.ts). */}
        {isStaticExport && (
          <meta httpEquiv="Content-Security-Policy" content={STATIC_CSP} />
        )}
      </head>
      <body className="antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <DeploymentProvider basePath={basePath} staticExport={isStaticExport}>
          {children}
        </DeploymentProvider>
      </body>
    </html>
  );
}
