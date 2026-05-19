import type { Metadata } from "next";
import { LegalDocument } from "@/components/legal/LegalDocument";
import { legalContent } from "@/data/legal-content";

const content = legalContent.quickreceipt;

export const metadata: Metadata = {
  title: `Terms of Service — ${content.appName} | wpggLabs`,
  description: `Terms of service for ${content.appName} by wpggLabs.`,
};

export default function QuickReceiptTermsPage() {
  return (
    <LegalDocument
      type="Terms of Service"
      appName={content.appName}
      lastUpdated={content.lastUpdated}
      sections={content.terms}
    />
  );
}
