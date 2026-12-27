import type { Metadata, Viewport } from "next";
import { IBM_Plex_Mono, Newsreader, Space_Grotesk } from "next/font/google";
import { IS_CANONICAL_HOST, PUBLIC_LINKS, SITE_URL } from "@/config/site";
import { DeploymentProvider } from "@/context/DeploymentContext";
import "./globals.css";

const newsreader = Newsreader({
  variable: "--font-newsreader",
  subsets: ["latin"],
  style: ["normal", "italic"],
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  variable: "--font-ibm-plex-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

const isStaticExport = process.env.EXPORT_STATIC === "1";
const basePath = (process.env.NEXT_PUBLIC_BASE_PATH ?? "").replace(/\/$/, "");

// Mirrors header policy in next.config.ts, minus directives a meta tag cannot carry.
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

const title = "wpggLabs — Somewhere on the internet";
const description =
  "An anonymous corner of the internet broadcasting philosophy, science, nostalgia, and dry humor. Made on Earth. Hosted somewhere.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: title, template: "%s | wpggLabs" },
  description,
  applicationName: "wpggLabs",
  alternates: { canonical: "/" },
  openGraph: {
    title,
    description,
    url: SITE_URL,
    siteName: "wpggLabs",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
  robots: IS_CANONICAL_HOST
    ? { index: true, follow: true }
    : { index: false, follow: false },
};

export const viewport: Viewport = {
  themeColor: "#090908",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

// Minimal anonymous structured data — no personal name, location, or email.
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "wpggLabs",
  url: SITE_URL,
  description,
  sameAs: PUBLIC_LINKS.map((link) => link.href),
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${newsreader.variable} ${spaceGrotesk.variable} ${ibmPlexMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        {isStaticExport && <meta httpEquiv="Content-Security-Policy" content={STATIC_CSP} />}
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
