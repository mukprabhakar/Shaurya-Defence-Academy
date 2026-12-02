import Link from "next/link";
import {
  ArrowUpRight,
  Facebook,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Twitter,
  Youtube,
} from "lucide-react";
import { BrandLockup } from "@/components/ui/BrandMark";
import type { ExamCategory } from "@/lib/exams";
import { campusLocation, socialHref, type SiteSettings } from "@/lib/site";

/** Footer social profiles, hidden when the academy has not published a URL. */
function SocialRow({ settings }: { settings: SiteSettings }) {
  const profiles = [
    { label: "Facebook", href: socialHref(settings.socialFacebook), Icon: Facebook },
    { label: "LinkedIn", href: socialHref(settings.socialLinkedin), Icon: Linkedin },
    { label: "Instagram", href: socialHref(settings.socialInstagram), Icon: Instagram },
    { label: "YouTube", href: socialHref(settings.socialYoutube), Icon: Youtube },
    { label: "X (Twitter)", href: socialHref(settings.socialTwitter), Icon: Twitter },
  ].filter((profile) => profile.href !== "");

  if (profiles.length === 0) return null;

  return (
    <ul className="mt-6 flex flex-wrap items-center gap-2.5">
      {profiles.map(({ label, href, Icon }) => (
        <li key={label}>
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${settings.shortName} on ${label}`}
            title={label}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 text-white/70 transition-colors hover:border-white/60 hover:bg-white/10 hover:text-white"
          >
            <Icon size={16} aria-hidden="true" />
          </a>
        </li>
      ))}
    </ul>
  );
}

const academyLinks = [
  { label: "About the Academy", href: "/about" },
  { label: "Our Team", href: "/team" },
  { label: "Advisory Committee", href: "/advisory-committee" },
  { label: "Training Programs", href: "/programs" },
  { label: "Physical Training", href: "/physical-training" },
  { label: "Examination Directory", href: "/exams" },
  { label: "Blog", href: "/blog" },
  { label: "News", href: "/news" },
  { label: "Results", href: "/results" },
  { label: "Gallery", href: "/gallery" },
  { label: "Eligibility Calculator", href: "/eligibility-calculator" },
  { label: "Admission Enquiry", href: "/admission" },
  { label: "Admission Form", href: "/admission-form" },
  { label: "Privacy Notice", href: "/privacy" },
  { label: "Grievance Redressal", href: "/grievance" },
];

export function Footer({
  settings,
  categories,
}: {
  settings: SiteSettings;
  categories: ExamCategory[];
}) {
  return (
    <footer className="camo-field relative overflow-hidden text-white">
      <div className="noise-layer" aria-hidden="true" />
      <div className="tactical-grid-light absolute inset-0 opacity-60" aria-hidden="true" />
      <div className="container-x relative pt-20 pb-12 lg:pt-24 lg:pb-14">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Link
              href="/"
              className="inline-block transition-opacity hover:opacity-90"
              aria-label={`${settings.name} — home`}
            >
              <BrandLockup className="h-20 sm:h-24 lg:h-[96px]" />
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/60">
              Structured preparation for officer entries, Agniveer and police recruitment, and
              defence boarding schools — academic, physical and interview training under one
              discipline.
            </p>
            <p className="mt-5 font-display text-sm uppercase tracking-[0.24em] text-white/80">
              {settings.tagline}
            </p>
            <SocialRow settings={settings} />
          </div>

          <div className="lg:col-span-3">
            <h2 className="font-mono text-[10.5px] uppercase tracking-[0.24em] text-white/45">
              Examinations
            </h2>
            <ul className="mt-4 space-y-2.5">
              {categories.map((category) => (
                <li key={category.id}>
                  <Link
                    href={`/exams?category=${category.id}`}
                    className="text-sm text-white/70 transition-colors hover:text-white"
                  >
                    {category.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h2 className="font-mono text-[10.5px] uppercase tracking-[0.24em] text-white/45">
              Academy
            </h2>
            <ul className="mt-4 space-y-2 text-[13px]">
              {academyLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-white/70 transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h2 className="font-mono text-[10.5px] uppercase tracking-[0.24em] text-white/45">
              Contact
            </h2>
            <ul className="mt-4 space-y-3 text-sm text-white/70">
              <li className="flex items-start gap-3">
                <Mail size={15} className="mt-0.5 shrink-0 text-olive" aria-hidden="true" />
                <a href={`mailto:${settings.email}`} className="transition-colors hover:text-white">
                  {settings.email}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Phone size={15} className="mt-0.5 shrink-0 text-olive" aria-hidden="true" />
                <a href={settings.phoneHref} className="transition-colors hover:text-white">
                  {settings.phone}
                </a>
              </li>
              {settings.landline ? (
                <li className="flex items-start gap-3">
                  <Phone size={15} className="mt-0.5 shrink-0 text-olive" aria-hidden="true" />
                  <a
                    href={settings.landlineHref || undefined}
                    className="transition-colors hover:text-white"
                  >
                    {settings.landline}
                  </a>
                </li>
              ) : null}
              <li className="flex items-start gap-3">
                <MapPin size={15} className="mt-0.5 shrink-0 text-olive" aria-hidden="true" />
                <span>
                  {settings.addressLines.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                  <a
                    href={campusLocation.mapSearchUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1.5 inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-olive transition-colors hover:text-white"
                  >
                    {campusLocation.dms} · Google Maps
                    <ArrowUpRight size={12} aria-hidden="true" />
                  </a>
                </span>
              </li>
            </ul>
            {settings.contactIsPlaceholder ? (
              <p className="mt-3 text-[11px] leading-relaxed text-white/40">
                Contact details are placeholders to be replaced by the academy administration.
              </p>
            ) : null}
            <Link
              href="/admission"
              className="mt-4 inline-flex items-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.2em] text-white"
            >
              Admission enquiry
              <ArrowUpRight size={13} aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="mt-10 border-t border-white/12 pt-6">
          <p className="max-w-4xl text-[11.5px] leading-relaxed text-white/40">
            {settings.disclaimer}
          </p>
          <div className="mt-6 flex flex-col gap-3 font-mono text-[10px] uppercase tracking-[0.2em] text-white/35 sm:flex-row sm:items-center sm:justify-between">
            <p>© {new Date().getFullYear()} {settings.name}. All rights reserved.</p>
            <div className="flex flex-wrap items-center gap-5">
              <Link href="/exams" className="transition-colors hover:text-white/70">
                Examination directory
              </Link>
              <Link href="/blog" className="transition-colors hover:text-white/70">
                Blog
              </Link>
              <Link href="/news" className="transition-colors hover:text-white/70">
                News
              </Link>
              <Link href="/gallery" className="transition-colors hover:text-white/70">
                Gallery
              </Link>
              <Link href="/fees" className="transition-colors hover:text-white/70">
                Fees
              </Link>
              <Link href="/handbook" className="transition-colors hover:text-white/70">
                Handbook
              </Link>
              <Link href="/admission" className="transition-colors hover:text-white/70">
                Admission
              </Link>
              <Link href="/privacy" className="transition-colors hover:text-white/70">
                Privacy
              </Link>
              <Link href="/grievance" className="transition-colors hover:text-white/70">
                Grievance
              </Link>
              <Link href="/policies" className="transition-colors hover:text-white/70">
                Policies
              </Link>
              <Link href="/terms" className="transition-colors hover:text-white/70">
                Terms
              </Link>
              <Link href="/sitemap.xml" className="transition-colors hover:text-white/70">
                Sitemap
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
