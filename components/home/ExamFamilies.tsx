import Link from "next/link";
import {
  Anchor,
  ArrowUpRight,
  BadgeCheck,
  GraduationCap,
  Plane,
  Shield,
  ShieldCheck,
  Star,
  Users,
  Waves,
  type LucideIcon,
} from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { TiltCard } from "@/components/ui/TiltCard";
import type { Exam } from "@/lib/exams";
import { published, readContent } from "@/lib/content/store";

type Family = {
  title: string;
  detail: string;
  href: string;
  icon: LucideIcon;
  count: (value: Exam[]) => number;
};

const families: Family[] = [
  {
    title: "Indian Armed Forces",
    detail: "Army, Navy and Air Force entries in one directory",
    href: "/exams",
    icon: Shield,
    count: (list) => list.length,
  },
  {
    title: "Officer-Level Entries",
    detail: "Written examination followed by a five-day SSB",
    href: "/exams?category=officer",
    icon: Star,
    count: (list) => list.filter((exam) => exam.category === "officer").length,
  },
  {
    title: "Agniveer Recruitment",
    detail: "Agnipath entries with fitness tests and medicals",
    href: "/exams?category=soldier",
    icon: Users,
    count: (list) => list.filter((exam) => exam.category === "soldier").length,
  },
  {
    title: "Indian Navy",
    detail: "Agniveer SSR and MR sailor entries",
    href: "/exams?force=Navy",
    icon: Anchor,
    count: (list) => list.filter((exam) => exam.forces.includes("Navy")).length,
  },
  {
    title: "Indian Air Force",
    detail: "AFCAT officer entry and Agniveer Vayu",
    href: "/exams?force=Air%20Force",
    icon: Plane,
    count: (list) => list.filter((exam) => exam.forces.includes("Air Force")).length,
  },
  {
    title: "Indian Coast Guard",
    detail: "Navik GD, Navik DB and Yantrik entries",
    href: "/exams?force=Coast%20Guard",
    icon: Waves,
    count: (list) => list.filter((exam) => exam.forces.includes("Coast Guard")).length,
  },
  {
    title: "CAPF Examinations",
    detail: "CAPF Assistant Commandant, SI and Constable",
    href: "/exams?category=capf",
    icon: BadgeCheck,
    count: (list) => list.filter((exam) => exam.category === "capf").length,
  },
  {
    title: "State Police Recruitment",
    detail: "Sub-Inspector and Constable, UP benchmark",
    href: "/exams?category=police",
    icon: ShieldCheck,
    count: (list) => list.filter((exam) => exam.category === "police").length,
  },
  {
    title: "Defence Boarding Schools",
    detail: "AISSEE, RMS CET and RIMC Dehradun",
    href: "/exams?category=school",
    icon: GraduationCap,
    count: (list) => list.filter((exam) => exam.category === "school").length,
  },
];

export async function ExamFamilies() {
  const content = await readContent();
  const exams = published(content.exams);

  return (
    <section className="relative overflow-hidden bg-forest py-20 lg:py-28">
      <div className="tactical-grid-light absolute inset-0 opacity-40" aria-hidden="true" />
      <div className="noise-layer" aria-hidden="true" />
      <div className="container-x relative">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <Reveal>
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-olive" aria-hidden="true" />
              <span className="eyebrow-light">Examination categories</span>
            </div>
            <h2 className="display-lg mt-5 max-w-2xl text-white">
              Nine doors into national service.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="max-w-sm text-sm leading-relaxed text-white/55">
              Each family selects differently. Open a category to compare eligibility, physical
              standards and selection stages side by side.
            </p>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-px border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-3">
          {families.map((family, index) => {
            const Icon = family.icon;
            return (
              <Reveal key={family.title} delay={Math.min(index * 0.05, 0.3)}>
                <TiltCard intensity={5} className="h-full">
                  <Link
                    href={family.href}
                    className="group relative flex h-full min-h-[196px] flex-col justify-between bg-[#112117] p-6 transition-colors duration-500 hover:bg-[#16291d]"
                  >
                    <div className="flex items-start justify-between">
                      <Icon
                        size={20}
                        aria-hidden="true"
                        className="text-olive transition-colors duration-500 group-hover:text-white"
                      />
                      <span className="font-mono text-[10px] tracking-[0.2em] text-white/25">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                    </div>
                    <div>
                      <h3 className="mt-8 font-display text-xl uppercase leading-tight tracking-wide text-white">
                        {family.title}
                      </h3>
                      <p className="mt-2 text-[13px] leading-relaxed text-white/50">
                        {family.detail}
                      </p>
                      <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4">
                        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/40">
                          {family.count(exams)} entries
                        </span>
                        <ArrowUpRight
                          size={16}
                          aria-hidden="true"
                          className="text-white/40 transition-all duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-olive"
                        />
                      </div>
                    </div>
                  </Link>
                </TiltCard>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
