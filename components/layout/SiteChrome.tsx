"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ScrollToTop } from "@/components/layout/ScrollToTop";
import { BootLoader } from "@/components/layout/BootLoader";

/**
 * Mounts the public site chrome. The admin panel renders its own shell, so the
 * academy header, footer, boot sequence and scroll control are skipped there.
 */
export function SiteChrome({ children }: { children: ReactNode }) {
  const pathname = usePathname();

  if (pathname?.startsWith("/admin")) {
    return <>{children}</>;
  }

  return (
    <>
      <BootLoader />
      <Header />
      <main id="main">{children}</main>
      <Footer />
      <ScrollToTop />
    </>
  );
}
