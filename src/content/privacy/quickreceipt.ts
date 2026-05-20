import type { PrivacyPolicy } from "./types";

export const quickreceiptPrivacy: PrivacyPolicy = {
  slug: "quickreceipt",
  appName: "QuickReceipt",
  title: "QuickReceipt Privacy Policy",
  description: "Privacy policy for QuickReceipt by wpggLabs.",
  lastUpdated: "May 20, 2026",
  overview:
    "QuickReceipt helps create and manage receipts. We design it to collect only what is needed to operate the app and we do not sell personal data.",
  sections: [
    {
      id: "information-we-collect",
      title: "Information we collect",
      paragraphs: [
        "QuickReceipt may store receipt details, business details, item details, export preferences, and related content you enter into the app.",
        "The app may process limited technical data such as device type, app version, crash diagnostics, and basic usage events to maintain reliability.",
      ],
    },
    {
      id: "how-we-use-information",
      title: "How we use information",
      paragraphs: [
        "We use information to create receipts, support exports, maintain purchases, improve reliability, and secure the app.",
        "We do not use your receipt content for cross-app advertising profiles.",
      ],
    },
    {
      id: "local-data",
      title: "Local data",
      paragraphs: [
        "Receipt content may be stored locally on your device unless a cloud or backup feature is explicitly enabled and described in the app.",
        "Deleting the app may remove locally stored content unless your device or a third-party backup service preserves it.",
      ],
    },
    {
      id: "third-party-services",
      title: "Third-party services",
      paragraphs: [
        "QuickReceipt may use third-party providers for payments, analytics, crash reporting, hosting, or app distribution. Those providers process data under their own policies when their services are used.",
        "We do not authorize third-party providers to sell your personal data.",
      ],
    },
    {
      id: "your-choices",
      title: "Your choices",
      paragraphs: [
        "You can edit or delete app content using available app controls. You can uninstall the app to stop further app-based collection.",
        "For privacy questions or deletion requests, contact wpggLabs at wpgglabs@gmail.com.",
      ],
    },
  ],
};
