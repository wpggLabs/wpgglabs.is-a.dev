type LegalSection = {
  title: string;
  paragraphs: string[];
};

type LegalContent = {
  appName: string;
  lastUpdated: string;
  privacy: LegalSection[];
  terms: LegalSection[];
};

const sharedPrivacyIntro =
  "wpggLabs builds software with a privacy-first posture. This policy describes how we handle information when you use this application.";

const sharedTermsIntro =
  "By downloading or using this application, you agree to these terms. If you do not agree, do not use the application.";

function basePrivacy(appName: string): LegalSection[] {
  return [
    {
      title: "Overview",
      paragraphs: [
        `${sharedPrivacyIntro} This policy applies to ${appName}.`,
        "We design our apps to collect only what is necessary to provide core functionality. We do not sell personal data.",
      ],
    },
    {
      title: "Information we collect",
      paragraphs: [
        "Depending on how you use the app, we may process limited technical data such as device type, app version, and crash diagnostics to maintain reliability.",
        "Any information you enter into the app is stored according to the app's design — often locally on your device unless a cloud feature is explicitly enabled and described in-app.",
      ],
    },
    {
      title: "How we use information",
      paragraphs: [
        "We use information solely to operate, improve, and secure the application.",
        "We do not use your data for cross-app advertising profiles.",
      ],
    },
    {
      title: "Third-party services",
      paragraphs: [
        "Some features may rely on third-party providers (for example, payment, analytics, or cloud sync). Those providers process data under their own policies when you use their features.",
        "We select partners that align with our privacy standards where possible.",
      ],
    },
    {
      title: "Your choices",
      paragraphs: [
        "You may uninstall the application at any time to stop further data collection by the app.",
        "For apps that store data locally, deleting the app typically removes locally stored content unless you have enabled cloud backup.",
      ],
    },
    {
      title: "Contact",
      paragraphs: [
        "For privacy questions regarding this app, contact wpggLabs at wpgglabs@gmail.com.",
      ],
    },
  ];
}

function baseTerms(appName: string): LegalSection[] {
  return [
    {
      title: "Agreement",
      paragraphs: [
        `${sharedTermsIntro} These terms govern your use of ${appName}, published by wpggLabs.`,
      ],
    },
    {
      title: "License",
      paragraphs: [
        "We grant you a limited, non-exclusive, non-transferable license to use the application for personal or business purposes as intended by its features.",
        "You may not reverse engineer, redistribute, or resell the application except where permitted by law.",
      ],
    },
    {
      title: "Acceptable use",
      paragraphs: [
        "You agree not to misuse the application, interfere with its operation, or use it in violation of applicable law.",
        "You are responsible for the accuracy of information you submit through the app.",
      ],
    },
    {
      title: "Disclaimer",
      paragraphs: [
        "The application is provided \"as is\" without warranties of any kind, to the extent permitted by law.",
        "wpggLabs is not liable for indirect or consequential damages arising from use of the application.",
      ],
    },
    {
      title: "Changes",
      paragraphs: [
        "We may update these terms from time to time. Continued use after changes constitutes acceptance of the revised terms.",
      ],
    },
    {
      title: "Contact",
      paragraphs: [
        "For questions about these terms, contact wpgglabs@gmail.com.",
      ],
    },
  ];
}

export const legalContent: Record<string, LegalContent> = {
  quickreceipt: {
    appName: "QuickReceipt",
    lastUpdated: "May 19, 2026",
    privacy: basePrivacy("QuickReceipt"),
    terms: baseTerms("QuickReceipt"),
  },
  "driverwatch-nyc": {
    appName: "DriverWatch NYC",
    lastUpdated: "May 19, 2026",
    privacy: basePrivacy("DriverWatch NYC"),
    terms: baseTerms("DriverWatch NYC"),
  },
  finishdose: {
    appName: "FinishDose",
    lastUpdated: "May 19, 2026",
    privacy: basePrivacy("FinishDose"),
    terms: baseTerms("FinishDose"),
  },
};
