import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo";
import { notFound } from "next/navigation";
import { LegalArticle } from "@/components/legal/LegalArticle";
import { published, readContent } from "@/lib/content/store";

export const dynamic = "force-dynamic";

type PageProps = { params: { slug: string } };

async function findDocument(slug: string) {
  const content = await readContent();
  return {
    content,
    document: published(content.legal).find((item) => item.slug === slug),
  };
}

const canonicalAlias: Record<string, string> = {
  "privacy-policy": "/privacy",
  "grievance-redressal": "/grievance",
  "terms-of-use": "/terms",
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { document } = await findDocument(params.slug);
  if (!document) {
    return { title: "Policy not found", robots: { index: false, follow: false } };
  }

  return buildPageMetadata({
    title: document.title,
    description: document.summary,
    path: canonicalAlias[document.slug] ?? `/policies/${document.slug}`,
  });
}

export default async function PolicyDocumentPage({ params }: PageProps) {
  const { content, document } = await findDocument(params.slug);
  if (!document) notFound();

  return (
    <LegalArticle
      document={document}
      settings={content.settings}
      canonicalPath={`/policies/${document.slug}`}
    />
  );
}
