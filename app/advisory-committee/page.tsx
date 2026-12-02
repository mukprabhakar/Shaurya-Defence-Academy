import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Award, ShieldCheck } from "lucide-react";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { HeadlineLines } from "@/components/site/HeadlineLines";
import { pageCopyFor } from "@/lib/content/page-copy";
import { published, readContent } from "@/lib/content/store";
import type { AdvisoryMember } from "@/lib/content/types";
import { breadcrumbSchema, buildPageMetadata, jsonLd } from "@/lib/seo";

export const dynamic = "force-dynamic";

export const metadata: Metadata = buildPageMetadata({
  title: "Advisory Committee",
  description:
    "Officers and dignitaries across the Indian Armed Forces, defence and government system serving on the Advisory Committee of Aharada Defence Academy.",
  path: "/advisory-committee",
  keywords: [
    "Aharada Defence Academy Advisory Committee",
    "Indian Army Advisory Board",
    "Defence Academy Meerut Mentors",
  ],
});

const initials = (value: string) =>
  value
    .replace(/[^a-zA-Z ]/g, "")
    .split(" ")
    .filter(Boolean)
    .map((word) => word[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

function AdvisorCard({ member, index }: { member: AdvisoryMember; index: number }) {
  const paragraphs = member.description
    .split(/\n{2,}/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean);

  return (
    <Reveal
      as="article"
      delay={Math.min(index * 0.05, 0.25)}
      className="group flex flex-col border border-forest/12 bg-white transition-colors duration-500 hover:border-olive/45"
    >
      <div id={member.id} className="relative aspect-square overflow-hidden bg-forest scroll-mt-28">
        {member.photo ? (
          <Image
            src={member.photo}
            alt={`${member.name}, ${member.position}`}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            priority={index < 3}
            unoptimized={/\.svg(?:$|\?)/i.test(member.photo) || member.photo.startsWith("/api/")}
            className="h-full w-full object-cover object-top transition-transform duration-700 ease-tactical group-hover:scale-[1.03]"
          />
        ) : (
          <div className="tactical-grid-light flex h-full w-full flex-col items-center justify-center gap-3 p-6 text-center">
            <span className="grid h-16 w-16 place-items-center border border-white/25 font-display text-xl tracking-[0.12em] text-white/85">
              {initials(member.name) || "AD"}
            </span>
            <span className="font-mono text-[8.5px] uppercase tracking-[0.24em] text-white/40">
              Advisory profile
            </span>
          </div>
        )}

        <div className="absolute inset-x-4 top-4 flex items-center justify-between gap-2">
          <span className="border border-white/25 bg-forest/80 px-2.5 py-1 font-mono text-[8.5px] uppercase tracking-[0.18em] text-white/80 backdrop-blur-sm">
            {member.service || "Defence & Govt."}
          </span>
          <span className="border border-white/20 bg-forest/80 px-2 py-1 font-mono text-[8.5px] tracking-[0.16em] text-white/70 backdrop-blur-sm">
            {String(index + 1).padStart(2, "0")}
          </span>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-olive">
          {member.position}
        </p>
        <h2 className="mt-2 font-display text-xl uppercase leading-tight tracking-wide text-forest">
          {member.name}
        </h2>

        <div className="mt-4 flex-1 space-y-3 border-t border-forest/10 pt-4 text-[13.5px] leading-relaxed text-steel">
          {paragraphs.length > 0 ? (
            paragraphs.map((paragraph, pIdx) => (
              <p key={`${member.id}-p-${pIdx}`} className="whitespace-pre-line">
                {paragraph}
              </p>
            ))
          ) : (
            <p>{member.description}</p>
          )}
        </div>
      </div>
    </Reveal>
  );
}

export default async function AdvisoryCommitteePage() {
  const content = await readContent();
  const copy = pageCopyFor(content.pages, "advisory-committee");
  const advisors = published(content.advisoryCommittee);

  const schema = breadcrumbSchema(content.settings.url, [
    { name: "Home", path: "/" },
    { name: "Advisory Committee", path: "/advisory-committee" },
  ]);

  return (
    <>
      <section className="camo-field relative overflow-hidden pb-16 pt-32 lg:pb-20 lg:pt-40">
        <div className="tactical-grid-light absolute inset-0 opacity-40" aria-hidden="true" />
        <div className="noise-layer" aria-hidden="true" />
        <div className="container-x relative">
          <Breadcrumbs tone="light" items={[{ label: "Advisory Committee" }]} />
          <p className="eyebrow-light mt-8">{copy.eyebrow}</p>
          <h1 className="display-xl mt-5 max-w-3xl text-white">
            <HeadlineLines lines={copy.headline} />
          </h1>
          <p className="mt-6 max-w-2xl text-[15px] leading-relaxed text-white/60">{copy.intro}</p>

          <div className="mt-10 grid max-w-xl grid-cols-3 gap-px border border-white/15 bg-white/15">
            {[
              { value: String(advisors.length).padStart(2, "0"), label: "Committee members" },
              { value: "MoD", label: "Defence & Govt." },
              { value: "Sync", label: "Homepage order" },
            ].map((item) => (
              <div key={item.label} className="bg-[#112117] p-5">
                <p className="font-display text-2xl text-white sm:text-3xl">{item.value}</p>
                <p className="mt-2 font-mono text-[8.5px] uppercase leading-relaxed tracking-[0.16em] text-white/45">
                  {item.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-paper py-12 lg:py-14">
        <div className="container-x flex flex-col gap-5 border border-forest/12 bg-white p-6 sm:flex-row sm:items-start lg:p-8">
          <ShieldCheck size={20} className="mt-0.5 shrink-0 text-olive" aria-hidden="true" />
          <div>
            <h2 className="font-display text-base uppercase tracking-wide text-forest">
              Role of the Advisory Committee
            </h2>
            <p className="mt-2 max-w-3xl text-[13.5px] leading-relaxed text-steel">
              Advisory members advise the academy on military ethos, examination alignment, physical
              standards and leadership orientation. Profiles are listed in confirmed institutional
              order — matching the Advisory Committee showcase on the homepage.
            </p>
          </div>
        </div>
      </section>

      <section className="camo-soft relative overflow-hidden py-16 lg:py-20">
        <div className="tactical-grid absolute inset-0 opacity-50" aria-hidden="true" />
        <div className="container-x relative">
          {advisors.length > 0 ? (
            <>
              <div className="flex flex-col gap-3 border-b border-forest/12 pb-6 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <span className="eyebrow">Directory</span>
                  <h2 className="display-md mt-3 text-forest">Members of the committee</h2>
                </div>
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-steel">
                  {String(advisors.length).padStart(2, "0")} published profiles
                </p>
              </div>

              <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {advisors.map((member, index) => (
                  <AdvisorCard key={member.id} member={member} index={index} />
                ))}
              </div>
            </>
          ) : (
            <div className="border border-forest/12 bg-white p-8 lg:p-12">
              <div className="flex items-start gap-4">
                <Award size={22} className="mt-1 shrink-0 text-olive" aria-hidden="true" />
                <div>
                  <SectionHeading
                    eyebrow="Advisory committee"
                    title="Confirmed appointments will appear here."
                    intro="Advisory Committee profiles are published directly by the academy administration once formal consent and appointment details are recorded. Names, ranks and photographs are never substituted with placeholders."
                  />
                  <div className="mt-8 flex flex-wrap gap-3">
                    <Link href="/team" className="btn-primary">
                      View academy team
                      <ArrowRight size={14} aria-hidden="true" />
                    </Link>
                    <Link href="/admission" className="btn-ghost-dark">
                      Contact admissions
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      <section className="bg-forest py-16 text-white">
        <div className="container-x flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <div>
            <p className="eyebrow-light">Guidance & governance</p>
            <h2 className="mt-3 font-display text-2xl uppercase tracking-wide text-white">
              Meet our faculty and ground instructors.
            </h2>
            <p className="mt-2 max-w-xl text-[13.5px] leading-relaxed text-white/60">
              Alongside our Advisory Committee, dedicated teaching faculty and physical training
              staff lead daily classroom and ground sessions on campus.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <Link href="/team" className="btn-white">
              Meet our team
              <ArrowRight size={14} aria-hidden="true" />
            </Link>
            <Link href="/admission" className="btn-ghost-light">
              Book counselling
            </Link>
          </div>
        </div>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd(schema) }}
      />
    </>
  );
}
