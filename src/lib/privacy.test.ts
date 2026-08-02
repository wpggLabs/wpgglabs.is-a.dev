import { describe, expect, it } from "vitest";
import { driverwatchNycPrivacy } from "@/content/privacy/driverwatch-nyc";
import { finishdosePrivacy } from "@/content/privacy/finishdose";
import { quickreceiptPrivacy } from "@/content/privacy/quickreceipt";
import { legalContent } from "@/data/legal-content";

function policyText(policy: { overview: string; sections: { paragraphs: string[] }[] }) {
  return [policy.overview, ...policy.sections.flatMap((section) => section.paragraphs)].join(" ");
}

describe("published legal sources", () => {
  it("keeps QuickReceipt aligned with its July release policy", () => {
    const text = policyText(quickreceiptPrivacy);
    expect(quickreceiptPrivacy.lastUpdated).toBe("July 16, 2026");
    expect(text).toContain("Photon");
    expect(text).toContain("RevenueCat");
    expect(text).toContain("no analytics SDK");
    expect(text).toContain("Backup files are not encrypted");
    expect(legalContent.quickreceipt.terms.map((section) => section.title)).toContain(
      "No Legal, Tax, Accounting, or Financial Advice",
    );
  });

  it("keeps FinishDose aligned with its native privacy boundary", () => {
    const text = policyText(finishdosePrivacy);
    const terms = legalContent.finishdose.terms.flatMap((section) => section.paragraphs).join(" ");
    expect(finishdosePrivacy.lastUpdated).toBe("July 22, 2026");
    expect(text).toContain("App Lock");
    expect(text).toContain("not encrypted");
    expect(text).toContain("embedded reference photos");
    expect(terms).toContain("not a medical device");
  });

  it("keeps DriverWatch aligned with the public-data and provider disclosures", () => {
    const text = policyText(driverwatchNycPrivacy);
    const terms = legalContent["driverwatch-nyc"].terms
      .flatMap((section) => section.paragraphs)
      .join(" ");
    expect(driverwatchNycPrivacy.lastUpdated).toBe("May 20, 2026");
    expect(text).toContain("Supabase");
    expect(text).toContain("RevenueCat");
    expect(text).toContain("does not scrape TLC UP or MyDMV");
    expect(terms).toContain("does not provide legal advice");
    expect(terms).toContain("Always verify final status");
  });
});
