"use client";

import { useEffect } from "react";
import Link from "next/link";
import { RotateCcw } from "lucide-react";
import { BrandLockup } from "@/components/ui/BrandMark";

export default function ErrorBoundary({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Application render error:", error);
  }, [error]);

  return (
    <section className="camo-field relative flex min-h-[80svh] items-center overflow-hidden pb-20 pt-36">
      <div className="tactical-grid-light absolute inset-0 opacity-40" aria-hidden="true" />
      <div className="noise-layer" aria-hidden="true" />
      <div className="container-x relative">
        <BrandLockup className="h-14" />
        <p className="eyebrow-light mt-8">System notice</p>
        <h1 className="display-xl mt-5 max-w-2xl text-white">Temporary interruption.</h1>
        <p className="mt-5 max-w-lg text-[15px] leading-relaxed text-white/60">
          We encountered an unexpected issue while rendering this page. You can reload the view
          or return to the academy homepage.
        </p>
        <div className="mt-9 flex flex-col gap-3 sm:flex-row">
          <button
            type="button"
            onClick={() => reset()}
            className="btn-white inline-flex items-center gap-2"
          >
            <RotateCcw size={14} aria-hidden="true" />
            Try again
          </button>
          <Link href="/" className="btn-ghost-light">
            Return home
          </Link>
        </div>
      </div>
    </section>
  );
}
