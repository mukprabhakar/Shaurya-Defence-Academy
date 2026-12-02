import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { published, readContent } from "@/lib/content/store";

const initials = (value: string) =>
  value
    .replace(/[^a-zA-Z ]/g, "")
    .split(" ")
    .filter(Boolean)
    .map((word) => word[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

export async function AdvisoryBoard() {
  const content = await readContent();
  const advisors = published(content.advisoryCommittee);

  if (advisors.length === 0) return null;

  const gridCols =
    advisors.length === 1
      ? "sm:grid-cols-1 max-w-sm"
      : advisors.length === 2
        ? "sm:grid-cols-2 max-w-3xl"
        : advisors.length === 3
          ? "sm:grid-cols-2 lg:grid-cols-3"
          : "sm:grid-cols-2 lg:grid-cols-4";

  return (
    <section
      id="advisory-committee"
      aria-label="Advisory committee"
      className="relative overflow-hidden bg-white py-20 lg:py-24"
    >
      <div className="container-x">
        <SectionHeading
          eyebrow="Advisory committee"
          title="Guided by serving defence and government leaders."
          intro="Mentors serving across India's defence and government institutions who advise our curriculum and institutional standards."
          action={
            <Link href="/advisory-committee" className="btn-ghost-dark">
              View all profiles
              <ArrowRight size={14} aria-hidden="true" />
            </Link>
          }
        />

        <div className={`mt-12 grid gap-6 ${gridCols}`}>
          {advisors.map((member, index) => (
            <Reveal key={member.id} delay={Math.min(index * 0.05, 0.25)}>
              <Link
                href={`/advisory-committee#${member.id}`}
                className="group flex h-full flex-col border border-forest/12 bg-paper transition-colors duration-500 hover:border-olive/50"
              >
                <div className="relative aspect-square overflow-hidden bg-forest">
                  {member.photo ? (
                    <Image
                      src={member.photo}
                      alt={member.name}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      unoptimized={
                        /\.svg(?:$|\?)/i.test(member.photo) || member.photo.startsWith("/api/")
                      }
                      className="h-full w-full object-cover object-top transition-transform duration-700 ease-tactical group-hover:scale-[1.03]"
                    />
                  ) : (
                    <div className="tactical-grid-light flex h-full w-full flex-col items-center justify-center gap-2 p-6 text-center">
                      <span className="grid h-14 w-14 place-items-center border border-white/25 font-display text-lg tracking-[0.12em] text-white/85">
                        {initials(member.name) || "AD"}
                      </span>
                      <span className="font-mono text-[8px] uppercase tracking-[0.22em] text-white/40">
                        Advisor
                      </span>
                    </div>
                  )}

                  {member.service ? (
                    <span className="absolute left-3.5 top-3.5 border border-white/25 bg-forest/80 px-2.5 py-1 font-mono text-[8px] uppercase tracking-[0.18em] text-white/80 backdrop-blur-sm">
                      {member.service}
                    </span>
                  ) : null}
                </div>

                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <h3 className="font-display text-lg uppercase leading-snug tracking-wide text-forest transition-colors group-hover:text-olive">
                      {member.name}
                    </h3>
                    <p className="mt-1.5 font-mono text-[9.5px] uppercase leading-relaxed tracking-[0.16em] text-olive">
                      {member.position}
                    </p>
                  </div>
                  <p className="mt-4 inline-flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.18em] text-steel/75 transition-colors group-hover:text-forest">
                    Read profile
                    <ArrowRight size={11} aria-hidden="true" />
                  </p>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
