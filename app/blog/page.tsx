import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CalendarDays, FileText, Timer } from "lucide-react";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { published, readContent } from "@/lib/content/store";
import { byNewest, formatDate, readingMinutes } from "@/lib/content/presentation";
import type { BlogPost } from "@/lib/content/types";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Guidance notes from the academy on eligibility, physical standards, written preparation and the SSB interview — written by the desk accountable for each subject.",
  alternates: { canonical: "/blog" },
  openGraph: { url: "/blog", title: "Blog | Shaurya Defence Academy" },
};

function MetaLine({ post }: { post: BlogPost }) {
  return (
    <div className="flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-[9.5px] uppercase tracking-[0.16em] text-steel/70">
      <span className="inline-flex items-center gap-1.5">
        <CalendarDays size={12} aria-hidden="true" />
        {formatDate(post.date)}
      </span>
      <span className="inline-flex items-center gap-1.5">
        <Timer size={12} aria-hidden="true" />
        {readingMinutes(post.body)} min read
      </span>
    </div>
  );
}

export default async function BlogPage() {
  const content = await readContent();
  const posts = byNewest(published(content.blog));
  const featured = posts.find((post) => post.featured) ?? posts[0];
  const rest = featured ? posts.filter((post) => post.id !== featured.id) : [];
  const categories = Array.from(new Set(posts.map((post) => post.category)));

  return (
    <>
      <section className="camo-field relative overflow-hidden pb-16 pt-32 lg:pb-20 lg:pt-40">
        <div className="tactical-grid-light absolute inset-0 opacity-40" aria-hidden="true" />
        <div className="noise-layer" aria-hidden="true" />
        <div className="container-x relative">
          <Breadcrumbs tone="light" items={[{ label: "Blog" }]} />
          <p className="eyebrow-light mt-8">Guidance notes</p>
          <h1 className="display-xl mt-5 max-w-4xl text-white">
            Preparation,
            <br />
            written down properly.
          </h1>
          <p className="mt-6 max-w-2xl text-[15px] leading-relaxed text-white/60">
            Eligibility, physical standards, written work and the interview stage — explained by the
            desk accountable for each subject. No promises, no invented numbers; where a criterion
            comes from an official notification, it is quoted as such.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-5 font-mono text-[10px] uppercase tracking-[0.18em] text-white/50">
            <span className="flex items-center gap-2">
              <FileText size={14} className="text-olive" aria-hidden="true" />
              {posts.length} articles
            </span>
            <span>{categories.length} categories</span>
          </div>
        </div>
      </section>

      <section className="bg-paper py-16 lg:py-24">
        <div className="container-x">
          {posts.length === 0 ? (
            <div className="border border-forest/12 bg-white p-10 text-center">
              <p className="font-display text-xl uppercase tracking-wide text-forest">
                No articles published yet.
              </p>
              <p className="mx-auto mt-3 max-w-lg text-[13.5px] leading-relaxed text-steel">
                Guidance articles appear here once the academy publishes them. The examination
                directory and eligibility calculator are available in the meantime.
              </p>
              <Link href="/exams" className="btn-primary mt-6">
                Examination directory
                <ArrowRight size={14} aria-hidden="true" />
              </Link>
            </div>
          ) : (
            <>
              {featured ? (
                <article className="grid overflow-hidden border border-forest/12 bg-white lg:grid-cols-12">
                  <div className="relative flex flex-col justify-between gap-8 border-b border-forest/10 bg-forest p-8 text-white lg:col-span-5 lg:border-b-0 lg:border-r lg:p-10">
                    <div className="tactical-grid-light absolute inset-0 opacity-30" aria-hidden="true" />
                    <div className="relative">
                      <p className="font-mono text-[9.5px] uppercase tracking-[0.22em] text-white/45">
                        Featured · {featured.category}
                      </p>
                      <h2 className="mt-5 font-display text-[clamp(1.6rem,2.4vw,2.2rem)] uppercase leading-[1.05] tracking-tight">
                        {featured.title}
                      </h2>
                    </div>
                    <div className="relative border-t border-white/15 pt-5 text-[12px] leading-relaxed text-white/55">
                      <p className="font-display text-[13px] uppercase tracking-[0.12em] text-white/85">
                        {featured.author || "Academy Editorial Desk"}
                      </p>
                      <p className="mt-1">{featured.authorRole}</p>
                    </div>
                  </div>

                  <div className="flex flex-col justify-between gap-8 p-8 lg:col-span-7 lg:p-10">
                    <div>
                      <MetaLine post={featured} />
                      <p className="mt-5 text-[15px] leading-relaxed text-forest/80">
                        {featured.excerpt}
                      </p>
                    </div>
                    <Link
                      href={`/blog/${featured.slug}`}
                      className="inline-flex w-fit items-center gap-2 border-b border-olive pb-1 font-mono text-[10px] uppercase tracking-[0.2em] text-olive transition hover:text-forest"
                    >
                      Read the article
                      <ArrowRight size={13} aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              ) : null}

              {rest.length > 0 ? (
                <div className="mt-14">
                  <SectionHeading
                    eyebrow="Archive"
                    title="More from the academy."
                    intro="Each note is tagged by subject so a candidate can read the guidance that matches the stage they are preparing for."
                  />
                  <div className="mt-10 grid gap-px border border-forest/12 bg-forest/12 md:grid-cols-2 lg:grid-cols-3">
                    {rest.map((post) => (
                      <article key={post.id} className="flex flex-col bg-white p-7">
                        <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-olive">
                          {post.category}
                        </p>
                        <h3 className="mt-4 font-display text-lg uppercase leading-snug tracking-wide text-forest">
                          <Link href={`/blog/${post.slug}`} className="transition-colors hover:text-olive">
                            {post.title}
                          </Link>
                        </h3>
                        <p className="mt-3 flex-1 text-[13px] leading-relaxed text-steel">
                          {post.excerpt}
                        </p>
                        <div className="mt-6 border-t border-forest/10 pt-4">
                          <p className="font-mono text-[9.5px] uppercase tracking-[0.16em] text-steel/70">
                            {post.authorRole || "Academy Editorial Desk"}
                          </p>
                          <div className="mt-2 flex items-center justify-between gap-3">
                            <span className="font-mono text-[9.5px] uppercase tracking-[0.16em] text-steel/60">
                              {formatDate(post.date)}
                            </span>
                            <Link
                              href={`/blog/${post.slug}`}
                              className="font-mono text-[9.5px] uppercase tracking-[0.16em] text-olive transition hover:text-forest"
                            >
                              Read
                            </Link>
                          </div>
                        </div>
                      </article>
                    ))}
                  </div>
                </div>
              ) : null}
            </>
          )}

          <p className="mt-12 max-w-3xl border-t border-forest/12 pt-6 text-[12px] leading-relaxed text-steel/80">
            Articles are written by the academy desk named on each piece. They explain method and
            published criteria; they are not an offer of admission, a guarantee of selection, or a
            substitute for the current official notification.
          </p>
        </div>
      </section>
    </>
  );
}
