import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ArrowUpRight, Info, ShieldAlert } from "lucide-react";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import {
  categoryById,
  examBySlug,
  relatedExams,
  type Exam,
} from "@/lib/exams";
import { programLabelMap } from "@/lib/programs";
import { published, readContent } from "@/lib/content/store";
import { breadcrumbSchema, buildPageMetadata, jsonLd } from "@/lib/seo";

type PageProps = { params: { slug: string } };

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const content = await readContent();
  const exam = examBySlug(published(content.exams), params.slug);
  if (!exam) {
    return { title: "Examination not found", robots: { index: false, follow: false } };
  }

  return buildPageMetadata({
    title: `${exam.name} — Eligibility, Syllabus & Selection`,
    ogTitle: `${exam.name} | Aharada Defence Academy`,
    description: `${exam.name} (${exam.short}): age ${exam.age}, qualification ${exam.qualification}. Written papers, physical standards, and selection stages.`,
    ogDescription: exam.summary,
    path: `/exams/${exam.slug}`,
  });
}

function Section({
  index,
  title,
  children,
}: {
  index: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="border-t border-forest/12 py-9 first:border-t-0 first:pt-0">
      <div className="flex items-baseline gap-4">
        <span className="font-mono text-[10.5px] tracking-[0.2em] text-olive">{index}</span>
        <h2 className="font-display text-xl uppercase tracking-wide text-forest sm:text-2xl">
          {title}
        </h2>
      </div>
      <div className="mt-5 sm:pl-10">{children}</div>
    </section>
  );
}

