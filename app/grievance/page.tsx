import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Clock, ExternalLink, Mail, MapPin, Phone, ShieldAlert } from "lucide-react";
import { LegalArticle } from "@/components/legal/LegalArticle";
import { published, readContent } from "@/lib/content/store";
import { campusLocation } from "@/lib/site";

export const dynamic = "force-dynamic";

async function findDocument() {
  const content = await readContent();
  return {
    content,
    document: published(content.legal).find((item) => item.slug === "grievance-redressal"),
  };
}

export async function generateMetadata(): Promise<Metadata> {
  const { document } = await findDocument();
  if (!document) {
    return { title: "Grievance redressal", robots: { index: false, follow: false } };
  }

  return buildPageMetadata({
    title: "Grievance Redressal",
    description: document.summary,
    path: "/grievance",
  });
}

export default async function GrievancePage() {
  const { content, document } = await findDocument();
  if (!document) notFound();

  const { settings } = content;
  const officer = settings.grievanceOfficer || "Data Protection & Grievance Officer";
  const responseDays = settings.grievanceResponseDays || "30";

  const contactCard = (
    <div className="mb-10 border border-forest/15 bg-white">
      <div className="border-b border-forest/10 bg-forest px-6 py-5 text-white">
        <p className="font-mono text-[9.5px] uppercase tracking-[0.22em] text-white/45">
          Grievance officer · DPDP Act, 2023
        </p>
        <p className="mt-3 font-display text-lg uppercase tracking-wide">{officer}</p>
      </div>

      <div className="grid gap-px bg-forest/10 sm:grid-cols-2">
        <div className="bg-white p-5">
          <div className="flex items-center gap-2 text-steel">
            <Mail size={14} className="text-olive" aria-hidden="true" />
            <p className="font-mono text-[9px] uppercase tracking-[0.18em]">Email</p>
          </div>
          {settings.grievanceEmail ? (
            <a
              href={`mailto:${settings.grievanceEmail}?subject=Data%20protection%20grievance`}
              className="mt-2 block break-words text-[14px] text-forest hover:text-olive"
            >
              {settings.grievanceEmail}
            </a>
          ) : (
            <p className="mt-2 text-[13.5px] text-steel">
              Write to the admissions office address published in the footer.
            </p>
          )}
        </div>

        <div className="bg-white p-5">
          <div className="flex items-center gap-2 text-steel">
            <Phone size={14} className="text-olive" aria-hidden="true" />
            <p className="font-mono text-[9px] uppercase tracking-[0.18em]">Telephone</p>
          </div>
          <p className="mt-2 text-[14px] text-forest">
            {settings.grievancePhone || settings.phone}
          </p>
        </div>

        <div className="bg-white p-5">
          <div className="flex items-center gap-2 text-steel">
            <MapPin size={14} className="text-olive" aria-hidden="true" />
            <p className="font-mono text-[9px] uppercase tracking-[0.18em]">By post</p>
          </div>
          <address className="mt-2 not-italic text-[13.5px] leading-relaxed text-forest">
            {officer}
            <br />
            {settings.name}
            {settings.addressLines.map((line) => (
              <span key={line}>
                <br />
                {line}
              </span>
            ))}
          </address>
          <a
            href={campusLocation.mapSearchUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-olive hover:text-forest"
          >
            {campusLocation.dms} · Google Maps
            <ExternalLink size={11} aria-hidden="true" />
          </a>
        </div>

        <div className="bg-white p-5">
          <div className="flex items-center gap-2 text-steel">
            <Clock size={14} className="text-olive" aria-hidden="true" />
            <p className="font-mono text-[9px] uppercase tracking-[0.18em]">Response target</p>
          </div>
          <p className="mt-2 text-[14px] text-forest">
            Acknowledgement in 7 working days
            <br />
            Resolution target {responseDays} days
          </p>
        </div>
      </div>

      <div className="flex flex-col gap-4 border-t border-forest/10 px-6 py-5 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-md text-[11.5px] leading-relaxed text-steel/80">
          {settings.contactIsPlaceholder
            ? "These contact details are placeholders pending academy onboarding. Replace them in Admin → Site settings before launch."
            : "The statutory time limits under the DPDP Act and its rules apply if a response takes longer."}
        </p>
        <div className="flex flex-wrap items-center gap-4">
          {settings.grievanceEmail ? (
            <a
              href={`mailto:${settings.grievanceEmail}?subject=Data%20protection%20grievance`}
              className="btn-primary text-[10px]"
            >
              Email the officer
            </a>
          ) : null}
          <Link
            href="/privacy"
            className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-olive hover:text-forest"
          >
            Privacy notice
            <ArrowRight size={12} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  );

  const escalation = (
    <div className="mt-10 border border-olive/30 bg-olive/[0.06] p-5">
      <div className="flex items-start gap-3">
        <ShieldAlert size={17} className="mt-0.5 shrink-0 text-olive" aria-hidden="true" />
        <div>
          <p className="font-display text-[13.5px] uppercase tracking-wide text-forest">
            Not resolved? You can go to the Data Protection Board of India.
          </p>
          <p className="mt-2 text-[12.5px] leading-relaxed text-steel">
            If the grievance is not resolved within the prescribed time, or you are not satisfied
            with the outcome, you may complain to the Data Protection Board of India under the
            Digital Personal Data Protection Act, 2023. You do not need the academy&apos;s
            permission, and raising a grievance here does not take that right away.
          </p>
        </div>
      </div>
    </div>
  );

  return (
    <LegalArticle
      document={document}
      settings={settings}
      canonicalPath="/grievance"
      eyebrow="Data protection · Grievance redressal"
      beforeContent={
        <>
          {contactCard}
          {escalation}
        </>
      }
    />
  );
}
