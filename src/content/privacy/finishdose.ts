import type { PrivacyPolicy } from "./types";

/** Synchronized from FinishDose's `public/privacy.html` release policy. */
export const finishdosePrivacy: PrivacyPolicy = {
  slug: "finishdose",
  appName: "FinishDose",
  title: "FinishDose Privacy Policy",
  description:
    "Privacy policy for FinishDose by wpggLabs, covering local medication-course storage, reminders, optional photos, App Lock, portable backups, and deletion.",
  lastUpdated: "July 22, 2026",
  overview:
    "FinishDose is a private, local-first companion for tracking finite medication courses. It does not require an account and does not send medication-course data to a FinishDose server.",
  sections: [
    {
      id: "data-stored-on-device",
      title: "Data Stored on Your Device",
      paragraphs: [
        "FinishDose stores course names, dose instructions, schedules, dose logs, local household profile labels, preferences, optional pronunciations, and optional medicine reference photos in private app storage on your device.",
      ],
    },
    {
      id: "permissions",
      title: "Permissions",
      paragraphs: [
        "Notifications and exact alarms are requested only when you enable reminders or test one. Camera access is requested only when you choose to take an optional medicine reference photo.",
        "Biometric authentication is requested only when you enable App Lock. Authentication is handled by the operating system; FinishDose never receives or stores biometric data.",
        "FinishDose does not request photo-library, general device-storage, microphone, location, contacts, health-record, or advertising-tracking access. It does not currently connect to Apple Health or Health Connect.",
      ],
    },
    {
      id: "backups-and-sharing",
      title: "Backups and Sharing",
      paragraphs: [
        "You can export a portable JSON backup containing courses, dose history, profiles, settings, and embedded reference photos. Backup files are not encrypted.",
        "You choose where to save or share a backup and should use a private destination you trust. Restores are validated before they replace current local data.",
      ],
    },
    {
      id: "collection-sale-advertising",
      title: "Collection, Sale, and Advertising",
      paragraphs: [
        "FinishDose does not collect, sell, rent, or use medication data for advertising, analytics, profiling, or cross-app tracking. The app has no advertising SDK and no FinishDose cloud account.",
      ],
    },
    {
      id: "security-and-deletion",
      title: "Security and Deletion",
      paragraphs: [
        "Device sandboxing protects local app data, but FinishDose uses AsyncStorage and is not an encrypted medical-data vault. App Lock controls access to the interface and does not encrypt the underlying store.",
        "You can delete individual courses or clear all FinishDose data from Settings.",
      ],
    },
    {
      id: "medical-boundary",
      title: "Medical Boundary",
      paragraphs: [
        "FinishDose is a reminder and tracking tool, not a medical device. It does not diagnose, prescribe, check interactions, or replace advice from a qualified professional.",
      ],
    },
    {
      id: "contact",
      title: "Contact",
      paragraphs: [
        "For privacy questions, contact wpggLabs at wpgglabs@gmail.com.",
      ],
    },
  ],
};
