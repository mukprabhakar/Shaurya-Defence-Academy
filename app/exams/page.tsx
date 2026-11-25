import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { ArrowRight, ShieldAlert } from "lucide-react";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ExamDirectory } from "@/components/exams/ExamDirectory";
import { programLabelMap } from "@/lib/programs";
import { published, readContent } from "@/lib/content/store";
import { pageCopyFor } from "@/lib/content/page-copy";
import { HeadlineLines } from "@/components/site/HeadlineLines";
import { jsonLd, openGraphBase } from "@/lib/seo";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Defence Examination Directory",
  description:
    "A data-driven directory of 19 Indian defence, paramilitary, police and military-school entries — age limits, qualifications, physical standards, written papers and selection stages.",
  keywords: [
    "NDA Coaching in Meerut",
    "Best NDA Coaching in Meerut",
    "CDS Coaching in Meerut",
    "AFCAT Coaching in Meerut",
    "CAPF Coaching in Meerut",
    "SSC GD Coaching in Meerut",
    "UP Police Coaching in Meerut",
    "Sainik School Coaching in Meerut",
    "RIMC Coaching in Meerut",
    "RMS Coaching in Meerut",
    "NDA vs CDS: Which Examination Should You Choose?",
    "RIMC vs RMS vs Sainik School",
  ],
  alternates: { canonical: "/exams" },
  openGraph: { ...openGraphBase,
    url: "/exams",
    title: "Defence Examination Directory | Aharada Defence Academy",
    description:
      "Compare NDA, CDS, AFCAT, Agniveer, Navy, Coast Guard, CAPF, SSC, state police, AISSEE, RMS and RIMC entries in one searchable directory.",
  },
};

export default async function ExamsPage() {
  const content = await readContent();
  const copy = pageCopyFor(content.pages, "exams");
  const { settings } = content;
  const categories = published(content.categories);
  const exams = published(content.exams);
  const labels = programLabelMap(content.programs);

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: settings.url },
      {
        "@type": "ListItem",
        position: 2,
        name: "Examinations",
        item: `${settings.url}/exams`,
      },
    ],
  };

  return (
    <>
      <section className="camo-field relative overflow-hidden pb-14 pt-32 lg:pb-16 lg:pt-40">
        <div className="tactical-grid-light absolute inset-0 opacity-40" aria-hidden="true" />
        <div className="noise-layer" aria-hidden="true" />
        <div className="container-x relative">
          <Breadcrumbs tone="light" items={[{ label: "Examinations" }]} />
          <div className="mt-8 grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <p className="eyebrow-light">{copy.eyebrow}</p>
              <h1 className="display-xl mt-5 text-white">
                <HeadlineLines lines={copy.headline} />
              </h1>
              <p className="mt-6 max-w-2xl text-[15px] leading-relaxed text-white/60">{copy.intro}</p>
            </div>
            <div className="lg:col-span-4">
              <div className="grid grid-cols-2 gap-px border border-white/15 bg-white/15">
                <div className="bg-[#112117] p-5">
                  <p className="font-display text-3xl text-white">{exams.length}</p>
                  <p className="mt-1.5 font-mono text-[9px] uppercase tracking-[0.18em] text-white/40">
                    Entries mapped
                  </p>
                </div>
                <div className="bg-[#112117] p-5">
                  <p className="font-display text-3xl text-white">{categories.length}</p>
                  <p className="mt-1.5 font-mono text-[9px] uppercase tracking-[0.18em] text-white/40">
                    Families
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-forest/10 bg-paper py-6">
        <div className="container-x flex gap-2 overflow-x-auto pb-1 no-scrollbar">
          <Link
            href="/exams"
            className="shrink-0 border border-forest/20 px-4 py-2 font-mono text-[10px] uppercase tracking-[0.16em] text-forest transition-colors hover:border-olive hover:text-olive"
          >
            All entries
          </Link>
          {categories.map((category) => (
            <Link
              key={category.id}
              href={`/exams?category=${category.id}`}
              className="shrink-0 border border-forest/20 px-4 py-2 font-mono text-[10px] uppercase tracking-[0.16em] text-forest transition-colors hover:border-olive hover:text-olive"
            >
              {category.code} · {category.label}
            </Link>
          ))}
        </div>
      </section>

      <section className="bg-paper py-14 lg:py-16">
        <div className="container-x">
          <Suspense
            fallback={
              <div className="border border-forest/10 bg-white p-10 text-center font-mono text-[11px] uppercase tracking-[0.2em] text-steel">
                Loading directory…
              </div>
            }
          >
            <ExamDirectory categories={categories} exams={exams} programLabels={labels} />
          </Suspense>

          <div className="mt-14 flex flex-col gap-4 border border-forest/15 bg-white p-6 sm:flex-row sm:items-start sm:gap-6">
            <ShieldAlert size={20} className="mt-0.5 shrink-0 text-olive" aria-hidden="true" />
            <div>
              <p className="font-display text-sm uppercase tracking-wide text-forest">
                Verification notice
              </p>
              <p className="mt-2 text-[13px] leading-relaxed text-steel">
                {settings.disclaimer}
              </p>
              <div className="mt-4 flex flex-wrap gap-4">
                <Link
                  href="/programs"
                  className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-olive"
                >
                  Matching training program
                  <ArrowRight size={12} aria-hidden="true" />
                </Link>
                <Link
                  href="/admission"
                  className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-olive"
                >
                  Eligibility counselling
                  <ArrowRight size={12} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd(breadcrumbSchema) }}
      />
    </>
  );
}
