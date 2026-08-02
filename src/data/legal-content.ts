type LegalSection = {
  title: string;
  paragraphs: string[];
};

type LegalContent = {
  appName: string;
  lastUpdated: string;
  terms: LegalSection[];
};

const quickReceiptTerms: LegalSection[] = [
  {
    title: "About the App",
    paragraphs: [
      "QuickReceipt is a mobile receipt-creation tool for rideshare and small-business use. It can create receipts, keep local records, track expenses, and generate reports and exports.",
      "QuickReceipt is independent and is not affiliated with or endorsed by a rideshare platform, payment processor, government authority, or other company. You agree to use it only for lawful purposes and provide truthful, accurate information.",
    ],
  },
  {
    title: "User Responsibility",
    paragraphs: [
      "You are responsible for all information entered into the app, including names, dates, amounts, addresses, transaction details, and business or trip information.",
      "You may not use QuickReceipt to create fraudulent or misleading receipts, impersonate another person or business, submit false claims or disputes, or violate applicable law.",
    ],
  },
  {
    title: "Auto-Generated IDs",
    paragraphs: [
      "Ride and business receipt IDs are generated automatically for organization. They are not guaranteed to be unique across devices or accepted by a third party as an official document reference.",
    ],
  },
  {
    title: "No Legal, Tax, Accounting, or Financial Advice",
    paragraphs: [
      "QuickReceipt is a document-creation tool. Tax calculations are estimates based on rates you enter, and you are responsible for verifying rates and complying with applicable law.",
      "wpggLabs does not guarantee that a generated receipt will be accepted by a business, payment platform, insurer, or government authority.",
    ],
  },
  {
    title: "Local Data Storage and Backups",
    paragraphs: [
      "User-created data is stored locally. wpggLabs does not operate a QuickReceipt cloud database or backup service. Manual backup files are unencrypted JSON and do not contain local image binaries such as logos or expense photos.",
      "Restoring a backup replaces current local app data. Data that was not backed up may be permanently lost when the app is deleted or a device is reset. You are responsible for securing the device and exported files.",
      "Subscription status and billing records are managed by Apple, Google, and RevenueCat rather than local backup files.",
    ],
  },
  {
    title: "Sharing and Delivery",
    paragraphs: [
      "You are responsible for verifying receipt information and recipients before sharing. Delivery and external features depend on the device, network, and third-party services, and wpggLabs is not responsible for their availability or how recipients use shared content.",
    ],
  },
  {
    title: "Subscriptions and Purchases",
    paragraphs: [
      "QuickReceipt Pro unlocks additional receipt, contact, export, template, logo, report, and branding features. Apple or Google processes payments, and RevenueCat manages subscription status.",
      "Billing, renewals, cancellations, and refunds are governed by the store through which you subscribed. wpggLabs does not issue store refunds directly.",
    ],
  },
  {
    title: "Intellectual Property",
    paragraphs: [
      "App content, design, branding, templates, layouts, and software are owned by wpggLabs or licensed to it. You may not copy, modify, resell, sublicense, or reverse engineer the app except where applicable law permits.",
    ],
  },
  {
    title: "Disclaimer of Warranties",
    paragraphs: [
      "QuickReceipt is provided “as is” and “as available” without warranties to the extent permitted by law. wpggLabs does not warrant uninterrupted or error-free operation or that calculations and formatting satisfy a particular regulatory standard.",
    ],
  },
  {
    title: "Limitation of Liability",
    paragraphs: [
      "To the maximum extent permitted by law, wpggLabs is not liable for loss of data, financial or business loss, loss of income, or indirect, incidental, special, or consequential damages arising from use of or inability to use QuickReceipt.",
    ],
  },
  {
    title: "Termination and Governing Law",
    paragraphs: [
      "Access may be suspended or terminated for unlawful use or violation of these terms. These terms are governed by New York law unless another law applies by requirement.",
    ],
  },
  {
    title: "Changes and Contact",
    paragraphs: [
      "Changes are reflected by updating the effective date. Continued use after an update constitutes acceptance of the revised terms.",
      "For questions, contact support@quick-receipt.com or contact@quick-receipt.com. The primary terms are available at https://quick-receipt.com/terms.",
    ],
  },
];

