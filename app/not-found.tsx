import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Crest } from "@/components/ui/Crest";

export default function NotFound() {
  return (
    <section className="camo-field relative flex min-h-[80svh] items-center overflow-hidden pb-20 pt-36">
      <div className="tactical-grid-light absolute inset-0 opacity-40" aria-hidden="true" />
      <div className="noise-layer" aria-hidden="true" />
      <div className="container-x relative">
        <Crest className="h-12 w-12 text-white/70" />
        <p className="eyebrow-light mt-8">Error 404</p>
        <h1 className="display-xl mt-5 max-w-2xl text-white">Position not found.</h1>
        <p className="mt-5 max-w-lg text-[15px] leading-relaxed text-white/60">
          The page you requested has been moved or does not exist. Return to the academy, or open the
          examination directory to find your entry.
        </p>
        <div className="mt-9 flex flex-col gap-3 sm:flex-row">
          <Link href="/" className="btn-white">
            Return home
          </Link>
          <Link href="/exams" className="btn-ghost-light group">
            Examination directory
            <ArrowRight
              size={14}
              aria-hidden="true"
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </Link>
        </div>
      </div>
    </section>
  );
}
