import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Bell, CalendarDays } from "lucide-react";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { byNewest, formatDate } from "@/lib/content/presentation";
import { published, readContent } from "@/lib/content/store";
import type { NewsItem } from "@/lib/content/types";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "News",
  description:
    "Academy notices — admission updates, examination notices, document checklists and administrative announcements, dated and published by the academy office.",
  alternates: { canonical: "/news" },
  openGraph: { url: "/news", title: "News | Shaurya Defence Academy" },
};

export default async function NewsPage() {
  const content = await readContent();
  const items = byNewest(published(content.news));
  const pinned = items.filter((item) => item.pinned);
  const rest = items.filter((item) => !item.pinned);
  const ordered: NewsItem[] = [...pinned, ...rest];

  return (
    <>
      <section className="camo-field relative overflow-hidden pb-16 pt-32 lg:pb-20 lg:pt-40">
        <div className="tactical-grid-light absolute inset-0 opacity-40" aria-hidden="true" />
        <div className="noise-layer" aria-hidden="true" />
        <div className="container-x relative">
          <Breadcrumbs tone="light" items={[{ label: "News" }]} />
          <p className="eyebrow-light mt-8">Academy notices</p>
          <h1 className="display-xl mt-5 max-w-4xl text-white">
            Notices,
            <br />
            dated and on the record.
          </h1>
          <p className="mt-6 max-w-2xl text-[15px] leading-relaxed text-white/60">
            Admission updates, examination notices and administrative announcements from the academy
            office. Every notice carries the date it was published — and is edited or withdrawn when
            the position changes, never quietly rewritten.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-5 font-mono text-[10px] uppercase tracking-[0.18em] text-white/50">
            <span className="flex items-center gap-2">
              <Bell size={14} className="text-olive" aria-hidden="true" />
              {items.length} notices
            </span>
            {pinned.length > 0 ? <span>{pinned.length} pinned</span> : null}
          </div>
        </div>
      </section>

      <section className="bg-paper py-16 lg:py-24">
        <div className="container-x">
          {ordered.length === 0 ? (
            <div className="border border-forest/12 bg-white p-10 text-center">
              <p className="font-display text-xl uppercase tracking-wide text-forest">
                No notices published yet.
              </p>
              <p className="mx-auto mt-3 max-w-lg text-[13.5px] leading-relaxed text-steel">
                Academy notices appear here as they are issued. For admission questions in the
                meantime, the academy office answers enquiries submitted through the admission form.
              </p>
              <Link href="/admission" className="btn-primary mt-6">
                Admission enquiry
                <ArrowRight size={14} aria-hidden="true" />
              </Link>
            </div>
          ) : (
            <ul className="border border-forest/12 bg-white">
              {ordered.map((item) => (
                <li
                  key={item.id}
                  className={`border-b border-forest/10 p-7 last:border-b-0 lg:p-8 ${
                    item.pinned ? "bg-paper" : ""
                  }`}
                >
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="border border-olive/40 bg-olive/[0.07] px-2 py-0.5 font-mono text-[8.5px] uppercase tracking-[0.16em] text-olive">
                      {item.category}
                    </span>
                    {item.pinned ? (
                      <span className="font-mono text-[8.5px] uppercase tracking-[0.16em] text-steel/70">
                        Pinned
                      </span>
                    ) : null}
                    <span className="flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.16em] text-steel/60">
                      <CalendarDays size={11} aria-hidden="true" />
                      {formatDate(item.date)}
                    </span>
                  </div>

                  <h2 className="mt-4 font-display text-[clamp(1.15rem,1.8vw,1.5rem)] uppercase leading-snug tracking-wide text-forest">
                    <Link href={`/news/${item.slug}`} className="transition-colors hover:text-olive">
                      {item.title}
                    </Link>
                  </h2>
                  <p className="mt-3 max-w-3xl text-[13.5px] leading-relaxed text-steel">
                    {item.summary}
                  </p>
                  <Link
                    href={`/news/${item.slug}`}
                    className="mt-5 inline-flex items-center gap-2 font-mono text-[9.5px] uppercase tracking-[0.18em] text-olive transition hover:text-forest"
                  >
                    Read notice
                    <ArrowRight size={12} aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          )}

          <p className="mt-10 max-w-3xl border-t border-forest/12 pt-6 text-[12px] leading-relaxed text-steel/80">
            Notices are issued by the academy office and dated on publication. A notice does not
            create an entitlement: eligibility, physical standards and selection stages remain those
            of the current official notification issued by the recruiting authority.
          </p>
        </div>
      </section>
    </>
  );
}
