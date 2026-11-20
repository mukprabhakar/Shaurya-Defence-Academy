import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ClipboardList, FileCheck2, ShieldAlert } from "lucide-react";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { AdmissionApplicationForm } from "@/components/forms/AdmissionApplicationForm";
import { openGraphBase } from "@/lib/seo";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Student Admission & Pre-Medical Form",
  description:
    "Submit the full student admission and pre-medical screening form — target force, program track, personal and guardian details, education, and the candidate undertaking.",
  alternates: { canonical: "/admission-form" },
  openGraph: {
    ...openGraphBase,
    url: "/admission-form",
    title: "Student Admission & Pre-Medical Form | Aharada Defence Academy",
  },
};

const documents = [
  "Class 10 marksheet and certificate",
  "Class 12 / graduation marksheets",
  "Aadhaar or government photo identity",
  "Domicile and category certificate, where applicable",
  "Four recent passport photographs",
  "Medical fitness certificate, where already issued",
];

export default function AdmissionFormPage() {
  return (
    <>
      <section className="camo-field relative overflow-hidden pb-14 pt-32 lg:pb-16 lg:pt-40">
        <div className="tactical-grid-light absolute inset-0 opacity-40" aria-hidden="true" />
        <div className="noise-layer" aria-hidden="true" />
        <div className="container-x relative">
          <Breadcrumbs tone="light" items={[{ label: "Admission", href: "/admission" }, { label: "Admission form" }]} />
          <p className="eyebrow-light mt-8">Student admission &amp; pre-medical screening</p>
          <h1 className="display-xl mt-5 max-w-3xl text-white">Admission form</h1>
          <p className="mt-6 max-w-2xl text-[15px] leading-relaxed text-white/60">
            Complete the form below to open an admission record with the academy office. Sections 1
            to 3 and the undertaking are filled by the candidate or guardian; the pre-medical
            screening in section 4 is recorded by the academy medical cell at the screening
            appointment.
          </p>
        </div>
      </section>

      <section className="bg-paper py-12 lg:py-16">
        <div className="container-x grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-8 xl:col-span-9">
            <AdmissionApplicationForm />
          </div>

          <aside className="lg:col-span-4 xl:col-span-3">
            <div className="space-y-6 lg:sticky lg:top-28">
              <div className="border border-forest/12 bg-white p-6">
                <div className="flex items-center gap-2.5">
                  <FileCheck2 size={16} className="text-olive" aria-hidden="true" />
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-forest/60">
                    Documents to carry
                  </p>
                </div>
                <ul className="mt-4 space-y-2.5 text-[12.5px] leading-relaxed text-steel">
                  {documents.map((item) => (
                    <li key={item} className="flex gap-2">
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-olive" aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>
                <p className="mt-4 text-[11.5px] leading-relaxed text-steel">
                  Originals are verified at the office; carry one set of photocopies for the
                  candidate record.
                </p>
              </div>

              <div className="bg-forest p-6 text-white">
                <div className="flex items-center gap-2.5">
                  <ClipboardList size={16} className="text-olive" aria-hidden="true" />
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/45">
                    Pre-medical screening
                  </p>
                </div>
                <p className="mt-3 text-[12.5px] leading-relaxed text-white/65">
                  Height, weight, chest, vision, colour vision, knee and spine checks, and the
                  physical test timings are recorded in person. Keep the screening appointment the
                  office confirms.
                </p>
                <Link
                  href="/admission"
                  className="mt-5 inline-flex items-center gap-2 border-b border-olive pb-1 font-mono text-[10px] uppercase tracking-[0.18em] text-white/85"
                >
                  Ask a question
                  <ArrowRight size={12} aria-hidden="true" />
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
                  This form opens an admission record; it is not an admission offer. Preliminary
                  screening is guidance only and not an official medical fitness certification.
                </p>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
