import { driverwatchNycPrivacy } from "@/content/privacy/driverwatch-nyc";
import { finishdosePrivacy } from "@/content/privacy/finishdose";
import { quickreceiptPrivacy } from "@/content/privacy/quickreceipt";
import type { PrivacyPolicy } from "@/content/privacy/types";

const privacyPolicies = [
  driverwatchNycPrivacy,
  quickreceiptPrivacy,
  finishdosePrivacy,
] as const satisfies readonly PrivacyPolicy[];

export const privacyPolicyRegistry: Record<string, PrivacyPolicy> =
  Object.fromEntries(privacyPolicies.map((policy) => [policy.slug, policy]));

export function getPrivacyPolicy(slug: string) {
  return privacyPolicyRegistry[slug];
}

export function getPrivacyPolicies() {
  return privacyPolicies;
}
