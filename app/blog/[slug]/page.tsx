import type { Metadata } from "next";
import { articleSchema, breadcrumbSchema, buildPageMetadata, jsonLd } from "@/lib/seo";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, CalendarDays, Timer } from "lucide-react";
import { ArticleBody } from "@/components/blog/ArticleBody";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { byNewest, formatDate, readingMinutes } from "@/lib/content/presentation";
import { stripArticleMarkup } from "@/lib/content/rich-article";
import { published, readContent } from "@/lib/content/store";

export const dynamic = "force-dynamic";

async function findPost(slug: string) {
  const content = await readContent();
  return published(content.blog).find((post) => post.slug === slug);
}

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const post = await findPost(params.slug);
  if (!post) {
    return { title: "Article not found", robots: { index: false, follow: false } };
  }

  return buildPageMetadata({
    title: post.title,
    description: post.excerpt,
    path: `/blog/${post.slug}`,
    type: "article",
    image: post.image || undefined,
    imageAlt: post.title,
    publishedTime: post.date || undefined,
  });
}

export default async function BlogArticlePage({ params }: { params: { slug: string } }) {
  const post = await findPost(params.slug);
  if (!post) notFound();

  const content = await readContent();
  const related = byNewest(published(content.blog))
    .filter((item) => item.id !== post.id && item.category === post.category)
    .slice(0, 2);

  const wordCount = stripArticleMarkup(post.body).split(/\s+/).filter(Boolean).length;
  const schemas = [
    articleSchema({
      baseUrl: content.settings.url,
      path: `/blog/${post.slug}`,
      type: "BlogPosting",
      title: post.title,
      description: post.excerpt,
      datePublished: post.date || undefined,
      authorName: post.author || "Academy Editorial Desk",
      authorRole: post.authorRole || undefined,
      image: post.image || undefined,
      section: post.category,
      wordCount,
    }),
    breadcrumbSchema(content.settings.url, [
      { name: "Home", path: "/" },
      { name: "Blog", path: "/blog" },
      { name: post.title, path: `/blog/${post.slug}` },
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
            items={[{ label: "Blog", href: "/blog" }, { label: post.category }]}
          />
          <p className="eyebrow-light mt-8">{post.category}</p>
          <h1 className="mt-5 font-display text-[clamp(2rem,4vw,3.2rem)] uppercase leading-[1.03] tracking-tight text-white">
            {post.title}
          </h1>
          <p className="mt-6 max-w-2xl text-[15px] leading-relaxed text-white/60">{post.excerpt}</p>
          <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-white/15 pt-5">
            <div>
              <p className="font-display text-[13px] uppercase tracking-[0.12em] text-white/85">
                {post.author || "Academy Editorial Desk"}
              </p>
              <p className="mt-0.5 font-mono text-[9.5px] uppercase tracking-[0.16em] text-white/40">
                {post.authorRole}
              </p>
            </div>
            <span className="flex items-center gap-1.5 font-mono text-[9.5px] uppercase tracking-[0.16em] text-white/50">
              <CalendarDays size={12} aria-hidden="true" />
              {formatDate(post.date)}
            </span>
            <span className="flex items-center gap-1.5 font-mono text-[9.5px] uppercase tracking-[0.16em] text-white/50">
              <Timer size={12} aria-hidden="true" />
              {readingMinutes(post.body)} min read
            </span>
          </div>
        </div>
      </section>

      {post.image ? (
        <div className="bg-paper">
          <div className="container-x max-w-4xl pt-10">
            <Image
              src={post.image}
              alt={post.title}
              width={1200}
              height={500}
              priority
              unoptimized={post.image.endsWith(".svg") || post.image.startsWith("/api/")}
              className="max-h-[420px] w-full border border-forest/12 object-cover"
            />
          </div>
        </div>
      ) : null}

      <section className="bg-paper py-14 lg:py-20">
        <div className="container-x max-w-3xl">
          <ArticleBody body={post.body} />

          <div className="mt-12 border-t border-forest/12 pt-6">
            <p className="text-[12px] leading-relaxed text-steel/80">
              Written by {post.author || "the academy editorial desk"}
              {post.authorRole ? `, ${post.authorRole}` : ""}. Eligibility, physical standards and
              selection stages are subject to change; always verify against the latest official
              notification before applying. This article is guidance, not an offer of admission.
            </p>
            <Link
              href="/blog"
              className="mt-5 inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-olive transition hover:text-forest"
            >
              <ArrowLeft size={13} aria-hidden="true" />
              All articles
            </Link>
          </div>
        </div>
      </section>

      {related.length > 0 ? (
        <section className="bg-white py-14 lg:py-20">
          <div className="container-x">
            <p className="eyebrow">Related reading</p>
            <div className="mt-8 grid gap-px border border-forest/12 bg-forest/12 md:grid-cols-2">
              {related.map((item) => (
                <article key={item.id} className="flex flex-col bg-paper p-7">
                  <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-olive">
                    {item.category}
                  </p>
                  <h2 className="mt-4 font-display text-lg uppercase leading-snug tracking-wide text-forest">
                    <Link href={`/blog/${item.slug}`} className="transition-colors hover:text-olive">
                      {item.title}
                    </Link>
                  </h2>
                  <p className="mt-3 flex-1 text-[13px] leading-relaxed text-steel">{item.excerpt}</p>
                  <Link
                    href={`/blog/${item.slug}`}
                    className="mt-5 inline-flex w-fit items-center gap-2 font-mono text-[9.5px] uppercase tracking-[0.16em] text-olive transition hover:text-forest"
                  >
                    Read
                    <ArrowRight size={12} aria-hidden="true" />
                  </Link>
                </article>
              ))}
            </div>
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
