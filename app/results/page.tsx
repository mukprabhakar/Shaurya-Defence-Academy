import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, FileCheck2, ShieldCheck, UserCheck } from "lucide-react";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ResultsTable } from "@/components/results/ResultsTable";
import { published, readContent } from "@/lib/content/store";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Results",
  description:
    "Selection records published by the academy — each entry backed by a recommendation letter or merit list, published only with the candidate's consent.",
  alternates: { canonical: "/results" },
  openGraph: { url: "/results", title: "Results | Shaurya Defence Academy" },
};

const publicationSteps = [
  {
    title: "A record exists",
    body: "An entry is published only where the academy holds a recommendation letter, merit-list entry or joining letter for that candidate and cycle.",
    icon: FileCheck2,
  },
  {
    title: "The candidate agrees",
    body: "Name, photograph and examination are published only with written consent. Candidates who prefer to stay private are counted but not named.",
    icon: UserCheck,
  },
  {
    title: "No composite claims",
    body: "The academy does not publish a combined 'selection percentage' it cannot audit, and does not attribute a result to coaching alone.",
    icon: ShieldCheck,
  },
];

export default async function ResultsPage() {
  const content = await readContent();
  const { settings } = content;
  const results = published(content.results);
  const examList = published(content.exams);
  const exams = Array.from(new Set(results.map((result) => result.exam).filter(Boolean)));
  const years = Array.from(new Set(results.map((result) => result.year).filter(Boolean))).sort(
    (a, b) => Number(b) - Number(a),
  );

  return (
    <>
      <section className="camo-field relative overflow-hidden pb-16 pt-32 lg:pb-20 lg:pt-40">
        <div className="tactical-grid-light absolute inset-0 opacity-40" aria-hidden="true" />
        <div className="noise-layer" aria-hidden="true" />
        <div className="container-x relative">
          <Breadcrumbs tone="light" items={[{ label: "Results" }]} />
          <p className="eyebrow-light mt-8">Selection records</p>
          <h1 className="display-xl mt-5 max-w-4xl text-white">
            A result is a record,
            <br />
            not a poster.
          </h1>
          <p className="mt-6 max-w-2xl text-[15px] leading-relaxed text-white/60">
            Selection outcomes are published here only after the academy holds the supporting
            document. Where a candidate has asked not to be named, the record is counted without a
            name — never replaced with an illustrative one.
          </p>
          <div className="mt-10 grid max-w-2xl grid-cols-2 gap-px border border-white/15 bg-white/15 sm:grid-cols-3">
            {[
              { value: String(results.length).padStart(2, "0"), label: "Published records" },
              { value: String(exams.length).padStart(2, "0"), label: "Examinations" },
              { value: String(years.length).padStart(2, "0"), label: "Cycles" },
            ].map((item) => (
              <div key={item.label} className="bg-[#112117] p-5">
                <p className="font-display text-2xl text-white sm:text-3xl">{item.value}</p>
                <p className="mt-2 font-mono text-[8.5px] uppercase leading-relaxed tracking-[0.16em] text-white/40">
                  {item.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-paper py-16 lg:py-24">
        <div className="container-x">
          <SectionHeading
            eyebrow="Published results"
            title="Selection record."
            intro="Filter by examination or cycle. Each entry links back to the entry it belongs to, so the selection process can be checked."
          />
          <div className="mt-10">
            <ResultsTable entries={results} exams={examList} />
          </div>
          <p className="mt-6 max-w-3xl text-[12px] leading-relaxed text-steel/80">
            {settings.disclaimer} Nothing on this page is an offer of admission, and a past result is
            not a prediction of any other candidate's outcome.
          </p>
        </div>
      </section>

      <section className="camo-soft relative overflow-hidden py-20 lg:py-24">
        <div className="tactical-grid absolute inset-0 opacity-60" aria-hidden="true" />
        <div className="container-x relative">
          <SectionHeading
            eyebrow="Publication policy"
            title="What has to be true before a name appears."
            intro="The policy exists so a family can trust the page. It applies equally to a single recommendation and to a full merit list."
          />
          <div className="mt-10 grid gap-px border border-forest/12 bg-forest/12 md:grid-cols-3">
            {publicationSteps.map((step, index) => {
              const Icon = step.icon;
              return (
                <Reveal key={step.title} delay={index * 0.06} className="bg-white p-7">
                  <div className="flex items-start justify-between">
                    <Icon size={20} className="text-olive" aria-hidden="true" />
                    <span className="font-mono text-[10px] tracking-[0.2em] text-forest/25">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <h3 className="mt-6 font-display text-lg uppercase tracking-wide text-forest">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-[13px] leading-relaxed text-steel">{step.body}</p>
                </Reveal>
              );
            })}
          </div>
          <div className="mt-8 flex flex-col items-start justify-between gap-4 border border-forest/12 bg-paper p-6 sm:flex-row sm:items-center">
            <p className="max-w-2xl text-[13px] leading-relaxed text-steel">
              Are you an alumnus with a selection letter to share? Send the examination, cycle and
              document reference to the admissions office. Publication always requires your written
              consent.
            </p>
            <a href={`mailto:${settings.email}`} className="btn-ghost-dark shrink-0">
              Share a result
              <ArrowRight size={14} aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="container-x flex flex-col items-start justify-between gap-6 border border-forest/12 bg-paper p-8 sm:flex-row sm:items-center lg:p-10">
          <div>
            <p className="eyebrow">Preparation</p>
            <h2 className="mt-3 font-display text-2xl uppercase tracking-wide text-forest">
              The next cycle is the one you can influence.
            </h2>
            <p className="mt-2 max-w-xl text-[13.5px] leading-relaxed text-steel">
              Check which entry fits your age, qualification and measurements before choosing a batch.
            </p>
          </div>
          <Link href="/eligibility-calculator" className="btn-primary shrink-0">
            Check eligibility
            <ArrowRight size={14} aria-hidden="true" />
          </Link>
        </div>
      </section>
    </>
  );
}
