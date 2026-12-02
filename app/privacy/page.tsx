import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo";
import { notFound } from "next/navigation";
import { LegalArticle } from "@/components/legal/LegalArticle";
import { published, readContent } from "@/lib/content/store";

export const dynamic = "force-dynamic";

async function findDocument() {
  const content = await readContent();
  return {
    content,
    document: published(content.legal).find((item) => item.slug === "privacy-policy"),
  };
}

export async function generateMetadata(): Promise<Metadata> {
  const { document } = await findDocument();
  if (!document) {
    return { title: "Privacy notice", robots: { index: false, follow: false } };
  }

  return buildPageMetadata({
    title: "Privacy & Data Protection Notice",
    description: document.summary,
    path: "/privacy",
  });
}

export default async function PrivacyPage() {
  const { content, document } = await findDocument();
  if (!document) notFound();

  return (
    <LegalArticle
      document={document}
      settings={content.settings}
      canonicalPath="/privacy"
      eyebrow="Privacy · DPDP Act, 2023"
    />
  );
}