export default async function ExamDetailPage({ params }: PageProps) {
  const content = await readContent();
  const { settings } = content;
  const exams = published(content.exams);
  const exam = examBySlug(exams, params.slug);
  if (!exam) notFound();

  const family = categoryById(published(content.categories), exam.category);
  const related = relatedExams(exams, exam, 3);
  const programLabels = programLabelMap(content.programs);
  const breadcrumbs = [
    { label: "Examinations", href: "/exams" },
    { label: exam.name },
  ];

  const cleanUrl = settings.url.replace(/\/$/, "");
  const courseSchema = {
    "@context": "https://schema.org",
    "@type": "Course",
    name: `${exam.name} preparation`,
    description: exam.summary,
    url: `${cleanUrl}/exams/${exam.slug}`,
    provider: { "@id": `${cleanUrl}/#organization` },
    educationalCredentialAwarded: "Preparation for a government recruitment examination",
    hasCourseInstance: {
      "@type": "CourseInstance",
      courseMode: "onsite",
      courseWorkload: programLabels[exam.program] ?? exam.program,
    },
  };

  const examFaqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: `What is the age limit for ${exam.name}?`,
        acceptedAnswer: { "@type": "Answer", text: exam.age },
      },
      {
        "@type": "Question",
        name: `What educational qualification is required for ${exam.name}?`,
        acceptedAnswer: { "@type": "Answer", text: exam.qualification },
      },
      {
        "@type": "Question",
        name: `What are the selection stages for ${exam.name}?`,
        acceptedAnswer: {
          "@type": "Answer",
          text: exam.selection.join(" → ") || exam.summary,
        },
      },
    ],
  };

  const schemas = [
    courseSchema,
    examFaqSchema,
    breadcrumbSchema(settings.url, [
      { name: "Home", path: "/" },
      { name: "Examinations", path: "/exams" },
      { name: exam.name, path: `/exams/${exam.slug}` },
    ]),
  ];

  return (
    <>
      <article>
        <header className="camo-field relative overflow-hidden pb-14 pt-32 lg:pb-16 lg:pt-40">
          <div className="tactical-grid-light absolute inset-0 opacity-40" aria-hidden="true" />
          <div className="noise-layer" aria-hidden="true" />
          <div className="container-x relative">
            <Breadcrumbs tone="light" items={breadcrumbs} />
            <div className="mt-8 flex flex-wrap items-center gap-2">
              <span className="border border-white/25 px-3 py-1.5 font-mono text-[9.5px] uppercase tracking-[0.2em] text-white/70">
                {family.code} · {family.label}
              </span>
              {exam.forces.map((force) => (
                <span
                  key={force}
                  className="border border-olive/50 bg-olive/15 px-3 py-1.5 font-mono text-[9.5px] uppercase tracking-[0.2em] text-white/80"
                >
                  {force}
                </span>
              ))}
            </div>
            <h1 className="display-xl mt-6 max-w-4xl text-white">{exam.name}</h1>
            <p className="mt-4 max-w-2xl font-display text-lg uppercase tracking-wide text-white/55">
              {exam.short}
            </p>
            <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-white/60">
              {exam.summary}
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link href="/admission" className="btn-white group">
                Prepare for this entry
                <ArrowRight
                  size={14}
                  aria-hidden="true"
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </Link>
              <Link href={`/programs#${exam.program}`} className="btn-ghost-light">
                {programLabels[exam.program] ?? exam.program}
              </Link>
            </div>
          </div>
        </header>

        <div className="bg-paper py-14 lg:py-20">
          <div className="container-x grid gap-12 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-8">
              <Section index="01" title="Eligibility">
                <dl className="grid gap-px overflow-hidden border border-forest/12 bg-forest/12 sm:grid-cols-2">
                  <div className="bg-white p-5">
                    <dt className="font-mono text-[9.5px] uppercase tracking-[0.2em] text-steel">
                      Age eligibility
                    </dt>
                    <dd className="mt-2 text-[14.5px] leading-relaxed text-forest">{exam.age}</dd>
                  </div>
                  <div className="bg-white p-5">
                    <dt className="font-mono text-[9.5px] uppercase tracking-[0.2em] text-steel">
                      Educational qualification
                    </dt>
                    <dd className="mt-2 text-[14.5px] leading-relaxed text-forest">
                      {exam.qualification}
                    </dd>
                  </div>
                  <div className="bg-white p-5">
                    <dt className="font-mono text-[9.5px] uppercase tracking-[0.2em] text-steel">
                      Conducting authority
                    </dt>
                    <dd className="mt-2 text-[14.5px] leading-relaxed text-forest">{exam.body}</dd>
                  </div>
                  <div className="bg-white p-5">
                    <dt className="font-mono text-[9.5px] uppercase tracking-[0.2em] text-steel">
                      Posts / branches
                    </dt>
                    <dd className="mt-2 text-[14.5px] leading-relaxed text-forest">{exam.posts}</dd>
                  </div>
                </dl>
                {exam.verify ? (
                  <p className="mt-5 flex items-start gap-2.5 border border-olive/25 bg-olive/[0.06] p-4 text-[13px] leading-relaxed text-forest/80">
                    <Info size={15} className="mt-0.5 shrink-0 text-olive" aria-hidden="true" />
                    {exam.verify}
                  </p>
                ) : null}
              </Section>

              <Section index="02" title="Written examination">
                <ul className="divide-y divide-forest/10 border-y border-forest/10">
                  {exam.written.map((paper) => (
                    <li key={paper.paper} className="flex flex-col gap-1 py-4 sm:flex-row sm:justify-between sm:gap-8">
                      <p className="font-display text-[15px] uppercase tracking-wide text-forest">
                        {paper.paper}
                      </p>
                      <p className="max-w-md text-[13.5px] leading-relaxed text-steel sm:text-right">
                        {paper.detail}
                      </p>
                    </li>
                  ))}
                </ul>
              </Section>

              <Section index="03" title="Selection procedure">
                <ol className="space-y-4">
                  {exam.selection.map((stage, index) => (
                    <li key={stage} className="flex gap-4">
                      <span className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center border border-olive/40 font-mono text-[10px] text-olive">
                        {index + 1}
                      </span>
                      <p className="text-[14.5px] leading-relaxed text-forest/85">{stage}</p>
                    </li>
                  ))}
                </ol>
              </Section>

              <Section index="04" title="Interview requirements">
                <p className="text-[14.5px] leading-relaxed text-steel">{exam.interview}</p>
              </Section>

              <Section index="05" title="Physical standards">
                <div className="overflow-x-auto border border-forest/12">
                  <table className="w-full min-w-[520px] border-collapse text-left">
                    <caption className="sr-only">
                      Physical standards for {exam.name}
                    </caption>
                    <thead>
                      <tr className="bg-forest text-white">
                        <th scope="col" className="px-5 py-3 font-mono text-[9.5px] font-semibold uppercase tracking-[0.18em]">
                          Measure
                        </th>
                        <th scope="col" className="px-5 py-3 font-mono text-[9.5px] font-semibold uppercase tracking-[0.18em]">
                          Requirement
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-forest/10 bg-white">
                      {exam.physical.map((standard) => (
                        <tr key={standard.label}>
                          <th scope="row" className="w-40 px-5 py-4 align-top font-display text-[13px] font-normal uppercase tracking-wide text-forest">
                            {standard.label}
                          </th>
                          <td className="px-5 py-4 text-[13.5px] leading-relaxed text-steel">
                            {standard.value}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <p className="mt-3 text-[12px] leading-relaxed text-steel/80">
                  Standards vary by branch, gender, category and region. Confirm the exact figures in
                  the current official notification.
                </p>
              </Section>

              <Section index="06" title="Medical requirements">
                <p className="text-[14.5px] leading-relaxed text-steel">{exam.medical}</p>
                <p className="mt-3 text-[13px] leading-relaxed text-steel/80">
                  The academy&apos;s pre-admission screening is preliminary guidance only. It is not an
                  official medical fitness certification.
                </p>
              </Section>

              <Section index="07" title="Academy preparation">
                <Link
                  href={`/programs#${exam.program}`}
                  className="group flex items-center justify-between gap-6 border border-forest/15 bg-white p-6 transition-colors hover:border-olive/45"
                >
                  <div>
                    <p className="font-mono text-[9.5px] uppercase tracking-[0.2em] text-olive">
                      Related program
                    </p>
                    <p className="mt-2 font-display text-lg uppercase tracking-wide text-forest">
                      {programLabels[exam.program] ?? exam.program}
                    </p>
                    <p className="mt-2 text-[13px] leading-relaxed text-steel">
                      Written preparation, physical conditioning and interview training for this
                      entry.
                    </p>
                  </div>
                  <ArrowUpRight
                    size={18}
                    aria-hidden="true"
                    className="shrink-0 text-forest/40 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-olive"
                  />
                </Link>
              </Section>

              <div className="mt-4 flex items-start gap-3 border border-forest/15 bg-white p-5">
                <ShieldAlert size={18} className="mt-0.5 shrink-0 text-olive" aria-hidden="true" />
                <p className="text-[12.5px] leading-relaxed text-steel">
                  {settings.disclaimer}
                </p>
              </div>
            </div>

            <aside className="lg:col-span-4">
              <div className="space-y-6 lg:sticky lg:top-28">
                <div className="border border-forest/12 bg-white p-6">
                  <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-forest/60">
                    Quick facts
                  </p>
                  <dl className="mt-5 space-y-4 text-[13.5px]">
                    <div>
                      <dt className="font-mono text-[9.5px] uppercase tracking-[0.18em] text-steel">
                        Authority
                      </dt>
                      <dd className="mt-1 leading-relaxed text-forest">{exam.body}</dd>
                    </div>
                    <div>
                      <dt className="font-mono text-[9.5px] uppercase tracking-[0.18em] text-steel">
                        Age
                      </dt>
                      <dd className="mt-1 leading-relaxed text-forest">{exam.age}</dd>
                    </div>
                    <div>
                      <dt className="font-mono text-[9.5px] uppercase tracking-[0.18em] text-steel">
                        Qualification
                      </dt>
                      <dd className="mt-1 leading-relaxed text-forest">{exam.qualification}</dd>
                    </div>
                    <div>
                      <dt className="font-mono text-[9.5px] uppercase tracking-[0.18em] text-steel">
                        Forces
                      </dt>
                      <dd className="mt-1 leading-relaxed text-forest">{exam.forces.join(" · ")}</dd>
                    </div>
                  </dl>
                  <Link href="/admission" className="btn-primary mt-6 w-full text-[10px]">
                    Check eligibility
                  </Link>
                </div>

                <div className="bg-forest p-6 text-white">
                  <p className="font-mono text-[9.5px] uppercase tracking-[0.22em] text-white/40">
                    Before you apply
                  </p>
                  <p className="mt-4 text-[13px] leading-relaxed text-white/65">
                    Always read the current official notification from {exam.body}. Eligibility,
                    vacancies and physical standards change with every cycle.
                  </p>
                  <Link
                    href="/exams"
                    className="mt-5 inline-flex items-center gap-2 border-b border-olive pb-1 font-mono text-[10px] uppercase tracking-[0.18em] text-white"
                  >
                    All examinations
                    <ArrowRight size={12} aria-hidden="true" />
                  </Link>
                </div>

                {related.length ? (
                  <div className="border border-forest/12 bg-white p-6">
                    <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-forest/60">
                      Also in {family.label}
                    </p>
                    <ul className="mt-4 divide-y divide-forest/10">
                      {related.map((item: Exam) => (
                        <li key={item.slug}>
                          <Link
                            href={`/exams/${item.slug}`}
                            className="group flex items-center justify-between gap-3 py-3 text-[13.5px] text-forest/80 transition-colors hover:text-olive"
                          >
                            {item.name}
                            <ArrowRight
                              size={13}
                              aria-hidden="true"
                              className="text-forest/25 transition-transform group-hover:translate-x-0.5 group-hover:text-olive"
                            />
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : null}
              </div>
            </aside>
          </div>
        </div>
      </article>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd(schemas) }}
      />
    </>
  );
}
