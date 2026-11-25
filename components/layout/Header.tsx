"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, ChevronDown, Menu, X } from "lucide-react";
import { BrandMark, NavbarLogo } from "@/components/ui/BrandMark";
import { LanguageSwitch } from "@/components/layout/LanguageSwitch";
import type { CategoryId, ExamCategory } from "@/lib/exams";
import { moreNav, primaryNav, safeHref, type SiteSettings } from "@/lib/site";

/**
 * The menu only needs a name and a link for each examination. Sending the whole
 * record (papers, physical standards, selection stages) would ship every exam's
 * full text to the browser on every page.
 */
export type NavExam = { slug: string; name: string; category: CategoryId };

export function Header({
  settings,
  categories,
  exams,
}: {
  settings: SiteSettings;
  categories: ExamCategory[];
  exams: NavExam[];
}) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const onHome = pathname === "/";
  const solid = scrolled || !onHome || megaOpen;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMegaOpen(false);
    setMoreOpen(false);
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMegaOpen(false);
        setMoreOpen(false);
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const openMega = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setMegaOpen(true);
  };

  const scheduleClose = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setMegaOpen(false), 140);
  };

  const textTone = solid ? "text-forest" : "text-white";
  const navTone = solid
    ? "text-forest/75 hover:text-olive"
    : "text-white/75 hover:text-white";

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div
        className={`hidden overflow-hidden border-b transition-all duration-500 lg:block ${
          solid
            ? "h-0 border-transparent bg-forest opacity-0"
            : "h-9 border-white/10 bg-forest/40 opacity-100 backdrop-blur-sm"
        }`}
      >
        <div className="container-x flex h-9 items-center justify-between font-mono text-[10px] uppercase tracking-[0.22em] text-white/60">
          <p>Indian defence · paramilitary · police preparation · Sainik School </p>
          <div className="flex items-center gap-6">
            <span className="text-white/45">{settings.announcement}</span>
            {settings.announcementLinkLabel ? (
              <Link
                href={safeHref(settings.announcementHref, "/admission")}
                className="text-white transition-colors hover:text-white/70"
              >
                {settings.announcementLinkLabel}
              </Link>
            ) : null}
          </div>
        </div>
      </div>

      <div
        className={`relative transition-all duration-500 ${
          solid
            ? "border-b border-forest/10 bg-paper shadow-sm"
            : "border-b border-transparent bg-transparent"
        }`}
        onMouseLeave={scheduleClose}
      >
        <div className="container-x flex h-[76px] items-center justify-between gap-6 lg:h-[88px]">
          <Link
            href="/"
            className="group flex shrink-0 items-center py-1 transition-transform duration-200 hover:opacity-95"
            aria-label={`${settings.name} — home`}
          >
            <NavbarLogo solid={solid} priority />
            <span className="sr-only">{settings.name}</span>
          </Link>

          <nav className="hidden items-center gap-3.5 xl:gap-5 2xl:gap-7 lg:flex" aria-label="Primary">
            {primaryNav.map((item) => {
              const active =
                item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
              const isMega = item.href === "/exams";
              return (
                <div key={item.href} className="relative">
                  {isMega ? (
                    <button
                      type="button"
                      onMouseEnter={openMega}
                      onFocus={openMega}
                      onClick={() => setMegaOpen((value) => !value)}
                      aria-expanded={megaOpen}
                      aria-haspopup="true"
                      className={`flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.2em] whitespace-nowrap transition-colors ${
                        active
                          ? solid
                            ? "text-olive font-semibold"
                            : "text-white font-semibold"
                          : solid
                          ? "text-forest/75 hover:text-olive"
                          : "text-white/75 hover:text-white"
                      }`}
                    >
                      {item.label}
                      <ChevronDown
                        size={13}
                        className={`transition-transform ${megaOpen ? "rotate-180" : ""}`}
                        aria-hidden="true"
                      />
                    </button>
                  ) : (
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      className={`font-mono text-[11px] uppercase tracking-[0.2em] whitespace-nowrap transition-colors ${
                        active
                          ? solid
                            ? "text-olive font-semibold"
                            : "text-white font-semibold"
                          : navTone
                      }`}
                    >
                      {item.label}
                    </Link>
                  )}
                </div>
              );
            })}

            <div className="relative">
              <button
                type="button"
                onMouseEnter={() => setMoreOpen(true)}
                onFocus={() => setMoreOpen(true)}
                onClick={() => setMoreOpen((value) => !value)}
                aria-expanded={moreOpen}
                aria-haspopup="true"
                className={`flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.2em] whitespace-nowrap transition-colors ${
                  moreOpen
                    ? solid
                      ? "text-olive font-semibold"
                      : "text-white font-semibold"
                    : solid
                    ? "text-forest/75 hover:text-olive"
                    : "text-white/75 hover:text-white"
                }`}
              >
                More
                <ChevronDown
                  size={13}
                  className={`transition-transform ${moreOpen ? "rotate-180" : ""}`}
                  aria-hidden="true"
                />
              </button>
              {moreOpen ? (
                <div
                  className="absolute right-[-16px] top-full w-[248px] border border-forest/15 bg-paper p-2 shadow-plaque"
                  onMouseLeave={() => setMoreOpen(false)}
                >
                  {moreNav.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="block px-3 py-2.5 font-mono text-[10.5px] uppercase tracking-[0.18em] text-forest/75 transition-colors hover:bg-white hover:text-olive"
                      aria-current={pathname.startsWith(item.href) ? "page" : undefined}
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              ) : null}
            </div>
          </nav>

          <div className="hidden items-center gap-4 lg:flex">
            <LanguageSwitch tone={solid ? "solid" : "light"} />
            <Link
              href="/admission"
              className={`btn shrink-0 whitespace-nowrap px-5 py-3 text-[10px] ${
                solid
                  ? "border-olive bg-olive text-white hover:bg-forest"
                  : "border-white bg-white text-forest hover:bg-paper"
              }`}
            >
              Enquire Now
              <ArrowRight size={13} aria-hidden="true" />
            </Link>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label="Open navigation menu"
            aria-expanded={mobileOpen}
            className={`grid h-11 w-11 place-items-center border lg:hidden ${
              solid ? "border-forest/20 text-forest" : "border-white/30 text-white"
            }`}
          >
            <Menu size={18} aria-hidden="true" />
          </button>
        </div>

        {megaOpen ? (
          <div
            className="absolute inset-x-0 top-full hidden border-b border-forest/15 bg-paper shadow-plaque lg:block"
            onMouseEnter={openMega}
            onMouseLeave={scheduleClose}
          >
            <div className="container-x grid grid-cols-12 gap-8 py-9">
              <div className="col-span-3 border-r border-forest/10 pr-8">
                <p className="eyebrow">Examination directory</p>
                <p className="mt-4 font-display text-2xl uppercase leading-tight text-forest">
                  {exams.length} entries across five families
                </p>
                <p className="mt-3 text-sm leading-relaxed text-steel">
                  Filter by qualification, age band and force, then open any entry for its
                  eligibility, physical standards and selection stages.
                </p>
                <Link
                  href="/exams"
                  className="mt-6 inline-flex items-center gap-2 border-b border-olive pb-1 font-mono text-[10.5px] uppercase tracking-[0.2em] text-olive"
                >
                  Browse all examinations
                  <ArrowRight size={13} aria-hidden="true" />
                </Link>
              </div>
              <div className="col-span-9 grid grid-cols-3 gap-x-8 gap-y-7">
                {categories.map((category) => {
                  const entries = exams.filter((exam) => exam.category === category.id);
                  return (
                    <div key={category.id}>
                      <Link
                        href={`/exams?category=${category.id}`}
                        className="flex items-baseline gap-2 font-display text-[13px] uppercase tracking-[0.12em] text-forest transition-colors hover:text-olive"
                      >
                        <span className="font-mono text-[10px] text-olive">{category.code}</span>
                        {category.label}
                      </Link>
                      <ul className="mt-3 space-y-2">
                        {entries.slice(0, 4).map((exam) => (
                          <li key={exam.slug}>
                            <Link
                              href={`/exams/${exam.slug}`}
                              className="text-[13px] leading-snug text-steel transition-colors hover:text-forest"
                            >
                              {exam.name}
                            </Link>
                          </li>
                        ))}
                        <li>
                          <Link
                            href={`/exams?category=${category.id}`}
                            className="font-mono text-[10px] uppercase tracking-[0.16em] text-olive"
                          >
                            +{entries.length} entries
                          </Link>
                        </li>
                      </ul>
                    </div>
                  );
                })}
                <div className="col-span-2 flex items-center justify-between gap-6 border border-forest/12 bg-white px-6 py-5">
                  <div>
                    <p className="font-display text-sm uppercase tracking-wide text-forest">
                      Not sure which entry fits?
                    </p>
                    <p className="mt-1 text-[13px] text-steel">
                      Screening and counselling before batch allotment.
                    </p>
                  </div>
                  <Link href="/admission" className="btn-primary shrink-0 px-4 py-2.5 text-[10px]">
                    Enquire
                  </Link>
                </div>
              </div>
            </div>
          </div>
        ) : null}
      </div>

      {mobileOpen ? (
        <div className="fixed inset-0 z-[60] flex flex-col bg-forest text-white lg:hidden">
          <div className="container-x flex h-[76px] shrink-0 items-center justify-between">
            <Link
              href="/"
              onClick={() => setMobileOpen(false)}
              className="flex items-center"
              aria-label={`${settings.name} — home`}
            >
              <NavbarLogo priority />
              <span className="sr-only">{settings.name}</span>
            </Link>
            <div className="flex items-center gap-4">
              <LanguageSwitch tone="light" />
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation menu"
                className="grid h-11 w-11 place-items-center border border-white/25"
              >
                <X size={18} aria-hidden="true" />
              </button>
            </div>
          </div>
          <div className="container-x flex-1 overflow-y-auto pb-12">
            <nav aria-label="Mobile" className="divide-y divide-white/10 border-y border-white/10">
              {[...primaryNav, ...moreNav].map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="flex items-center justify-between py-4 font-display text-xl uppercase tracking-wide"
                >
                  {item.label}
                  <ArrowRight size={16} aria-hidden="true" className="text-white/40" />
                </Link>
              ))}
            </nav>
            <p className="eyebrow-light mt-8">Examination families</p>
            <ul className="mt-4 space-y-3">
              {categories.map((category) => (
                <li key={category.id}>
                  <Link
                    href={`/exams?category=${category.id}`}
                    className="flex items-baseline gap-3 text-sm text-white/75"
                  >
                    <span className="font-mono text-[10px] text-olive">{category.code}</span>
                    {category.title}
                  </Link>
                </li>
              ))}
            </ul>
            <Link href="/admission" className="btn-white mt-9 w-full">
              Begin your journey
              <ArrowRight size={14} aria-hidden="true" />
            </Link>
            <p className="mt-6 font-mono text-[10px] uppercase tracking-[0.2em] text-white/40">
              {settings.phone} · {settings.email}
            </p>
          </div>
        </div>
      ) : null}
    </header>
  );
}
