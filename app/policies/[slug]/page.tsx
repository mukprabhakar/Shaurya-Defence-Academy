import type { Metadata } from "next";
import { openGraphBase } from "@/lib/seo";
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

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { document } = await findDocument(params.slug);
  if (!document) return { title: "Policy not found" };

  return {
    title: document.title,
    description: document.summary,
    alternates: { canonical: `/policies/${document.slug}` },
    openGraph: { ...openGraphBase,
      url: `/policies/${document.slug}`,
      title: `${document.title} | Aharada Defence Academy`,
      description: document.summary,
    },
  };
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
