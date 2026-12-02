import type { Metadata } from "next";
import { breadcrumbSchema, buildPageMetadata, jsonLd } from "@/lib/seo";
import Link from "next/link";
import { ArrowRight, ClipboardList, ExternalLink, Mail, MapPin, Phone, ShieldAlert } from "lucide-react";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { AdmissionForm } from "@/components/forms/AdmissionForm";
import { CampusMap } from "@/components/site/CampusMap";
import { published, readContent } from "@/lib/content/store";
import { pageCopyFor } from "@/lib/content/page-copy";
import { HeadlineLines } from "@/components/site/HeadlineLines";
import { campusLocation } from "@/lib/site";

export const dynamic = "force-dynamic";

export const metadata: Metadata = buildPageMetadata({
  title: "Admission & Enquiry",
  description:
    "Submit an admission enquiry for Foundation, Officer Entry, or Soldier & Police batches. Age, education, and physical benchmarks are checked first.",
  path: "/admission",
});

const steps = [
  {
    title: "Enquiry received",
    detail: "The admissions office reads the target examination and the student's current level.",
  },
  {
    title: "Eligibility confirmed",
    detail: "Age, qualification and the physical benchmark for that entry are checked against the current notification.",
  },
  {
    title: "Screening appointment",
    detail: "Height, chest, feet, knees, carrying angle, eyesight and colour vision are recorded as preliminary guidance.",
  },
  {
    title: "Batch allotment",
    detail: "The track is agreed with the family, and the reporting date and enrolment details are issued.",
  },
];

export default async function AdmissionPage() {
  const content = await readContent();
  const copy = pageCopyFor(content.pages, "admission");
  const { settings } = content;

  const howToSchema = {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: `How to apply for admission at ${settings.name}`,
    description:
      "Four-step admission and preliminary screening process for Foundation, Officer Entry, and Soldier & Police batches.",
    step: steps.map((step, index) => ({
      "@type": "HowToStep",
      position: index + 1,
      name: step.title,
      text: step.detail,
    })),
  };

  const schemas = [
    howToSchema,
    breadcrumbSchema(settings.url, [
      { name: "Home", path: "/" },
      { name: "Admission", path: "/admission" },
    ]),
  ];

  return (
    <>
      <section className="camo-field relative overflow-hidden pb-16 pt-32 lg:pb-20 lg:pt-40">
        <div className="tactical-grid-light absolute inset-0 opacity-40" aria-hidden="true" />
        <div className="noise-layer" aria-hidden="true" />
        <div className="container-x relative">
          <Breadcrumbs tone="light" items={[{ label: "Admission" }]} />
          <p className="eyebrow-light mt-8">{copy.eyebrow}</p>
          <h1 className="display-xl mt-5 max-w-3xl text-white">
            <HeadlineLines lines={copy.headline} />
          </h1>
          <p className="mt-6 max-w-2xl text-[15px] leading-relaxed text-white/60">{copy.intro}</p>
        </div>
      </section>

      <section className="bg-paper py-14 lg:py-20">
        <div className="container-x grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7 xl:col-span-8">
            <AdmissionForm
              categories={published(content.categories)}
              exams={published(content.exams)}
              programs={published(content.programs)}
              email={settings.email}
              academyName={settings.name}
            />
          </div>

          <aside className="lg:col-span-5 xl:col-span-4">
            <div className="space-y-6 lg:sticky lg:top-28">
              <div className="border border-forest/12 bg-white p-6">
                <div className="flex items-center gap-2.5">
                  <ClipboardList size={17} className="text-olive" aria-hidden="true" />
                  <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-forest/60">
                    What happens next
                  </p>
                </div>
                <ol className="mt-5 space-y-5">
                  {steps.map((step, index) => (
                    <li key={step.title} className="flex gap-3.5">
                      <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center border border-olive/40 font-mono text-[9.5px] text-olive">
                        {index + 1}
                      </span>
                      <div>
                        <p className="font-display text-[13.5px] uppercase tracking-wide text-forest">
                          {step.title}
                        </p>
                        <p className="mt-1 text-[12.5px] leading-relaxed text-steel">
                          {step.detail}
                        </p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="bg-forest p-6 text-white">
                <p className="font-mono text-[9.5px] uppercase tracking-[0.22em] text-white/40">
                  Admissions office
                </p>
                <ul className="mt-4 space-y-3 text-[13.5px] text-white/75">
                  <li>
                    <a
                      href={`mailto:${settings.email}`}
                      className="flex items-center gap-3 hover:text-white"
                    >
                      <Mail size={15} className="text-olive" aria-hidden="true" />
                      {settings.email}
                    </a>
                  </li>
                  <li>
                    <a
                      href={settings.phoneHref}
                      className="flex items-center gap-3 hover:text-white"
                    >
                      <Phone size={15} className="text-olive" aria-hidden="true" />
                      {settings.phone}
                    </a>
                  </li>
                  {settings.landline ? (
                    <li>
                      <a
                        href={settings.landlineHref || undefined}
                        className="flex items-center gap-3 hover:text-white"
                      >
                        <Phone size={15} className="text-olive" aria-hidden="true" />
                        {settings.landline}
                      </a>
                    </li>
                  ) : null}
                  <li className="flex items-start gap-3 border-t border-white/10 pt-3">
                    <MapPin size={15} className="mt-0.5 shrink-0 text-olive" aria-hidden="true" />
                    <div>
                      <span className="block leading-relaxed">
                        {settings.addressLines.join(", ")}
                      </span>
                      <a
                        href={campusLocation.mapSearchUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-1.5 inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-olive hover:text-white"
                      >
                        {campusLocation.dms}
                        <ExternalLink size={11} aria-hidden="true" />
                      </a>
                    </div>
                  </li>
                </ul>
                {settings.contactIsPlaceholder ? (
                  <p className="mt-4 text-[11px] leading-relaxed text-white/35">
                    Contact details are placeholders pending academy onboarding.
                  </p>
                ) : null}
                <Link
                  href="/exams"
                  className="mt-5 inline-flex items-center gap-2 border-b border-olive pb-1 font-mono text-[10px] uppercase tracking-[0.18em]"
                >
                  Check the directory
                  <ArrowRight size={12} aria-hidden="true" />
                </Link>
              </div>

              <div className="border border-forest/15 bg-white p-6">
                <div className="flex items-center gap-2.5">
                  <ClipboardList size={16} className="text-olive" aria-hidden="true" />
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-forest/60">
                    Full admission form
                  </p>
                </div>
                <p className="mt-3 text-[12.5px] leading-relaxed text-steel">
                  Ready to open an admission record? Complete the student admission and pre-medical
                  form with the candidate&apos;s target force, program track and education details.
                </p>
                <Link href="/admission-form" className="btn-primary mt-5 w-full justify-center">
                  Open admission form
                  <ArrowRight size={13} aria-hidden="true" />
                </Link>
              </div>

              <div className="border border-forest/15 bg-white p-6">
                <div className="flex items-center gap-2.5">
                  <ShieldAlert size={16} className="text-olive" aria-hidden="true" />
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-forest/60">
                    Please note
                  </p>
                </div>
                <p className="mt-3 text-[12.5px] leading-relaxed text-steel">
                  An enquiry is not an admission offer. Preliminary screening is guidance only, not
                  an official medical fitness certification, and the academy does not guarantee
                  selection in any examination.
                </p>
              </div>
            </div>
          </aside>
        </div>
      </section>

      <CampusMap academyName={settings.name} addressLines={settings.addressLines} />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd(schemas) }}
      />
    </>
  );
}
