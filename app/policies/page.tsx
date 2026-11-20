import type { Metadata } from "next";
import { openGraphBase } from "@/lib/seo";
import Link from "next/link";
import { ArrowRight, FileText, Lock, ShieldCheck } from "lucide-react";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { formatDate } from "@/lib/content/presentation";
import { published, readContent } from "@/lib/content/store";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Privacy, Policies & Grievance Redressal",
  description:
    "The academy's privacy and data protection notice, grievance redressal procedure, terms of use and cookie notice, published under the Digital Personal Data Protection Act, 2023 and the Information Technology Act, 2000.",
  alternates: { canonical: "/policies" },
  openGraph: { ...openGraphBase,
    url: "/policies",
    title: "Policies | Aharada Defence Academy",
    description:
      "Privacy notice, grievance redressal, terms of use and cookie notice for the academy's website.",
  },
};

export default async function PoliciesPage() {
  const content = await readContent();
  const { settings } = content;
  const documents = published(content.legal);

  return (
    <>
      <section className="camo-field relative overflow-hidden pb-14 pt-32 lg:pb-16 lg:pt-40">
        <div className="tactical-grid-light absolute inset-0 opacity-40" aria-hidden="true" />
        <div className="noise-layer" aria-hidden="true" />
        <div className="container-x relative">
          <Breadcrumbs tone="light" items={[{ label: "Policies" }]} />
          <p className="eyebrow-light mt-8">Legal &amp; compliance</p>
          <h1 className="display-xl mt-5 max-w-3xl text-white">
            Privacy, policies and
            <br />
            grievance redressal.
          </h1>
          <p className="mt-6 max-w-2xl text-[15px] leading-relaxed text-white/60">
            How the academy collects and protects personal data, the terms on which this website is
            provided, and how to raise a grievance. Published under the Digital Personal Data
            Protection Act, 2023 and the Information Technology Act, 2000.
          </p>
        </div>
      </section>

      <section className="bg-paper py-14 lg:py-20">
        <div className="container-x grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-8">
            <div className="border border-forest/12 bg-white">
              <div className="border-b border-forest/10 px-6 py-5">
                <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-forest/60">
                  Published documents
                </p>
              </div>
              {documents.length === 0 ? (
                <p className="px-6 py-8 text-[14px] leading-relaxed text-steel">
                  No policy document has been published yet.
                </p>
              ) : (
                <ul className="divide-y divide-forest/10">
                  {documents.map((document) => (
                    <li key={document.id}>
                      <Link
                        href={`/policies/${document.slug}`}
                        className="group flex flex-col gap-2 px-6 py-5 transition-colors hover:bg-paper"
                      >
                        <span className="flex items-center gap-2.5">
                          <FileText size={15} className="shrink-0 text-olive" aria-hidden="true" />
                          <span className="font-display text-[15.5px] uppercase tracking-wide text-forest">
                            {document.title}
                          </span>
                        </span>
                        <span className="text-[13px] leading-relaxed text-steel">
                          {document.summary}
                        </span>
                        <span className="flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.16em] text-steel/70">
                          Last updated {formatDate(document.updated)}
                          <ArrowRight
                            size={12}
                            aria-hidden="true"
                            className="text-forest/30 transition-transform group-hover:translate-x-0.5 group-hover:text-olive"
                          />
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className="mt-6 border border-forest/15 bg-white p-6">
              <div className="flex items-center gap-2.5">
                <ShieldCheck size={17} className="text-olive" aria-hidden="true" />
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-forest/60">
                  Your data rights
                </p>
              </div>
              <p className="mt-4 text-[13.5px] leading-relaxed text-steel">
                You may ask for a summary of the personal data held about you, ask for it to be
                corrected or completed, ask for it to be erased, nominate someone to exercise your
                rights, or withdraw consent to processing. Requests are handled by the grievance
                officer, and there is no charge.
              </p>
              <Link
                href="/grievance"
                className="mt-5 inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-olive hover:text-forest"
              >
                Contact the grievance officer
                <ArrowRight size={12} aria-hidden="true" />
              </Link>
            </div>
          </div>

          <aside className="lg:col-span-4">
            <div className="space-y-6 lg:sticky lg:top-28">
              <div className="bg-forest p-6 text-white">
                <div className="flex items-center gap-2.5">
                  <Lock size={16} className="text-olive" aria-hidden="true" />
                  <p className="font-mono text-[9.5px] uppercase tracking-[0.22em] text-white/45">
                    Grievance officer
                  </p>
                </div>
                <p className="mt-4 font-display text-[15px] uppercase tracking-wide">
                  {settings.grievanceOfficer || "Data Protection & Grievance Officer"}
                </p>
                <ul className="mt-3 space-y-1.5 text-[13px] text-white/70">
                  {settings.grievanceEmail ? (
                    <li>
                      <a href={`mailto:${settings.grievanceEmail}`} className="hover:text-white">
                        {settings.grievanceEmail}
                      </a>
                    </li>
                  ) : null}
                  {settings.grievancePhone ? <li>{settings.grievancePhone}</li> : null}
                </ul>
                <p className="mt-4 text-[11.5px] leading-relaxed text-white/45">
                  Target response: {settings.grievanceResponseDays || "30"} days, within the period
                  prescribed under the DPDP Act.
                </p>
                <Link
                  href="/grievance"
                  className="mt-5 inline-flex items-center gap-2 border-b border-olive pb-1 font-mono text-[10px] uppercase tracking-[0.18em] text-white"
                >
                  Grievance redressal
                  <ArrowRight size={12} aria-hidden="true" />
                </Link>
              </div>

              <div className="border border-forest/15 bg-white p-6">
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-forest/60">
                  Shortcuts
                </p>
                <ul className="mt-4 space-y-2.5 text-[13.5px]">
                  {[
                    { href: "/privacy", label: "Privacy & data protection notice" },
                    { href: "/grievance", label: "Grievance redressal" },
                    { href: "/terms", label: "Terms of use" },
                    { href: "/policies/cookie-notice", label: "Cookie notice" },
                  ].map((item) => (
                    <li key={item.href}>
                      <Link href={item.href} className="text-forest/75 hover:text-olive">
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
