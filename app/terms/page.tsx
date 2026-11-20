import type { Metadata } from "next";
import { openGraphBase } from "@/lib/seo";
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
  if (!document) return { title: "Terms of use" };

  return {
    title: "Terms of Use",
    description: document.summary,
    alternates: { canonical: "/terms" },
    openGraph: { ...openGraphBase,
      url: "/terms",
      title: "Terms of Use | Aharada Defence Academy",
      description: document.summary,
    },
  };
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
