import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PrivacyLayout } from "@/components/privacy/PrivacyLayout";
import { getPrivacyPolicies, getPrivacyPolicy } from "@/lib/privacy";

type PrivacyPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export function generateStaticParams() {
  return getPrivacyPolicies().map((policy) => ({
    slug: policy.slug,
  }));
}

export async function generateMetadata({
  params,
}: PrivacyPageProps): Promise<Metadata> {
  const { slug } = await params;
  const policy = getPrivacyPolicy(slug);

  if (!policy) {
    return {
      title: "Privacy Policy Not Found | wpggLabs",
    };
  }

  return {
    title: `${policy.title} | wpggLabs`,
    description: policy.description,
    alternates: {
      canonical: `/privacy/${policy.slug}`,
    },
    openGraph: {
      title: `${policy.title} | wpggLabs`,
      description: policy.description,
      url: `/privacy/${policy.slug}`,
      siteName: "wpggLabs",
      type: "article",
    },
  };
}

export default async function PrivacyPolicyPage({ params }: PrivacyPageProps) {
  const { slug } = await params;
  const policy = getPrivacyPolicy(slug);

  if (!policy) {
    notFound();
  }

  return <PrivacyLayout policy={policy} />;
}
