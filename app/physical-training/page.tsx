import type { Metadata } from "next";
import { openGraphBase } from "@/lib/seo";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Clock, ShieldAlert } from "lucide-react";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TrainingCards } from "@/components/physical/TrainingCards";
import { published, readContent } from "@/lib/content/store";
import { pageCopyFor } from "@/lib/content/page-copy";
import { HeadlineLines } from "@/components/site/HeadlineLines";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Physical Training",
  description:
    "Endurance running, strength, pull-ups, jumps and measurement preparation aligned to the physical efficiency tests used by the Army, Air Force, Navy, Coast Guard, CAPF and state police.",
  keywords: [
    "Army Physical Training in Meerut",
    "Army Training Academy in Meerut",
    "Defence physical training",
    "Police physical test preparation",
    "Army Bharti physical training centre near me",
    "Defence academy with physical training in Meerut",
    "How to Prepare for the Agniveer Physical Test",
    "आर्मी फिजिकल ट्रेनिंग सेंटर",
    "सेना भर्ती ट्रेनिंग सेंटर",
  ],
  alternates: { canonical: "/physical-training" },
  openGraph: { ...openGraphBase, url: "/physical-training", title: "Physical Training | Aharada Defence Academy" },
};

export default async function PhysicalTrainingPage() {
  const content = await readContent();
  const copy = pageCopyFor(content.pages, "physical-training");
  const facilities = published(content.facilities);
  const fitnessProtocols = published(content.fitnessProtocols);
  const screeningChecks = published(content.screeningChecks);
  const dailySchedule = published(content.schedule);

  return (
    <>
      <section className="camo-field relative overflow-hidden pb-16 pt-32 lg:pb-20 lg:pt-40">
        <div className="tactical-grid-light absolute inset-0 opacity-40" aria-hidden="true" />
        <div className="noise-layer" aria-hidden="true" />
        <div className="container-x relative">
          <Breadcrumbs tone="light" items={[{ label: "Physical Training" }]} />
          <p className="eyebrow-light mt-8">{copy.eyebrow}</p>
          <h1 className="display-xl mt-5 max-w-4xl text-white">
            <HeadlineLines lines={copy.headline} />
          </h1>
          <p className="mt-6 max-w-2xl text-[15px] leading-relaxed text-white/60">{copy.intro}</p>
          <div className="mt-10 grid max-w-2xl grid-cols-3 gap-px border border-white/15 bg-white/15">
            {[
              { value: "1.6 km", label: "Agniveer & Coast Guard" },
              { value: "4.8 km", label: "State police SI & constable" },
              { value: "5 km", label: "SSC GD constable" },
            ].map((item) => (
              <div key={item.value} className="bg-[#112117] p-5">
                <p className="font-display text-2xl text-white sm:text-3xl">{item.value}</p>
                <p className="mt-2 font-mono text-[8.5px] uppercase leading-relaxed tracking-[0.16em] text-white/40">
                  {item.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="camo-soft relative overflow-hidden py-20 lg:py-24">
        <div className="tactical-grid absolute inset-0 opacity-60" aria-hidden="true" />
        <div className="container-x relative">
          <SectionHeading
            eyebrow="Training modules"
            title="Six disciplines on the ground."
            intro="Each module is scheduled against a specific test station. Open a module to see how it is trained."
          />
          <div className="mt-12">
            <TrainingCards modules={published(content.trainingModules)} />
          </div>
          <p className="mt-6 text-[12px] leading-relaxed text-steel/80">
            Emphasis percentages describe how the academy weights each discipline within its session
            template. They are not a measure of any candidate&apos;s fitness.
          </p>
        </div>
      </section>

      <section className="bg-forest py-20 lg:py-24">
        <div className="container-x">
          <SectionHeading
            eyebrow="Fitness protocols"
            tone="light"
            title="What each service tests."
            intro="Physical efficiency standards exactly as stated in the academy's reference guide. Where a service publishes no distance in the guide, none is shown."
          />
          <div className="mt-10 overflow-x-auto border border-white/15">
            <table className="w-full min-w-[680px] border-collapse text-left">
              <caption className="sr-only">Physical fitness test protocols by force</caption>
              <thead>
                <tr className="border-b border-white/15 bg-white/[0.04]">
                  <th scope="col" className="px-5 py-4 font-mono text-[9.5px] font-semibold uppercase tracking-[0.18em] text-white/50">
                    Force / entry
                  </th>
                  <th scope="col" className="px-5 py-4 font-mono text-[9.5px] font-semibold uppercase tracking-[0.18em] text-white/50">
                    Stage
                  </th>
                  <th scope="col" className="px-5 py-4 font-mono text-[9.5px] font-semibold uppercase tracking-[0.18em] text-white/50">
                    Components
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10">
                {fitnessProtocols.map((protocol) => (
                  <tr key={protocol.force}>
                    <th scope="row" className="px-5 py-4 align-top font-display text-[13px] font-medium uppercase tracking-wide text-white">
                      {protocol.force}
                    </th>
                    <td className="px-5 py-4 align-top text-[12.5px] text-white/45">{protocol.test}</td>
                    <td className="px-5 py-4">
                      <ul className="flex flex-wrap gap-2">
                        {protocol.detail.map((item) => (
                          <li
                            key={item}
                            className="border border-white/20 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-white/65"
                          >
                            {item}
                          </li>
                        ))}
                      </ul>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-[12px] leading-relaxed text-white/40">
            {content.settings.disclaimer}
          </p>
        </div>
      </section>

      <section id="training-estate" className="bg-paper py-20 lg:py-24">
        <div className="container-x">
          <SectionHeading
            eyebrow="Training estate"
            title="Ground, track and equipment."
            intro="Every station below exists because a service measures something at it. Dimensions and equipment inventories are confirmed at the campus visit; the plates show what each environment is set up to do."
          />
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {facilities.map((facility, index) => (
              <Reveal
                as="article"
                key={facility.id}
                delay={Math.min(index * 0.05, 0.2)}
                className="group flex flex-col overflow-hidden border border-forest/12 bg-white"
              >
                <div className="relative aspect-[16/9] overflow-hidden bg-forest">
                  <Image
                    src={facility.image}
                    alt={`${facility.title} — schematic plate`}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    priority={index < 2}
                    unoptimized={facility.image.endsWith(".svg") || facility.image.startsWith("/api/")}
                    className="h-full w-full object-cover transition-transform duration-700 ease-tactical group-hover:scale-[1.03]"
                  />
                  <span className="absolute left-4 top-4 border border-white/25 bg-forest/75 px-2.5 py-1 font-mono text-[8.5px] uppercase tracking-[0.18em] text-white/75 backdrop-blur-sm">
                    {facility.category}
                  </span>
                  <span className="absolute bottom-4 right-4 font-mono text-[8.5px] uppercase tracking-[0.2em] text-white/45">
                    Plate {String(index + 1).padStart(2, "0")}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-6 lg:p-7">
                  <h3 className="font-display text-lg uppercase tracking-wide text-forest">
                    {facility.title}
                  </h3>
                  <p className="mt-2 text-[13.5px] leading-relaxed text-steel">{facility.detail}</p>
                  <ul className="mt-5 flex-1 space-y-2 border-t border-forest/10 pt-4">
                    {facility.specs.map((spec) => (
                      <li
                        key={spec}
                        className="flex gap-2.5 text-[12.5px] leading-relaxed text-forest/75"
                      >
                        <span className="mt-2 h-1 w-1 shrink-0 bg-olive" aria-hidden="true" />
                        {spec}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
          <p className="mt-8 max-w-3xl text-[12px] leading-relaxed text-steel/80">
            Equipment lists describe the standard the training programme requires at each station.
            The academy publishes a facility only once it is available to a batch, and the admissions
            office confirms the current campus provision before enrolment.
          </p>
        </div>
      </section>

      <section className="bg-white py-20 lg:py-24">
        <div className="container-x grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <span className="eyebrow">Daily schedule</span>
            <h2 className="display-md mt-4 text-forest">A day on the ground and in class.</h2>
            <p className="mt-5 text-[14.5px] leading-relaxed text-steel">
              An indicative training day. Timing shifts with the season and with the target entry;
              the sequence of ground, academic and interview work does not.
            </p>
            <div className="mt-6 flex items-center gap-2 border border-forest/12 bg-paper p-4 font-mono text-[10px] uppercase tracking-[0.16em] text-steel">
              <Clock size={14} className="text-olive" aria-hidden="true" />
              Morning and evening ground, daily
            </div>
          </div>
          <div className="lg:col-span-8">
            <ol className="border-l border-forest/15">
              {dailySchedule.map((slot, index) => (
                <Reveal as="li" key={slot.slot} delay={index * 0.05} className="relative pb-8 pl-8 last:pb-0">
                  <span
                    className="absolute -left-[5px] top-1.5 h-2.5 w-2.5 rounded-full border border-olive bg-white"
                    aria-hidden="true"
                  />
                  <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:gap-6">
                    <span className="w-14 shrink-0 font-mono text-[11px] tracking-[0.16em] text-olive">
                      {slot.slot}
                    </span>
                    <div>
                      <h3 className="font-display text-base uppercase tracking-wide text-forest">
                        {slot.block}
                      </h3>
                      <p className="mt-2 max-w-xl text-[13.5px] leading-relaxed text-steel">
                        {slot.detail}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="bg-paper py-20 lg:py-24">
        <div className="container-x">
          <SectionHeading
            eyebrow="Screening"
            title="Measured before it is trained."
            intro="Preliminary screening at admission so cadets are counselled into forces whose medical and physical criteria they can realistically meet."
          />
          <div className="mt-10 grid gap-px border border-forest/12 bg-forest/12 sm:grid-cols-2 lg:grid-cols-3">
            {screeningChecks.map((check, index) => (
              <Reveal key={check.title} delay={Math.min(index * 0.04, 0.24)} className="bg-white p-6">
                <p className="font-mono text-[9.5px] tracking-[0.2em] text-olive">
                  {String(index + 1).padStart(2, "0")}
                </p>
                <h3 className="mt-3 font-display text-base uppercase tracking-wide text-forest">
                  {check.title}
                </h3>
                <p className="mt-2 text-[13px] leading-relaxed text-steel">{check.detail}</p>
              </Reveal>
            ))}
            <div className="flex flex-col justify-between bg-forest p-6 text-white">
              <ShieldAlert size={20} className="text-olive" aria-hidden="true" />
              <div>
                <p className="mt-8 font-display text-base uppercase tracking-wide">
                  Guidance, not certification
                </p>
                <p className="mt-2 text-[12.5px] leading-relaxed text-white/60">
                  {content.settings.screeningDisclaimer}
                </p>
                <Link
                  href="/admission"
                  className="mt-5 inline-flex items-center gap-2 border-b border-olive pb-1 font-mono text-[10px] uppercase tracking-[0.18em]"
                >
                  Book a screening
                  <ArrowRight size={12} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="container-x flex flex-col items-start justify-between gap-6 border border-forest/12 bg-paper p-8 sm:flex-row sm:items-center">
          <div>
            <p className="eyebrow">Programs</p>
            <h2 className="mt-3 font-display text-2xl uppercase tracking-wide text-forest">
              Ground conditioning is part of every soldier batch.
            </h2>
          </div>
          <Link href="/programs#soldier-police" className="btn-primary shrink-0">
            Soldier & police track
            <ArrowRight size={14} aria-hidden="true" />
          </Link>
        </div>
      </section>
    </>
  );
}
