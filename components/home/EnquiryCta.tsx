import Link from "next/link";
import { ArrowRight, ExternalLink, Mail, MapPin, Phone } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { readContent } from "@/lib/content/store";
import { campusLocation } from "@/lib/site";

export async function EnquiryCta() {
  const { settings } = await readContent();
  return (
    <section className="relative overflow-hidden bg-white pb-20 lg:pb-28">
      <div className="container-x">
        <Reveal>
          <div className="camo-field relative overflow-hidden px-6 py-14 sm:px-12 lg:px-16 lg:py-20">
            <div className="noise-layer" aria-hidden="true" />
            <div className="tactical-grid-light absolute inset-0 opacity-50" aria-hidden="true" />
            <div className="relative grid gap-10 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-7">
                <p className="eyebrow-light">Admission enquiry</p>
                <h2 className="display-lg mt-5 text-white">
                  The selection centre
                  <br />
                  does not wait.
                </h2>
                <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-white/60">
                  Share the student&apos;s details and target entry. The admissions office responds with
                  the next available batch, the screening appointment and the documents required at
                  enrolment.
                </p>
                <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                  <Link href="/admission" className="btn-white group">
                    Begin your journey
                    <ArrowRight
                      size={14}
                      aria-hidden="true"
                      className="transition-transform duration-300 group-hover:translate-x-1"
                    />
                  </Link>
                  <Link href="/exams" className="btn-ghost-light">
                    Browse examinations
                  </Link>
                </div>
              </div>
              <div className="lg:col-span-5 lg:pl-10">
                <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-white/40">
                  Direct lines
                </p>
                <ul className="mt-5 space-y-4 border-t border-white/15 pt-5">
                  <li>
                    <a
                      href={`mailto:${settings.email}`}
                      className="flex items-center gap-3 text-sm text-white/75 transition-colors hover:text-white"
                    >
                      <Mail size={15} className="text-olive" aria-hidden="true" />
                      {settings.email}
                    </a>
                  </li>
                  <li>
                    <a
                      href={settings.phoneHref}
                      className="flex items-center gap-3 text-sm text-white/75 transition-colors hover:text-white"
                    >
                      <Phone size={15} className="text-olive" aria-hidden="true" />
                      {settings.phone}
                    </a>
                  </li>
                  {settings.landline ? (
                    <li>
                      <a
                        href={settings.landlineHref || undefined}
                        className="flex items-center gap-3 text-sm text-white/75 transition-colors hover:text-white"
                      >
                        <Phone size={15} className="text-olive" aria-hidden="true" />
                        {settings.landline}
                      </a>
                    </li>
                  ) : null}
                  <li>
                    <a
                      href={campusLocation.mapSearchUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-start gap-3 text-sm text-white/75 transition-colors hover:text-white"
                    >
                      <MapPin size={15} className="mt-0.5 shrink-0 text-olive" aria-hidden="true" />
                      <span>
                        <span className="block">{settings.addressLines.join(", ")}</span>
                        <span className="mt-1 inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-olive">
                          {campusLocation.dms} · Google Maps
                          <ExternalLink size={11} aria-hidden="true" />
                        </span>
                      </span>
                    </a>
                  </li>
                </ul>
                {settings.contactIsPlaceholder ? (
                  <p className="mt-5 text-[11px] leading-relaxed text-white/35">
                    Contact details are placeholders pending academy onboarding.
                  </p>
                ) : null}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
