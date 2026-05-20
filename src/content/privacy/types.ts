export type PrivacySection = {
  id: string;
  title: string;
  paragraphs: string[];
};

export type PrivacyPolicy = {
  slug: string;
  appName: string;
  title: string;
  description: string;
  lastUpdated: string;
  overview: string;
  sections: PrivacySection[];
};
