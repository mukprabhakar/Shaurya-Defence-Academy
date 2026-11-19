import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Accordion } from "@/components/ui/Accordion";
import { Reveal } from "@/components/ui/Reveal";
import { published, readContent } from "@/lib/content/store";

export async function FaqSection() {
  const content = await readContent();
  const faqs = published(content.faqs).map((faq) => ({ q: faq.question, a: faq.answer }));

  return (
    <section className="relative bg-paper py-20 lg:py-28">
      <div className="container-x grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-4">
          <Reveal>
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-olive" aria-hidden="true" />
              <span className="eyebrow">Questions</span>
            </div>
            <h2 className="display-lg mt-5 text-forest">Before you apply.</h2>
            <p className="mt-5 text-[15px] leading-relaxed text-steel">
              Straight answers on eligibility, screening and what the academy can and cannot
              promise.
            </p>
            <Link
              href="/admission"
              className="group mt-8 inline-flex items-center gap-2 border-b border-olive pb-1 font-mono text-[10.5px] uppercase tracking-[0.2em] text-forest transition-colors hover:text-olive"
            >
              Ask the admissions office
              <ArrowRight
                size={13}
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>
          </Reveal>
        </div>
        <div className="lg:col-span-8">
          <Reveal delay={0.1}>
            <Accordion items={faqs} />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
