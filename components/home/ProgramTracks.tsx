import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { published, readContent } from "@/lib/content/store";

export async function ProgramTracks() {
  const content = await readContent();
  const programs = published(content.programs);

  return (
    <section className="relative bg-paper py-20 lg:py-28">
      <div className="container-x">
        <SectionHeading
          eyebrow="Training programs"
          title={
            <>
              Four tracks.
              <br />
              One discipline.
            </>
          }
          intro="Batches are organised around the selection methodology of the target entry — classroom academics, SSB interview modules and daily ground conditioning."
          action={
            <Link href="/programs" className="btn-ghost-dark group">
              Compare programs
              <ArrowRight
                size={14}
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>
          }
        />

        <div className="mt-14 border-t border-forest/15">
          {programs.map((program, index) => (
            <Reveal key={program.slug} delay={index * 0.06}>
              <Link
                href={`/programs#${program.slug}`}
                className="group grid gap-5 border-b border-forest/15 py-8 transition-colors duration-500 hover:bg-white/70 md:grid-cols-12 md:items-center md:gap-8 md:px-2"
              >
                <div className="md:col-span-1">
                  <span className="font-mono text-[11px] tracking-[0.2em] text-olive">
                    {program.index}
                  </span>
                </div>
                <div className="md:col-span-4">
                  <h3 className="font-display text-2xl uppercase leading-tight tracking-wide text-forest transition-colors duration-500 group-hover:text-olive sm:text-[26px]">
                    {program.title}
                  </h3>
                  <p className="mt-1.5 font-mono text-[10.5px] uppercase tracking-[0.2em] text-steel">
                    {program.subtitle}
                  </p>
                </div>
                <div className="md:col-span-4">
                  <p className="text-[13.5px] leading-relaxed text-steel">{program.summary}</p>
                </div>
                <div className="md:col-span-2">
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-forest/50">
                    {program.entry}
                  </p>
                </div>
                <div className="flex justify-end md:col-span-1">
                  <span className="grid h-11 w-11 place-items-center border border-forest/20 text-forest transition-all duration-500 group-hover:border-olive group-hover:bg-olive group-hover:text-white">
                    <ArrowRight size={15} aria-hidden="true" />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
