import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { GlobeScene } from "@/components/three/SceneShell";

const pillars = [
  {
    title: "Mission",
    body: "To prepare candidates for defence, paramilitary, police and military-school entries through accurate, notification-aligned academic teaching, disciplined physical conditioning and honest interview coaching.",
  },
  {
    title: "Vision",
    body: "To be the academy families trust when a young candidate needs a structured path from school classroom to selection centre — with no shortcuts and no promises beyond preparation.",
  },
  {
    title: "Philosophy",
    body: "Academic excellence and physical discipline are trained together. Written preparation, ground conditioning and personality development run on one timetable, not as separate add-ons.",
  },
];

export function AcademyIntro() {
  return (
    <section className="camo-soft relative overflow-hidden py-20 lg:py-28">
      <div className="tactical-grid absolute inset-0 opacity-70" aria-hidden="true" />
      <div className="container-x relative grid gap-14 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-7">
          <Reveal>
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-olive" aria-hidden="true" />
              <span className="eyebrow">The Academy</span>
            </div>
            <h2 className="display-lg mt-5 max-w-2xl text-forest">
              A defence institution built on preparation, not promises.
            </h2>
            <p className="mt-6 max-w-2xl text-[15px] leading-relaxed text-steel sm:text-base">
              India conducts more than fifteen major recruitment and entrance examinations across the
              Armed Forces, the Central Armed Police Forces, state police forces and military
              schools. Each one selects differently — some through a written paper and a five-day
              Services Selection Board, others through a computer-based test, a timed run and a
              medical.
            </p>
            <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-steel sm:text-base">
              The academy organises its batches around those selection structures. Every candidate
              trains against the exact paper pattern, physical standard and interview stage that the
              target entry uses.
            </p>
          </Reveal>

          <div className="mt-10 grid gap-px overflow-hidden border border-forest/12 bg-forest/12 sm:grid-cols-3">
            {pillars.map((pillar, index) => (
              <Reveal key={pillar.title} delay={0.08 * index} className="bg-paper p-6">
                <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-olive">
                  {`0${index + 1}`}
                </p>
                <h3 className="mt-3 font-display text-lg uppercase tracking-wide text-forest">
                  {pillar.title}
                </h3>
                <p className="mt-3 text-[13.5px] leading-relaxed text-steel">{pillar.body}</p>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.15}>
            <Link
              href="/about"
              className="group mt-9 inline-flex items-center gap-2 border-b border-olive pb-1 font-mono text-[10.5px] uppercase tracking-[0.2em] text-forest transition-colors hover:text-olive"
            >
              Read the academy profile
              <ArrowRight
                size={13}
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>
          </Reveal>
        </div>

        <div className="lg:col-span-5">
          <Reveal delay={0.1}>
            <div className="relative border border-forest/12 bg-forest p-6">
              <div className="tactical-grid-light absolute inset-0 opacity-50" aria-hidden="true" />
              <div className="relative">
                <div className="flex items-center justify-between border-b border-white/12 pb-4 font-mono text-[9.5px] uppercase tracking-[0.24em] text-white/45">
                  <span>Tactical overview</span>
                  <span className="text-olive">SV-01</span>
                </div>
                <GlobeScene
                  className="h-[260px] w-full sm:h-[300px]"
                  fallback={
                    <div className="absolute inset-0 grid place-items-center">
                      <div className="h-40 w-40 rounded-full border border-olive/40" />
                    </div>
                  }
                />
                <div className="relative grid grid-cols-2 gap-4 border-t border-white/12 pt-4">
                  <div>
                    <p className="font-display text-2xl text-white">05</p>
                    <p className="mt-1 font-mono text-[9px] uppercase tracking-[0.2em] text-white/40">
                      Entry families mapped
                    </p>
                  </div>
                  <div>
                    <p className="font-display text-2xl text-white">04</p>
                    <p className="mt-1 font-mono text-[9px] uppercase tracking-[0.2em] text-white/40">
                      Training tracks
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
