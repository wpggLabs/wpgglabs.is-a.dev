import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Background } from "@/components/layout/Background";
import "./globals.css";

const siteUrl = "https://wpggLabs.is-a.dev";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "wpggLabs - Software Lab",
  description: "Compact software lab shipping mobile apps, automation, and AI tools.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "wpggLabs - Software Lab",
    description: "Compact software lab shipping mobile apps, automation, and AI tools.",
    url: siteUrl,
    siteName: "wpggLabs",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "wpggLabs - Software Lab",
    description: "Compact software lab shipping mobile apps, automation, and AI tools.",
  },
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "wpggLabs",
  url: siteUrl,
  email: "wpgglabs@gmail.com",
  sameAs: ["https://github.com/wpggLabs/wpgglabs"],
  description: "Compact software lab shipping mobile apps, automation, and AI tools.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full scroll-smooth`}
    >
      <body className="relative min-h-full bg-black text-white antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationJsonLd),
          }}
        />
        <Background />
        <div className="relative z-10 flex min-h-full flex-col">{children}</div>
      </body>
    </html>
  );
}
