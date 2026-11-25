import type { Metadata } from "next";
import { openGraphBase } from "@/lib/seo";
import Link from "next/link";
import { ArrowRight, Calculator, Info, ShieldAlert } from "lucide-react";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { EligibilityCalculator } from "@/components/calculator/EligibilityCalculator";
import { published, readContent } from "@/lib/content/store";
import { pageCopyFor } from "@/lib/content/page-copy";
import { HeadlineLines } from "@/components/site/HeadlineLines";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Eligibility Calculator",
  description:
    "Enter your date of birth, qualification, stream, gender and measurements to see which defence, paramilitary, police and military-school examinations you are eligible for.",
  keywords: [
    "How to join Indian Army after 12th",
    "How to Join the Indian Army After 12th",
    "Defence Career Opportunities After Class 10",
    "Defence career after graduation",
    "Defence Career Opportunities for Girls",
    "Defence coaching for girls in Meerut",
    "NDA Physical and Medical Eligibility Requirements",
    "12वीं के बाद आर्मी की तैयारी",
    "10वीं के बाद डिफेंस की तैयारी",
  ],
  alternates: { canonical: "/eligibility-calculator" },
  openGraph: { ...openGraphBase,
    url: "/eligibility-calculator",
    title: "Eligibility Calculator | Aharada Defence Academy",
  },
};

const steps = [
  {
    title: "Age against the window",
    body: "Every entry has a minimum and maximum age. The calculator checks your age in years and fraction against the window stated in the reference guide.",
  },
  {
    title: "Qualification and stream",
    body: "Class 10, Class 12 or graduation — plus whether Physics, Chemistry and Mathematics were part of your 10+2.",
  },
  {
    title: "Height and chest",
    body: "Where an entry publishes a minimum measurement, your figure is checked against it. Leaving a measurement blank never marks you ineligible.",
  },
];

export default async function EligibilityCalculatorPage() {
  const content = await readContent();
  const copy = pageCopyFor(content.pages, "eligibility-calculator");
  const exams = published(content.exams);
  const programs = published(content.programs);

  return (
    <>
      <section className="camo-field relative overflow-hidden pb-16 pt-32 lg:pb-20 lg:pt-40">
        <div className="tactical-grid-light absolute inset-0 opacity-40" aria-hidden="true" />
        <div className="noise-layer" aria-hidden="true" />
        <div className="container-x relative">
          <Breadcrumbs tone="light" items={[{ label: "Eligibility Calculator" }]} />
          <p className="eyebrow-light mt-8">{copy.eyebrow}</p>
          <h1 className="display-xl mt-5 max-w-4xl text-white">
            <HeadlineLines lines={copy.headline} />
          </h1>
          <p className="mt-6 max-w-2xl text-[15px] leading-relaxed text-white/60">
            {copy.intro.replace("{exams}", String(exams.length))}
          </p>
          <div className="mt-10 flex flex-wrap gap-5">
            <span className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-white/50">
              <Calculator size={14} className="text-olive" aria-hidden="true" />
              {exams.length} entries checked
            </span>
            <span className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-white/50">
              <Info size={14} className="text-olive" aria-hidden="true" />
              Nothing is stored
            </span>
          </div>
        </div>
      </section>

      <section className="bg-paper py-14 lg:py-20">
        <div className="container-x">
          <EligibilityCalculator exams={exams} programs={programs} />
        </div>
      </section>

      <section className="camo-soft relative overflow-hidden py-16 lg:py-20">
        <div className="tactical-grid absolute inset-0 opacity-60" aria-hidden="true" />
        <div className="container-x relative grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <span className="eyebrow">How the check works</span>
            <h2 className="display-md mt-4 text-forest">Rules, not encouragement.</h2>
            <p className="mt-5 text-[14.5px] leading-relaxed text-steel">
              The calculator applies the age, qualification, stream and minimum-measurement criteria
              transcribed from the academy&apos;s reference guide. It does not score your chances, and it
              never marks an entry eligible on incomplete information.
            </p>
            <div className="mt-6 flex items-start gap-3 border border-forest/15 bg-white p-5">
              <ShieldAlert size={18} className="mt-0.5 shrink-0 text-olive" aria-hidden="true" />
              <div>
                <p className="font-display text-sm uppercase tracking-wide text-forest">
                  Guidance, not certification
                </p>
                <p className="mt-2 text-[12px] leading-relaxed text-steel">
                  Age relaxations for reserved categories, height relaxations for hill regions,
                  branch-specific standards and medical fitness are decided by the recruiting
                  authority. Always verify against the current official notification.
                </p>
              </div>
            </div>
            <Link
              href="/admission"
              className="mt-6 inline-flex items-center gap-2 border-b border-olive pb-1 font-mono text-[10px] uppercase tracking-[0.2em] text-forest hover:text-olive"
            >
              Get the result reviewed by admissions
              <ArrowRight size={12} aria-hidden="true" />
            </Link>
          </div>
          <div className="lg:col-span-7">
            <ol className="grid gap-px border border-forest/12 bg-forest/12">
              {steps.map((step, index) => (
                <li key={step.title} className="flex gap-5 bg-white p-6">
                  <span className="font-mono text-[10px] tracking-[0.2em] text-olive">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="font-display text-base uppercase tracking-wide text-forest">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-[13.5px] leading-relaxed text-steel">{step.body}</p>
                  </div>
                </li>
              ))}
            </ol>
            <p className="mt-5 text-[12px] leading-relaxed text-steel/80">
              {content.settings.disclaimer}
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white py-14">
        <div className="container-x">
          <SectionHeading
            eyebrow="Next"
            title="Take the shortlist to counselling."
            intro="Bring the shortlist to the admissions office. The age, qualification and measurement of each entry are re-checked against the current notification before a batch is discussed."
            action={
              <Link href="/admission" className="btn-primary">
                Admission enquiry
                <ArrowRight size={14} aria-hidden="true" />
              </Link>
            }
          />
        </div>
      </section>
    </>
  );
}
