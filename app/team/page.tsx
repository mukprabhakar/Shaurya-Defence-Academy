import type { Metadata } from "next";
import { openGraphBase } from "@/lib/seo";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Mail, Phone, ShieldCheck } from "lucide-react";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { published, readContent } from "@/lib/content/store";
import { pageCopyFor } from "@/lib/content/page-copy";
import { HeadlineLines } from "@/components/site/HeadlineLines";
import {
  teamDepartmentLabels,
  type TeamDepartment,
  type TeamMember,
} from "@/lib/content/types";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Our Team",
  description:
    "Academy appointments across leadership, academic faculty, training and ground staff, and admissions administration — with the responsibility each role carries.",
  alternates: { canonical: "/team" },
  openGraph: { ...openGraphBase, url: "/team", title: "Our Team | Aharada Defence Academy" },
};

const departmentOrder: TeamDepartment[] = [
  "LEADERSHIP",
  "ACADEMICS",
  "TRAINING",
  "ADMINISTRATION",
];

const initials = (value: string) =>
  value
    .replace(/[^a-zA-Z ]/g, "")
    .split(" ")
    .filter(Boolean)
    .map((word) => word[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

function MemberCard({ member, index }: { member: TeamMember; index: number }) {
  const title = member.name || member.role;
  return (
    <Reveal
      as="article"
      delay={Math.min(index * 0.04, 0.2)}
      className="group flex flex-col border border-forest/12 bg-white transition-colors duration-500 hover:border-olive/45"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-forest">
        {member.photo ? (
          <Image
            src={member.photo}
            alt={member.name ? `${member.name}, ${member.role}` : member.role}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            priority={index < 3}
            unoptimized={member.photo.endsWith(".svg") || member.photo.startsWith("/api/")}
            className="h-full w-full object-cover transition-transform duration-700 ease-tactical group-hover:scale-[1.03]"
          />
        ) : (
          <div className="tactical-grid-light flex h-full w-full flex-col items-center justify-center gap-3 p-6 text-center">
            <span className="grid h-16 w-16 place-items-center border border-white/25 font-display text-xl tracking-[0.12em] text-white/80">
              {initials(member.role) || "SD"}
            </span>
            <span className="font-mono text-[8.5px] uppercase tracking-[0.24em] text-white/35">
              Appointment profile
            </span>
          </div>
        )}
        <span className="absolute left-4 top-4 border border-white/25 bg-forest/80 px-2.5 py-1 font-mono text-[8.5px] uppercase tracking-[0.18em] text-white/70 backdrop-blur-sm">
          {teamDepartmentLabels[member.department]}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <p className="font-mono text-[9.5px] uppercase tracking-[0.2em] text-olive">
          {member.name ? member.role : "Role profile"}
        </p>
        <h3 className="mt-2 font-display text-lg uppercase leading-tight tracking-wide text-forest">
          {title}
        </h3>
        <p className="mt-3 text-[13px] font-medium leading-relaxed text-forest/80">{member.focus}</p>
        <p className="mt-3 flex-1 text-[13px] leading-relaxed text-steel">{member.bio}</p>

        {member.email || member.phone ? (
          <div className="mt-5 flex flex-wrap items-center gap-4 border-t border-forest/10 pt-4 text-[12px] text-steel">
            {member.email ? (
              <a
                href={`mailto:${member.email}`}
                className="inline-flex items-center gap-1.5 transition-colors hover:text-olive"
              >
                <Mail size={13} aria-hidden="true" />
                Email
              </a>
            ) : null}
            {member.phone ? (
              <a
                href={`tel:${member.phone.replace(/[^+\d]/g, "")}`}
                className="inline-flex items-center gap-1.5 transition-colors hover:text-olive"
              >
                <Phone size={13} aria-hidden="true" />
                {member.phone}
              </a>
            ) : null}
          </div>
        ) : null}
      </div>
    </Reveal>
  );
}

export default async function TeamPage() {
  const content = await readContent();
  const copy = pageCopyFor(content.pages, "team");
  const members = published(content.team);

  const grouped = departmentOrder
    .map((department) => ({
      department,
      members: members.filter((member) => member.department === department),
    }))
    .filter((group) => group.members.length > 0);

  return (
    <>
      <section className="camo-field relative overflow-hidden pb-16 pt-32 lg:pb-20 lg:pt-40">
        <div className="tactical-grid-light absolute inset-0 opacity-40" aria-hidden="true" />
        <div className="noise-layer" aria-hidden="true" />
        <div className="container-x relative">
          <Breadcrumbs tone="light" items={[{ label: "Our Team" }]} />
          <p className="eyebrow-light mt-8">{copy.eyebrow}</p>
          <h1 className="display-xl mt-5 max-w-3xl text-white">
            <HeadlineLines lines={copy.headline} />
          </h1>
          <p className="mt-6 max-w-2xl text-[15px] leading-relaxed text-white/60">{copy.intro}</p>
          <div className="mt-10 grid max-w-2xl grid-cols-2 gap-px border border-white/15 bg-white/15 sm:grid-cols-4">
            {[
              { value: String(members.length).padStart(2, "0"), label: "Appointments" },
              { value: String(grouped.length).padStart(2, "0"), label: "Departments" },
              { value: "01", label: "Candidate record" },
              { value: "05", label: "Entry families" },
            ].map((item) => (
              <div key={item.label} className="bg-[#112117] p-5">
                <p className="font-display text-2xl text-white sm:text-3xl">{item.value}</p>
                <p className="mt-2 font-mono text-[8.5px] uppercase leading-relaxed tracking-[0.16em] text-white/40">
                  {item.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-paper py-14 lg:py-16">
        <div className="container-x flex flex-col gap-5 border border-forest/12 bg-white p-6 sm:flex-row sm:items-start lg:p-8">
          <ShieldCheck size={20} className="mt-0.5 shrink-0 text-olive" aria-hidden="true" />
          <div>
            <h2 className="font-display text-base uppercase tracking-wide text-forest">
              How profiles are published
            </h2>
            <p className="mt-2 max-w-3xl text-[13.5px] leading-relaxed text-steel">
              Each appointment below states the responsibility it carries. Names, qualifications and
              photographs are added only after the academy confirms them — a profile is never filled
              in with an illustrative name. Staff are introduced in person at counselling and at the
              start of each batch.
            </p>
          </div>
        </div>
      </section>

      {grouped.map((group, groupIndex) => (
        <section
          key={group.department}
          className={groupIndex % 2 === 0 ? "bg-white py-16 lg:py-20" : "camo-soft relative overflow-hidden py-16 lg:py-20"}
        >
          {groupIndex % 2 !== 0 ? (
            <div className="tactical-grid absolute inset-0 opacity-50" aria-hidden="true" />
          ) : null}
          <div className="container-x relative">
            <div className="flex flex-col gap-3 border-b border-forest/12 pb-6 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <span className="eyebrow">
                  {String(groupIndex + 1).padStart(2, "0")} · Department
                </span>
                <h2 className="display-md mt-3 text-forest">{teamDepartmentLabels[group.department]}</h2>
              </div>
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-steel">
                {String(group.members.length).padStart(2, "0")} appointments
              </p>
            </div>
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {group.members.map((member, index) => (
                <MemberCard key={member.id} member={member} index={index} />
              ))}
            </div>
          </div>
        </section>
      ))}

      {members.length === 0 ? (
        <section className="bg-white py-20">
          <div className="container-x">
            <SectionHeading
              eyebrow="Team"
              title="No appointments published yet."
              intro="Team profiles are added by the academy administration. Until then, admissions can answer questions about faculty and batch staffing directly."
            />
            <Link href="/admission" className="btn-primary mt-8">
              Contact admissions
              <ArrowRight size={14} aria-hidden="true" />
            </Link>
          </div>
        </section>
      ) : null}

      <section className="bg-forest py-16 text-white">
        <div className="container-x flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <div>
            <p className="eyebrow-light">Next step</p>
            <h2 className="mt-3 font-display text-2xl uppercase tracking-wide text-white">
              Meet the staff at counselling.
            </h2>
            <p className="mt-2 max-w-xl text-[13.5px] leading-relaxed text-white/60">
              Faculty and ground instructors are introduced before a batch begins, and the assessment
              record is explained so a family knows who is responsible for what.
            </p>
          </div>
          <Link href="/admission" className="btn-white shrink-0">
            Book counselling
            <ArrowRight size={14} aria-hidden="true" />
          </Link>
        </div>
      </section>
    </>
  );
}
