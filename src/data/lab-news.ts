import type { NewsItem } from "@/types/news";

/**
 * Hand-written lab updates. These are the newsstand's "WPGG Labs" tab and the
 * guaranteed floor for the news system: if GitHub and every external feed fail,
 * the newsstand still has something true to show.
 *
 * Add newest first. Dates are ISO and must be real — nothing here is generated.
 */
export const LAB_NEWS: NewsItem[] = [
  {
    id: "lab-city-launch",
    title: "The City of Projects is live at wpggLabs.is-a.dev",
    source: "WPGG Labs",
    publishedAt: "2026-08-01T12:00:00.000Z",
    category: "lab",
    external: false,
  },
  {
    id: "lab-commonpact-rfc",
    title: "CommonPact published as an open coordination protocol RFC",
    source: "WPGG Labs",
    url: "https://wpgglabs.github.io/CommonPact/",
    publishedAt: "2026-07-12T09:23:32.000Z",
    category: "lab",
    external: false,
  },
  {
    id: "lab-pactride-profile",
    title: "PactRide lands as the first CommonPact source profile",
    source: "WPGG Labs",
    url: "https://wpgglabs.github.io/PactRide/",
    publishedAt: "2026-07-12T09:23:33.000Z",
    category: "lab",
    external: false,
  },
  {
    id: "lab-quickreceipt-shipping",
    title: "QuickReceipt shipping — offline receipts for drivers and small businesses",
    source: "WPGG Labs",
    url: "/privacy/quickreceipt",
    publishedAt: "2026-07-26T00:00:00.000Z",
    category: "lab",
    external: false,
  },
  {
    id: "lab-finishdose-native",
    title: "FinishDose moves to a native Expo build with portable backups",
    source: "WPGG Labs",
    url: "/privacy/finishdose",
    publishedAt: "2026-07-26T00:00:00.000Z",
    category: "lab",
    external: false,
  },
  {
    id: "lab-company-os",
    title: "Company OS in progress — a local-first control plane for solo developers",
    source: "WPGG Labs",
    publishedAt: "2026-07-27T00:00:00.000Z",
    category: "lab",
    external: false,
  },
  {
    id: "lab-clippipeline",
    title: "ClipPipeline running a daily automated Shorts schedule",
    source: "WPGG Labs",
    publishedAt: "2026-07-25T00:00:00.000Z",
    category: "lab",
    external: false,
  },
  {
    id: "lab-open-sourcing",
    title: "Opening up more of the shelf — ideas and half-finished tools included",
    source: "WPGG Labs",
    url: "https://github.com/wpggLabs",
    publishedAt: "2026-07-11T00:00:00.000Z",
    category: "lab",
    external: false,
  },
];
