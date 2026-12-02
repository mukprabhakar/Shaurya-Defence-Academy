import type { Metadata } from "next";
import { articleSchema, breadcrumbSchema, buildPageMetadata, jsonLd } from "@/lib/seo";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, CalendarDays } from "lucide-react";
import { ArticleBody } from "@/components/blog/ArticleBody";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { byNewest, formatDate } from "@/lib/content/presentation";
import { stripArticleMarkup } from "@/lib/content/rich-article";
import { published, readContent } from "@/lib/content/store";

export const dynamic = "force-dynamic";

async function findNotice(slug: string) {
  const content = await readContent();
  return published(content.news).find((item) => item.slug === slug);
}

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const notice = await findNotice(params.slug);
  if (!notice) {
    return { title: "Notice not found", robots: { index: false, follow: false } };
  }

  return buildPageMetadata({
    title: notice.title,
    description: notice.summary,
    path: `/news/${notice.slug}`,
    type: "article",
    publishedTime: notice.date || undefined,
  });
}

export default async function NewsNoticePage({ params }: { params: { slug: string } }) {
  const notice = await findNotice(params.slug);
  if (!notice) notFound();

  const content = await readContent();
  const others = byNewest(published(content.news))
    .filter((item) => item.id !== notice.id)
    .slice(0, 3);

  const wordCount = stripArticleMarkup(notice.body).split(/\s+/).filter(Boolean).length;
  const schemas = [
    articleSchema({
      baseUrl: content.settings.url,
      path: `/news/${notice.slug}`,
      type: "NewsArticle",
      title: notice.title,
      description: notice.summary,
      datePublished: notice.date || undefined,
      authorName: content.settings.name,
      section: notice.category,
      wordCount,
    }),
    breadcrumbSchema(content.settings.url, [
      { name: "Home", path: "/" },
      { name: "News", path: "/news" },
      { name: notice.title, path: `/news/${notice.slug}` },
    ]),
  ];

  return (
    <>
      <section className="camo-field relative overflow-hidden pb-14 pt-32 lg:pb-16 lg:pt-40">
        <div className="tactical-grid-light absolute inset-0 opacity-40" aria-hidden="true" />
        <div className="noise-layer" aria-hidden="true" />
        <div className="container-x relative max-w-4xl">
          <Breadcrumbs
            tone="light"
            items={[{ label: "News", href: "/news" }, { label: notice.category }]}
          />
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <span className="border border-white/25 px-2 py-0.5 font-mono text-[8.5px] uppercase tracking-[0.16em] text-white/70">
              {notice.category}
            </span>
            <span className="flex items-center gap-1.5 font-mono text-[9.5px] uppercase tracking-[0.16em] text-white/50">
              <CalendarDays size={12} aria-hidden="true" />
              {formatDate(notice.date)}
            </span>
          </div>
          <h1 className="mt-5 font-display text-[clamp(1.9rem,3.6vw,2.9rem)] uppercase leading-[1.05] tracking-tight text-white">
            {notice.title}
          </h1>
          <p className="mt-6 max-w-2xl text-[15px] leading-relaxed text-white/60">{notice.summary}</p>
        </div>
      </section>

      <section className="bg-paper py-14 lg:py-20">
        <div className="container-x max-w-3xl">
          <ArticleBody body={notice.body} />

          <div className="mt-12 border-t border-forest/12 pt-6">
            <p className="text-[12px] leading-relaxed text-steel/80">
              Issued by the academy office on {formatDate(notice.date)}. Eligibility, physical
              standards and selection stages remain those of the current official notification issued
              by the recruiting authority.
            </p>
            <Link
              href="/news"
              className="mt-5 inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-olive transition hover:text-forest"
            >
              <ArrowLeft size={13} aria-hidden="true" />
              All notices
            </Link>
          </div>
        </div>
      </section>

      {others.length > 0 ? (
        <section className="bg-white py-14">
          <div className="container-x">
            <p className="eyebrow">More notices</p>
            <ul className="mt-8 border border-forest/12 bg-paper">
              {others.map((item) => (
                <li key={item.id} className="border-b border-forest/10 last:border-b-0">
                  <Link
                    href={`/news/${item.slug}`}
                    className="flex flex-col gap-1 px-6 py-4 transition-colors hover:bg-white sm:flex-row sm:items-center sm:justify-between"
                  >
                    <span className="text-[13.5px] font-medium text-forest">{item.title}</span>
                    <span className="flex items-center gap-3 font-mono text-[9px] uppercase tracking-[0.16em] text-steel/65">
                      {formatDate(item.date)}
                      <ArrowRight size={12} aria-hidden="true" />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd(schemas) }}
      />
    </>
  );
}
