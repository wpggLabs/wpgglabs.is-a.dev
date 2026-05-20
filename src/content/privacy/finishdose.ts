import type { PrivacyPolicy } from "./types";

export const finishdosePrivacy: PrivacyPolicy = {
  slug: "finishdose",
  appName: "FinishDose",
  title: "FinishDose Privacy Policy",
  description:
    "Privacy policy for FinishDose by wpggLabs, covering offline local storage, notifications, internet usage, third-party services, and data sharing.",
  lastUpdated: "May 2026",
  overview:
    "FinishDose is designed to be simple, private, and fully offline.",
  sections: [
    {
      id: "overview",
      title: "1. Overview",
      paragraphs: [
        "FinishDose does not require an account and does not collect personal data on a server. All information you enter stays on your device.",
      ],
    },
    {
      id: "data-storage",
      title: "2. Data Storage",
      paragraphs: [
        "All app data is stored locally on your device using your device's storage. This may include medicine course details such as name, dosage, and schedule, reminder times, and progress tracking.",
        "This data is never transmitted to any external server.",
      ],
    },
    {
      id: "notifications",
      title: "3. Notifications",
      paragraphs: [
        "FinishDose uses local device notifications to remind you to take your medicine.",
        "Notifications are generated on your device. No remote push notifications are used, and no background servers or tracking systems are involved.",
      ],
    },
    {
      id: "internet-usage",
      title: "4. Internet Usage",
      paragraphs: [
        "FinishDose does not require an internet connection to function.",
        "The app does not send data over the internet. Any network-related permissions present on Android come from system libraries and are not used to transmit user data.",
      ],
    },
    {
      id: "third-party-services",
      title: "5. Third-Party Services",
      paragraphs: [
        "FinishDose does not use analytics services, advertising SDKs, tracking tools, or external APIs.",
      ],
    },
    {
      id: "data-sharing",
      title: "6. Data Sharing",
      paragraphs: [
        "FinishDose does not sell, share, or transfer any user data.",
      ],
    },
    {
      id: "security",
      title: "7. Security",
      paragraphs: [
        "Since all data remains on your device, your data security depends on your device's own security settings.",
      ],
    },
    {
      id: "childrens-privacy",
      title: "8. Children's Privacy",
      paragraphs: [
        "FinishDose does not knowingly collect personal information from anyone, including children.",
      ],
    },
    {
      id: "changes-to-this-policy",
      title: "9. Changes to This Policy",
      paragraphs: [
        "This policy may be updated in future versions of the app. Any changes will be reflected on this page.",
      ],
    },
    {
      id: "contact",
      title: "10. Contact",
      paragraphs: [
        "For support or questions, email wpggLabs at wpgglabs@gmail.com.",
      ],
    },
  ],
};