const driverWatchTerms: LegalSection[] = [
  {
    title: "Agreement and Independent Status",
    paragraphs: [
      "By using DriverWatch NYC, you agree to these terms. DriverWatch NYC is an independent informational utility and is not affiliated with TLC, DMV, NYC, the NYC Department of Finance, or any government agency.",
    ],
  },
  {
    title: "Public Data and Informational Use",
    paragraphs: [
      "Results depend on available public data and user-saved deadlines. Public sources may be delayed, incomplete, unavailable, or changed by their publisher.",
      "DriverWatch NYC does not provide legal advice, official government status, ticket-payment or dispute services, or a determination that a person is eligible or safe to drive. Always verify final status with TLC UP, NY DMV, NYC Pay/Dispute, or the relevant public source.",
    ],
  },
  {
    title: "User Responsibility",
    paragraphs: [
      "You are responsible for the accuracy of license, plate, application, deadline, and other information you enter and for independently confirming any result before relying on it.",
      "You may not use the app to access data unlawfully, interfere with public sources, impersonate another person, or submit information you are not authorized to use.",
    ],
  },
  {
    title: "Monitoring, Alerts, and Availability",
    paragraphs: [
      "Checks, monitoring, reminders, and alerts are informational and may be unavailable, delayed, or affected by device, network, backend, notification, and public-source conditions. They are not a substitute for checking official sources.",
    ],
  },
  {
    title: "Purchases",
    paragraphs: [
      "Driver Monitor Pro subscriptions and TLC Exam Prep purchases unlock app features only. A purchase does not change the accuracy of public data or any government, licensing, ticket, or driving-status result.",
      "Apple or Google handles billing, renewals, cancellations, and refunds, and RevenueCat manages purchase entitlements when configured.",
    ],
  },
  {
    title: "License and Acceptable Use",
    paragraphs: [
      "wpggLabs grants a limited, non-exclusive, non-transferable license to use the app as intended. You may not misuse, redistribute, resell, or reverse engineer it except where applicable law permits.",
    ],
  },
  {
    title: "Disclaimer and Limitation of Liability",
    paragraphs: [
      "DriverWatch NYC is provided “as is” and “as available” without warranties to the extent permitted by law. wpggLabs does not guarantee source availability, completeness, timeliness, or error-free operation.",
      "To the maximum extent permitted by law, wpggLabs is not liable for indirect, incidental, special, consequential, financial, licensing, ticket, or business losses arising from use of or inability to use the app or reliance on its results.",
    ],
  },
  {
    title: "Changes and Contact",
    paragraphs: [
      "These terms may change as the app, public sources, providers, or legal requirements change. Continued use after an update constitutes acceptance of the revised terms.",
      "For support or legal questions, use the support contact listed for DriverWatch NYC.",
    ],
  },
];

const finishDoseTerms: LegalSection[] = [
  {
    title: "Agreement and Intended Use",
    paragraphs: [
      "By using FinishDose, you agree to these terms. FinishDose is a local reminder and tracking tool for finite medication courses.",
    ],
  },
  {
    title: "Not Medical Advice",
    paragraphs: [
      "FinishDose is not a medical device and does not diagnose, prescribe, check drug interactions, determine whether a dose is safe, or replace advice from a qualified health professional.",
      "Do not use the app for emergencies. Contact an appropriate medical professional or emergency service when urgent care is needed.",
    ],
  },
  {
    title: "User Responsibility",
    paragraphs: [
      "You are responsible for entering and checking medicine names, instructions, schedules, doses, and reminder settings against the directions supplied by your clinician, pharmacist, or medication label.",
      "A reminder or dose log is not proof that medication was taken correctly. Consult a qualified professional before changing a course or acting on a missed or uncertain dose.",
    ],
  },
  {
    title: "Local Data, Security, and Backups",
    paragraphs: [
      "Course information is stored locally in AsyncStorage. FinishDose is not an encrypted medical-data vault, and App Lock protects interface access without encrypting the underlying store.",
      "Portable JSON backups are not encrypted and may include course details, dose history, profiles, settings, and embedded reference photos. You are responsible for choosing a private destination and maintaining any backup needed for recovery.",
    ],
  },
  {
    title: "Reminders and Availability",
    paragraphs: [
      "Notifications and exact alarms depend on device permissions, operating-system scheduling, power settings, time settings, and device availability. FinishDose does not guarantee that a reminder will be delivered at a particular time.",
    ],
  },
  {
    title: "License and Acceptable Use",
    paragraphs: [
      "wpggLabs grants a limited, non-exclusive, non-transferable license to use FinishDose as intended. You may not misuse, redistribute, resell, or reverse engineer it except where applicable law permits.",
    ],
  },
  {
    title: "Disclaimer and Limitation of Liability",
    paragraphs: [
      "FinishDose is provided “as is” and “as available” without warranties to the extent permitted by law. wpggLabs does not guarantee uninterrupted, error-free, or medically appropriate operation.",
      "To the maximum extent permitted by law, wpggLabs is not liable for indirect, incidental, special, consequential, medical, financial, or data losses arising from use of or inability to use FinishDose.",
    ],
  },
  {
    title: "Changes and Contact",
    paragraphs: [
      "These terms may be updated as the app or applicable requirements change. Continued use after an update constitutes acceptance of the revised terms.",
      "For questions, contact wpgglabs@gmail.com.",
    ],
  },
];

export const legalContent: Record<string, LegalContent> = {
  quickreceipt: {
    appName: "QuickReceipt",
    lastUpdated: "July 16, 2026",
    terms: quickReceiptTerms,
  },
  "driverwatch-nyc": {
    appName: "DriverWatch NYC",
    lastUpdated: "August 1, 2026",
    terms: driverWatchTerms,
  },
  finishdose: {
    appName: "FinishDose",
    lastUpdated: "August 1, 2026",
    terms: finishDoseTerms,
  },
};

export function getTermsSlugs(): string[] {
  return Object.keys(legalContent);
}
