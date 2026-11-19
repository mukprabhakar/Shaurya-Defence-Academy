import Link from "next/link";
import { ArrowRight, CalendarDays, Quote, ShieldCheck } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { Counter } from "@/components/ui/Counter";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { achievements } from "@/lib/records";
import { published, readContent } from "@/lib/content/store";

export async function Achievements() {
  const content = await readContent();
  const programmeFacts = published(content.stats);

  return (
    <section className="relative overflow-hidden bg-forest py-20 lg:py-24">
      <div className="tactical-grid-light absolute inset-0 opacity-40" aria-hidden="true" />
      <div className="container-x relative grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <SectionHeading
            eyebrow="Programme at a glance"
            tone="light"
            title={
              <>
                Measured in
                <br />
                coverage, not claims.
              </>
            }
            intro="These figures describe what the academy teaches — the number of examinations mapped, entry families covered and training tracks operated."
          />
          <div className="mt-8 flex items-start gap-3 border border-white/12 bg-white/[0.03] p-5">
            <ShieldCheck size={18} className="mt-0.5 shrink-0 text-olive" aria-hidden="true" />
            <p className="text-[12.5px] leading-relaxed text-white/55">
              Selection results, merit positions and academy achievements are published only from
              verified academy records. {achievements.length === 0
                ? "None are displayed at present."
                : `${achievements.length} verified records published.`}
            </p>
          </div>
        </div>
        <div className="lg:col-span-7">
          <div className="grid gap-px border border-white/12 bg-white/12 sm:grid-cols-2">
            {programmeFacts.map((fact, index) => (
              <Reveal key={fact.label} delay={index * 0.06} className="bg-[#112117] p-7">
                <p className="font-display text-4xl leading-none text-white sm:text-5xl">
                  <Counter value={fact.value} suffix={fact.suffix} />
                </p>
                <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.2em] text-olive">
                  {fact.label}
                </p>
                <p className="mt-2 text-[12.5px] leading-relaxed text-white/45">{fact.detail}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export async function Testimonials() {
  const content = await readContent();
  const testimonials = published(content.testimonials);

  return (
    <section className="relative bg-paper py-20 lg:py-24">
      <div className="container-x">
        <SectionHeading
          eyebrow="Student voices"
          title="Testimonials, only when they are true."
          intro="The academy publishes a student's words only with documented consent. Until then, this space stays open rather than filled with invented quotes."
        />
        <div className="mt-12">
          {testimonials.length === 0 ? (
            <div className="grid gap-px border border-forest/12 bg-forest/12 md:grid-cols-3">
              <div className="flex flex-col justify-between bg-white p-8 md:col-span-2">
                <Quote size={26} className="text-olive/40" aria-hidden="true" />
                <div className="mt-10">
                  <p className="font-display text-xl uppercase leading-snug tracking-wide text-forest">
                    “Verified student accounts will appear here as they are approved.”
                  </p>
                  <p className="mt-4 text-[13.5px] leading-relaxed text-steel">
                    Each published testimonial will state the student&apos;s entry and year, and will be
                    accompanied by their consent. No review is written on a student&apos;s behalf.
                  </p>
                </div>
              </div>
              <div className="flex flex-col justify-between bg-forest p-8 text-white">
                <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-white/40">
                  Current students
                </p>
                <div>
                  <p className="mt-10 text-[13.5px] leading-relaxed text-white/65">
                    If you have trained here and would like your experience published, tell the
                    admissions office during your next visit.
                  </p>
                  <Link
                    href="/admission"
                    className="mt-6 inline-flex items-center gap-2 border-b border-olive pb-1 font-mono text-[10px] uppercase tracking-[0.2em] text-white"
                  >
                    Contact admissions
                    <ArrowRight size={12} aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          ) : (
            <div className="grid gap-6 md:grid-cols-2">
              {testimonials.map((testimonial) => (
                <figure key={testimonial.name} className="border border-forest/12 bg-white p-8">
                  <Quote size={22} className="text-olive/40" aria-hidden="true" />
                  <blockquote className="mt-5 text-[15px] leading-relaxed text-forest/80">
                    {testimonial.quote}
                  </blockquote>
                  <figcaption className="mt-6 border-t border-forest/10 pt-4 font-mono text-[10px] uppercase tracking-[0.2em] text-steel">
                    {testimonial.name} · {testimonial.entry} · {testimonial.year}
                  </figcaption>
                </figure>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

export async function Batches() {
  const content = await readContent();
  const upcomingBatches = published(content.batches);

  return (
    <section className="relative bg-white py-20 lg:py-24">
      <div className="container-x">
        <SectionHeading
          eyebrow="Upcoming batches"
          title="Enquiries are open."
          intro="Commencement dates and seat availability are issued by the admissions office. Submit an enquiry to be contacted with the current schedule for your chosen track."
          action={
            <Link href="/admission" className="btn-primary group">
              Start an enquiry
              <ArrowRight
                size={14}
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>
          }
        />
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {upcomingBatches.map((batch, index) => (
            <Reveal key={batch.title} delay={index * 0.07}>
              <div className="group flex h-full flex-col border border-forest/12 bg-paper/60 transition-colors duration-500 hover:border-olive/40 hover:bg-paper">
                <div className="flex items-center justify-between border-b border-forest/10 px-6 py-4">
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-steel">
                    {batch.entry}
                  </span>
                  <span className="flex items-center gap-1.5 font-mono text-[9.5px] uppercase tracking-[0.16em] text-olive">
                    <span className="h-1.5 w-1.5 rounded-full bg-olive" aria-hidden="true" />
                    {batch.status}
                  </span>
                </div>
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <h3 className="font-display text-xl uppercase leading-tight tracking-wide text-forest">
                      {batch.title}
                    </h3>
                    <p className="mt-3 text-[13.5px] leading-relaxed text-steel">{batch.note}</p>
                  </div>
                  <div className="mt-7 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-forest/50">
                    <CalendarDays size={13} aria-hidden="true" />
                    Schedule on enquiry
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
