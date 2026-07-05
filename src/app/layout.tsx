import type { Metadata } from "next";
import { Geist } from "next/font/google";
import localFont from "next/font/local";
import { Background } from "@/components/layout/Background";
import "./globals.css";

const siteUrl = "https://wpggLabs.is-a.dev";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

// Cascadia Code — the same terminal typeface the GitHub profile is built in.
const cascadia = localFont({
  variable: "--font-cascadia",
  src: [
    { path: "./fonts/CascadiaCode-Regular.ttf", weight: "400", style: "normal" },
    { path: "./fonts/CascadiaCode-Bold.ttf", weight: "700", style: "normal" },
  ],
  display: "swap",
});

const description =
  "Hobbyist tinkerer in New York building local-first tools for an audience of one. No accounts, no telemetry, no sign-up-to-continue. You just get to watch.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "wpggLabs — professional starter-of-things",
  description,
  alternates: { canonical: "/" },
  openGraph: {
    title: "wpggLabs — professional starter-of-things",
    description,
    url: siteUrl,
    siteName: "wpggLabs",
    type: "website",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "wpggLabs — PowerShell" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "wpggLabs — professional starter-of-things",
    description,
    images: ["/og.png"],
  },
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "wpggLabs",
  url: siteUrl,
  email: "wpgglabs@gmail.com",
  sameAs: ["https://github.com/wpggLabs", "https://twitter.com/wpggLabs"],
  description,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${cascadia.variable} h-full scroll-smooth`}
    >
      <body className="relative min-h-full antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <Background />
        <div className="relative z-10 flex min-h-full flex-col">{children}</div>
      </body>
    </html>
  );
}
