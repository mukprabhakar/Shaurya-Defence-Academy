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
    document: published(content.legal).find((item) => item.slug === "terms-of-use"),
  };
}

export async function generateMetadata(): Promise<Metadata> {
  const { document } = await findDocument();
  if (!document) {
    return { title: "Terms of use", robots: { index: false, follow: false } };
  }

  return buildPageMetadata({
    title: "Terms of Use",
    description: document.summary,
    path: "/terms",
  });
}

export default async function TermsPage() {
  const { content, document } = await findDocument();
  if (!document) notFound();

  return (
    <LegalArticle
      document={document}
      settings={content.settings}
      canonicalPath="/terms"
      eyebrow="Terms · IT Act, 2000"
    />
  );
}
