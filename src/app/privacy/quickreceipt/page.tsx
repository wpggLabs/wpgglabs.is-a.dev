import type { Metadata } from "next";
import { LegalDocument } from "@/components/legal/LegalDocument";
import { legalContent } from "@/data/legal-content";

const content = legalContent.quickreceipt;

export const metadata: Metadata = {
  title: `Privacy Policy — ${content.appName} | wpggLabs`,
  description: `Privacy policy for ${content.appName} by wpggLabs.`,
};

export default function QuickReceiptPrivacyPage() {
  return (
    <LegalDocument
      type="Privacy Policy"
      appName={content.appName}
      lastUpdated={content.lastUpdated}
      sections={content.privacy}
    />
  );
}
