import { resolveSiteUrl } from "@/lib/site-url";

/**
 * Canonical public site identity.
 * Intentionally minimal: no location, personal biography, private repository
 * roster, or contact email on the public homepage. Legal documents retain their
 * own app-specific support notices.
 */
export const CANONICAL_SITE_URL = "https://wpggLabs.is-a.dev";

export const SITE_URL = resolveSiteUrl(
  {
    explicitSiteUrl: process.env.NEXT_PUBLIC_SITE_URL,
    vercelEnvironment: process.env.NEXT_PUBLIC_VERCEL_ENV,
    vercelUrl: process.env.NEXT_PUBLIC_VERCEL_URL,
  },
  CANONICAL_SITE_URL,
);

export const IS_CANONICAL_HOST =
  SITE_URL.toLowerCase() === CANONICAL_SITE_URL.toLowerCase();

/** Public destinations shown in the permanent minimal footer. */
export const PUBLIC_LINKS = [
  { label: "GigLocale", href: "https://giglocale.com" },
  { label: "GitHub", href: "https://github.com/wpggLabs" },
  { label: "X", href: "https://x.com/wpggx" },
] as const;

/** Preserved legal routes surfaced discreetly in the closing footer. */
export const LEGAL_TERMS_LINKS = [
  { slug: "quickreceipt", label: "QuickReceipt", href: "/terms/quickreceipt" },
  { slug: "finishdose", label: "FinishDose", href: "/terms/finishdose" },
  { slug: "driverwatch-nyc", label: "DriverWatch NYC", href: "/terms/driverwatch-nyc" },
] as const;

export const LEGAL_DEEP_LINK_MAP: Record<
  string,
  { name: string; privacyHref: string; termsHref: string }
> = {
  quickreceipt: {
    name: "QuickReceipt",
    privacyHref: "/privacy/quickreceipt",
    termsHref: "/terms/quickreceipt",
  },
  finishdose: {
    name: "FinishDose",
    privacyHref: "/privacy/finishdose",
    termsHref: "/terms/finishdose",
  },
  "driverwatch-nyc": {
    name: "DriverWatch NYC",
    privacyHref: "/privacy/driverwatch-nyc",
    termsHref: "/terms/driverwatch-nyc",
  },
};
