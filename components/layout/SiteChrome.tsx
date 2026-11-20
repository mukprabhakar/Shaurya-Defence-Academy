"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { Header, type NavExam } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ScrollToTop } from "@/components/layout/ScrollToTop";
import { BootLoader } from "@/components/layout/BootLoader";
import type { ExamCategory } from "@/lib/exams";
import type { SiteSettings } from "@/lib/site";

/**
 * Mounts the public site chrome. The admin panel renders its own shell, so the
 * academy header, footer, boot sequence and scroll control are skipped there.
 */
export function SiteChrome({
  settings,
  categories,
  exams,
  children,
}: {
  settings: SiteSettings;
  categories: ExamCategory[];
  exams: NavExam[];
  children: ReactNode;
}) {
  const pathname = usePathname();

  if (pathname?.startsWith("/admin")) {
    return <>{children}</>;
  }

  return (
    <>
      <BootLoader />
      <Header settings={settings} categories={categories} exams={exams} />
      <main id="main">{children}</main>
      <Footer settings={settings} categories={categories} />
      <ScrollToTop />
    </>
  );
}
