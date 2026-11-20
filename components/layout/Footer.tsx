import Link from "next/link";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { BrandLockup } from "@/components/ui/BrandMark";
import type { ExamCategory } from "@/lib/exams";
import type { SiteSettings } from "@/lib/site";

const academyLinks = [
  { label: "About the Academy", href: "/about" },
  { label: "Our Team", href: "/team" },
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
      <div className="container-x relative py-16 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <BrandLockup className="h-16" />
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-white/60">
              Structured preparation for officer entries, Agniveer and police recruitment, and
              defence boarding schools — academic, physical and interview training under one
              discipline.
            </p>
            <p className="mt-6 font-display text-sm uppercase tracking-[0.24em] text-white/80">
              {settings.tagline}
            </p>
          </div>

          <div className="lg:col-span-3">
            <h2 className="font-mono text-[10.5px] uppercase tracking-[0.24em] text-white/45">
              Examinations
            </h2>
            <ul className="mt-5 space-y-3">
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
            <ul className="mt-5 space-y-3">
              {academyLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/70 transition-colors hover:text-white"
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
            <ul className="mt-5 space-y-4 text-sm text-white/70">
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
              <li className="flex items-start gap-3">
                <MapPin size={15} className="mt-0.5 shrink-0 text-olive" aria-hidden="true" />
                <span>
                  {settings.addressLines.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </span>
              </li>
            </ul>
            {settings.contactIsPlaceholder ? (
              <p className="mt-4 text-[11px] leading-relaxed text-white/40">
                Contact details are placeholders to be replaced by the academy administration.
              </p>
            ) : null}
            <Link
              href="/admission"
              className="mt-5 inline-flex items-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.2em] text-white"
            >
              Admission enquiry
              <ArrowUpRight size={13} aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="mt-14 border-t border-white/12 pt-7">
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
