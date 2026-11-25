import type { Metadata } from "next";
import { openGraphBase } from "@/lib/seo";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { comparisonRows, programLabelMap } from "@/lib/programs";
import { published, readContent } from "@/lib/content/store";
import { pageCopyFor } from "@/lib/content/page-copy";
import { HeadlineLines } from "@/components/site/HeadlineLines";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Training Programs",
  description:
    "Four academy training tracks: Foundation Batch for AISSEE, RMS and RIMC; Officer Entry Batch for NDA, CDS, AFCAT and CAPF AC; the Agniveer and police batch; and pre-admission physical and medical screening.",
  keywords: [
    "SSB Coaching in Meerut",
    "SSB interview coaching",
    "SSB preparation centre",
    "GTO training",
    "SSB personality development",
    "How to prepare for SSB interview",
    "SSB Interview Preparation: Complete Guide",
    "NDA coaching with SSB interview preparation",
    "Defence coaching in Meerut",
    "Defence coaching after 10th class",
  ],
  alternates: { canonical: "/programs" },
  openGraph: { ...openGraphBase, url: "/programs", title: "Training Programs | Aharada Defence Academy" },
};

const trackTones = ["bg-paper", "bg-white", "bg-paper", "bg-white"];

export default async function ProgramsPage() {
  const content = await readContent();
  const copy = pageCopyFor(content.pages, "programs");
  const programs = published(content.programs);
  const programLabels = programLabelMap(programs);

  return (
    <>
      <section className="camo-field relative overflow-hidden pb-16 pt-32 lg:pb-20 lg:pt-40">
        <div className="tactical-grid-light absolute inset-0 opacity-40" aria-hidden="true" />
        <div className="noise-layer" aria-hidden="true" />
        <div className="container-x relative">
          <Breadcrumbs tone="light" items={[{ label: "Programs" }]} />
          <p className="eyebrow-light mt-8">{copy.eyebrow}</p>
          <h1 className="display-xl mt-5 max-w-4xl text-white">
            <HeadlineLines lines={copy.headline} />
          </h1>
          <p className="mt-6 max-w-2xl text-[15px] leading-relaxed text-white/60">{copy.intro}</p>
          <nav aria-label="Programs on this page" className="mt-10 flex flex-wrap gap-2">
            {programs.map((program) => (
              <a
                key={program.slug}
                href={`#${program.slug}`}
                className="border border-white/25 px-4 py-2 font-mono text-[10px] uppercase tracking-[0.16em] text-white/70 transition-colors hover:border-white hover:text-white"
              >
                {program.index} · {program.title}
              </a>
            ))}
          </nav>
        </div>
      </section>

      {programs.map((program, index) => (
        <section
          key={program.slug}
          id={program.slug}
          className={`${trackTones[index]} scroll-mt-24 py-16 lg:py-24`}
        >
          <div className="container-x grid gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-4">
              <div className="lg:sticky lg:top-28">
                <div className="flex items-baseline gap-4">
                  <span className="font-display text-5xl leading-none text-olive/30">
                    {program.index}
                  </span>
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-olive">
                      {program.subtitle}
                    </p>
                    <h2 className="mt-2 font-display text-2xl uppercase leading-tight tracking-wide text-forest sm:text-3xl">
                      {program.title}
                    </h2>
                  </div>
                </div>
                <p className="mt-5 text-[14.5px] leading-relaxed text-steel">{program.summary}</p>
                <dl className="mt-6 space-y-3 border-t border-forest/12 pt-5 text-[13px]">
                  <div className="flex gap-3">
                    <dt className="w-16 shrink-0 font-mono text-[9.5px] uppercase tracking-[0.16em] text-steel">
                      Level
                    </dt>
                    <dd className="text-forest/80">{program.entry}</dd>
                  </div>
                  <div className="flex gap-3">
                    <dt className="w-16 shrink-0 font-mono text-[9.5px] uppercase tracking-[0.16em] text-steel">
                      Covers
                    </dt>
                    <dd className="text-forest/80">{program.exams.join(" · ")}</dd>
                  </div>
                </dl>
                <Link href="/admission" className="btn-primary mt-7 w-full sm:w-auto">
                  Enquire about this batch
                  <ArrowRight size={14} aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-8">
              <div className="grid gap-6 sm:grid-cols-2">
                {program.phases.map((phase) => (
                  <Reveal key={phase.label} className="border border-forest/12 bg-paper p-6">
                    <h3 className="font-display text-base uppercase tracking-wide text-forest">
                      {phase.label}
                    </h3>
                    <ul className="mt-4 space-y-2.5">
                      {phase.focus.map((item) => (
                        <li key={item} className="flex gap-2.5 text-[13.5px] leading-relaxed text-steel">
                          <Check size={14} className="mt-1 shrink-0 text-olive" aria-hidden="true" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </Reveal>
                ))}
              </div>

              <Reveal delay={0.1} className="mt-6 border border-forest/12 bg-white p-6">
                <h3 className="font-display text-base uppercase tracking-wide text-forest">
                  What the batch prepares you for
                </h3>
                <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
                  {program.outcomes.map((item) => (
                    <li key={item} className="flex gap-2.5 text-[13px] leading-relaxed text-steel">
                      <ArrowUpRight size={14} className="mt-1 shrink-0 text-olive" aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>
              </Reveal>

              {program.slug === "screening" ? (
                <p className="mt-6 border border-olive/25 bg-olive/[0.06] p-5 text-[12.5px] leading-relaxed text-forest/80">
                  {content.settings.screeningDisclaimer}
                </p>
              ) : null}
            </div>
          </div>
        </section>
      ))}

      <section className="bg-forest py-20 lg:py-24">
        <div className="container-x">
          <SectionHeading
            eyebrow="Comparison"
            tone="light"
            title="Choose by entry, not by habit."
            intro="A side-by-side view of what each track covers. Candidates targeting more than one entry can combine the academic module of one batch with the ground conditioning of another after screening."
          />
          <div className="mt-10 overflow-x-auto border border-white/15">
            <table className="w-full min-w-[860px] border-collapse text-left">
              <caption className="sr-only">Comparison of the four training tracks</caption>
              <thead>
                <tr className="border-b border-white/15 bg-white/[0.04]">
                  <th scope="col" className="px-5 py-4 font-mono text-[9.5px] font-semibold uppercase tracking-[0.18em] text-white/50">
                    Programme
                  </th>
                  {programs.map((program) => (
                    <th
                      key={program.slug}
                      scope="col"
                      className="px-5 py-4 font-display text-[13px] font-medium uppercase tracking-wide text-white"
                    >
                      {programLabels[program.slug] ?? program.title}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10">
                {comparisonRows.map((row) => (
                  <tr key={row.label}>
                    <th
                      scope="row"
                      className="px-5 py-4 align-top font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-white/45"
                    >
                      {row.label}
                    </th>
                    {programs.map((program) => (
                      <td key={program.slug} className="px-5 py-4 text-[13px] leading-relaxed text-white/70">
                        {row.values[program.slug]}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="bg-paper py-16">
        <div className="container-x flex flex-col items-start justify-between gap-6 border border-forest/12 bg-white p-8 sm:flex-row sm:items-center">
          <div>
            <p className="eyebrow">Admission</p>
            <h2 className="mt-3 font-display text-2xl uppercase tracking-wide text-forest">
              Find the right batch first.
            </h2>
            <p className="mt-2 max-w-xl text-[13.5px] leading-relaxed text-steel">
              Screening before allotment confirms which entries a candidate can realistically meet.
            </p>
          </div>
          <Link href="/admission" className="btn-primary shrink-0">
            Start an enquiry
            <ArrowRight size={14} aria-hidden="true" />
          </Link>
        </div>
      </section>
    </>
  );
}
