import type { Metadata } from "next";
import { openGraphBase } from "@/lib/seo";
import Link from "next/link";
import {
  ArrowRight,
  Building2,
  Compass,
  Flag,
  HeartHandshake,
  Quote,
  Shield,
  Target,
  Users,
} from "lucide-react";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GlobeScene } from "@/components/three/SceneShell";
import { published, readContent } from "@/lib/content/store";
import { pageCopyFor } from "@/lib/content/page-copy";
import { HeadlineLines } from "@/components/site/HeadlineLines";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "About the Academy",
  description:
    "The academy's vision, mission, values and leadership — messages from the Chairman, Managing Director and directors, plus the academic and physical training methodology.",
  keywords: [
    "Defence Academy in Meerut",
    "Best Defence Academy in Meerut",
    "Defence Academy in Hapur",
    "Defence academy in Kithore",
    "Defence academy in Atrara",
    "Defence Academy in Uttar Pradesh",
    "Best Defence Coaching in UP",
    "Best defence academy in Western UP",
    "Defence training academy in Uttar Pradesh",
    "Defence coaching academy near Delhi NCR",
    "Military Academy in Meerut",
    "How to Choose a Defence Academy in Meerut",
    "Aharada Defence Academy",
  ],
  alternates: { canonical: "/about" },
  openGraph: { ...openGraphBase, url: "/about", title: "About the Academy | Aharada Defence Academy" },
};

const values = [
  {
    title: "Discipline",
    body: "A timetable kept, a ground session finished, a paper submitted on time. Discipline is trained daily rather than described.",
    icon: Shield,
  },
  {
    title: "Integrity",
    body: "Accurate information about eligibility, honest feedback on performance, and no promise of a result the academy cannot control.",
    icon: HeartHandshake,
  },
  {
    title: "Courage",
    body: "The willingness to attempt a 5 km test, to speak in a group task, and to accept correction without losing momentum.",
    icon: Flag,
  },
  {
    title: "Leadership",
    body: "Officer entries test command potential directly. Cadets are given responsibility in drills, groups and mock interviews.",
    icon: Compass,
  },
  {
    title: "Patriotism",
    body: "Service is the purpose of the training, not a slogan attached to it. Every batch is oriented to the responsibility of uniform.",
    icon: Target,
  },
];

const missionPoints = [
  "Verify age, qualification, stream and physical measurement before a batch is allotted.",
  "Teach to the notified paper pattern and mark weight of the target examination.",
  "Condition the ground to the exact distances and stations each service measures.",
  "State plainly what the academy can influence and what the selection authority decides.",
];

const visionPoints = [
  "A candidate and a family understand the entry before they pay for preparation.",
  "Eligibility is screened early, so no one trains for a post they cannot hold.",
  "Physical standards are treated as published criteria, not as motivation.",
  "Selection claims are published only where a record exists to support them.",
];

const academicMethod = [
  {
    step: "Diagnose",
    detail:
      "An entry-level assessment maps the candidate against the target paper: subject strength, speed, and the marks at stake in each section.",
  },
  {
    step: "Teach to the pattern",
    detail:
      "Mathematics, English, general studies and reasoning are taught against the actual paper structure — 900 marks for NDA, 300 for AFCAT, 160 for SSC GD.",
  },
  {
    step: "Rehearse under time",
    detail:
      "Mock papers under examination conditions, reviewed for accuracy and time allocation rather than a single score.",
  },
  {
    step: "Close the gaps",
    detail:
      "Weak sections are re-taught in smaller groups while the main batch advances, so a single subject does not stall the whole preparation.",
  },
];

const physicalMethod = [
  {
    step: "Baseline",
    detail:
      "Height, chest, weight and a timed run are recorded at admission alongside the screening checks, giving every cadet a starting point.",
  },
  {
    step: "Progressive load",
    detail:
      "Running volume rises against the target distance — 1.6 km, 2.4 km, 4.8 km or 5 km — before pace work begins.",
  },
  {
    step: "Test specificity",
    detail:
      "Pull-ups, squats, push-ups, sit-ups, long jump, high jump, ditch clearance and zig-zag balance are trained as the stations they are.",
  },
  {
    step: "Simulation",
    detail:
      "Physical efficiency tests are run under timed, sequenced conditions before the candidate faces the real one.",
  },
];

export default async function AboutPage() {
  const content = await readContent();
  const copy = pageCopyFor(content.pages, "about");
  const desks = published(content.leadership);
  const teamCount = published(content.team).length;

  return (
    <>
      <section className="camo-field relative overflow-hidden pb-16 pt-32 lg:pb-20 lg:pt-40">
        <div className="tactical-grid-light absolute inset-0 opacity-40" aria-hidden="true" />
        <div className="noise-layer" aria-hidden="true" />
        <div className="container-x relative">
          <Breadcrumbs tone="light" items={[{ label: "The Academy" }]} />
          <p className="eyebrow-light mt-8">{copy.eyebrow}</p>
          <h1 className="display-xl mt-5 max-w-3xl text-white">
            <HeadlineLines lines={copy.headline} />
          </h1>
          <p className="mt-6 max-w-2xl text-[15px] leading-relaxed text-white/60">{copy.intro}</p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Link href="/team" className="btn-white">
              Meet the team
              <ArrowRight size={14} aria-hidden="true" />
            </Link>
            <Link href="#leadership" className="btn-ghost-light">
              From the desks
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-paper py-20 lg:py-28">
        <div className="container-x grid gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <Reveal>
              <span className="eyebrow">Overview</span>
              <h2 className="display-lg mt-5 text-forest">
                More than fifteen examinations. One method.
              </h2>
              <div className="mt-6 space-y-4 text-[15px] leading-relaxed text-steel">
                <p>
                  India conducts over fifteen major recruitment and entrance examinations across the
                  Armed Forces, the Central Armed Police Forces, state police forces and military
                  schools. Each uses a different instrument: a 900-mark written paper and a five-day
                  SSB for NDA, a computer-based test and a 1.6 km run for Agniveer, an OMR sheet and
                  e-counselling for Sainik Schools.
                </p>
                <p>
                  The academy exists to make those differences legible to a candidate and a family.
                  Before a batch is allotted, the target entry, its age window, its qualification
                  requirement and its physical standard are established. Only then does training
                  begin — academic, physical and interview preparation running on one timetable.
                </p>
                <p>
                  Officer entries begin with academics and end at the selection centre. Soldier and
                  police entries demand speed in a computer test and endurance on the ground.
                  Boarding-school entries need written expression and a confident viva-voce. The
                  academy trains each separately, because the authorities test them separately.
                </p>
              </div>
            </Reveal>
          </div>
          <div className="lg:col-span-5">
            <Reveal delay={0.1}>
              <div className="relative border border-forest/12 bg-forest p-6">
                <p className="font-mono text-[9.5px] uppercase tracking-[0.24em] text-white/40">
                  Training philosophy
                </p>
                <GlobeScene className="mt-2 h-[240px] w-full" />
                <div className="grid grid-cols-3 gap-4 border-t border-white/12 pt-5">
                  <div>
                    <p className="font-display text-2xl text-white">05</p>
                    <p className="mt-1 font-mono text-[8.5px] uppercase tracking-[0.18em] text-white/40">
                      Entry families
                    </p>
                  </div>
                  <div>
                    <p className="font-display text-2xl text-white">14–21</p>
                    <p className="mt-1 font-mono text-[8.5px] uppercase tracking-[0.18em] text-white/40">
                      SSB days
                    </p>
                  </div>
                  <div>
                    <p className="font-display text-2xl text-white">06</p>
                    <p className="mt-1 font-mono text-[8.5px] uppercase tracking-[0.18em] text-white/40">
                      Screening checks
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="bg-white py-20 lg:py-24">
        <div className="container-x">
          <SectionHeading
            eyebrow="Vision & mission"
            title="What the academy is for."
            intro="A statement of purpose that the admissions office, the classroom and the ground are held to."
          />

          <div className="mt-12 grid gap-px border border-forest/12 bg-forest/12 lg:grid-cols-2">
            <div className="bg-white p-8 lg:p-10">
              <div className="flex items-center justify-between gap-4">
                <span className="eyebrow">Mission</span>
                <span className="font-mono text-[10px] tracking-[0.2em] text-forest/25">01</span>
              </div>
              <h2 className="mt-4 font-display text-2xl uppercase leading-tight tracking-wide text-forest">
                Accurate preparation, honestly delivered.
              </h2>
              <p className="mt-4 text-[14.5px] leading-relaxed text-steel">
                To prepare candidates for defence, paramilitary, police and military-school entries
                through notification-aligned academic teaching, disciplined physical conditioning and
                interview coaching — while stating clearly what the academy can and cannot influence.
              </p>
              <ul className="mt-6 space-y-3 border-t border-forest/10 pt-5">
                {missionPoints.map((point) => (
                  <li key={point} className="flex gap-3 text-[13.5px] leading-relaxed text-steel">
                    <span className="mt-2 h-1 w-1 shrink-0 bg-olive" aria-hidden="true" />
                    {point}
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-paper p-8 lg:p-10">
              <div className="flex items-center justify-between gap-4">
                <span className="eyebrow">Vision</span>
                <span className="font-mono text-[10px] tracking-[0.2em] text-forest/25">02</span>
              </div>
              <h2 className="mt-4 font-display text-2xl uppercase leading-tight tracking-wide text-forest">
                A trusted first step into uniform.
              </h2>
              <p className="mt-4 text-[14.5px] leading-relaxed text-steel">
                To be the academy a family turns to when a young candidate needs a structured path from
                school classroom to selection centre — with eligibility verified before training
                begins, and no promise of a result the candidate must still earn.
              </p>
              <ul className="mt-6 space-y-3 border-t border-forest/10 pt-5">
                {visionPoints.map((point) => (
                  <li key={point} className="flex gap-3 text-[13.5px] leading-relaxed text-steel">
                    <span className="mt-2 h-1 w-1 shrink-0 bg-olive" aria-hidden="true" />
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section id="leadership" className="camo-field relative overflow-hidden py-20 text-white lg:py-28">
        <div className="noise-layer" aria-hidden="true" />
        <div className="tactical-grid-light absolute inset-0 opacity-50" aria-hidden="true" />
        <div className="container-x relative">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <div className="flex items-center gap-3">
                <span className="h-px w-8 bg-olive" aria-hidden="true" />
                <span className="eyebrow-light">From the desks</span>
              </div>
              <h2 className="display-lg mt-5 text-white">
                The people accountable
                <br />
                for the standard.
              </h2>
              <p className="mt-5 text-[15px] leading-relaxed text-white/60">
                Government, operations, academics and training each carry a distinct responsibility.
                These notes state what each desk is answerable for — not a message drafted for a
                brochure.
              </p>
            </div>
            <div className="flex items-center gap-3 border border-white/15 px-5 py-4">
              <Users size={18} className="text-white/50" aria-hidden="true" />
              <div>
                <p className="font-display text-xl leading-none">{teamCount || "—"}</p>
                <p className="mt-1 font-mono text-[8.5px] uppercase tracking-[0.18em] text-white/40">
                  Appointments published
                </p>
              </div>
            </div>
          </div>

          <div className="mt-12 grid gap-px border border-white/15 bg-white/15 lg:grid-cols-2">
            {desks.map((desk, index) => (
              <Reveal
                as="article"
                key={desk.id}
                delay={Math.min(index * 0.06, 0.24)}
                className="relative bg-[#112117] p-7 lg:p-9"
              >
                <span className="font-mono text-[9.5px] tracking-[0.22em] text-white/30">
                  DESK {String(index + 1).padStart(2, "0")}
                </span>
                <Quote size={22} className="mt-6 text-olive" aria-hidden="true" />
                <h3 className="mt-4 font-display text-xl uppercase tracking-wide text-white">
                  {desk.role}
                </h3>
                {desk.name ? (
                  <p className="mt-1 font-display text-sm uppercase tracking-[0.16em] text-olive">
                    {desk.name}
                  </p>
                ) : null}
                <p className="mt-1 font-mono text-[9.5px] uppercase tracking-[0.18em] text-white/40">
                  {desk.appointment}
                </p>
                <div className="mt-5 space-y-3 text-[13.5px] leading-relaxed text-white/65">
                  {desk.message
                    .split(/\n{2,}/)
                    .filter(Boolean)
                    .map((paragraph) => (
                      <p key={paragraph.slice(0, 40)}>{paragraph}</p>
                    ))}
                </div>
                <div className="mt-6 flex items-center gap-3 border-t border-white/12 pt-4">
                  <span className="h-px flex-1 bg-white/15" aria-hidden="true" />
                  <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-white/40">
                    Office of the {desk.role}
                  </span>
                </div>
              </Reveal>
            ))}
            {desks.length === 0 ? (
              <p className="bg-[#112117] p-8 text-[13.5px] text-white/50 lg:col-span-2">
                Leadership notes have not been published yet.
              </p>
            ) : null}
          </div>

          <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-white/12 pt-6 sm:flex-row sm:items-center">
            <p className="max-w-xl text-[12px] leading-relaxed text-white/40">
              Names, photographs and formal designations are published only after the academy confirms
              each appointment. Desk notes are reviewed whenever eligibility rules or training
              standards change.
            </p>
            <Link
              href="/team"
              className="inline-flex items-center gap-2 border-b border-olive pb-1 font-mono text-[10px] uppercase tracking-[0.2em] text-white hover:text-white/70"
            >
              Team & appointments
              <ArrowRight size={12} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <section className="camo-soft relative overflow-hidden py-20 lg:py-28">
        <div className="tactical-grid absolute inset-0 opacity-70" aria-hidden="true" />
        <div className="container-x relative">
          <SectionHeading
            eyebrow="Core values"
            title="Five values, trained daily."
            intro="Each value maps to something the selection process measures — a habit, a response under pressure, or a responsibility accepted."
          />
          <div className="mt-12 grid gap-px border border-forest/12 bg-forest/12 sm:grid-cols-2 lg:grid-cols-5">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <Reveal
                  key={value.title}
                  delay={index * 0.05}
                  className="bg-paper p-6 transition-colors duration-500 hover:bg-white"
                >
                  <Icon size={19} className="text-olive" aria-hidden="true" />
                  <p className="mt-6 font-mono text-[9.5px] tracking-[0.2em] text-forest/30">
                    {String(index + 1).padStart(2, "0")}
                  </p>
                  <h3 className="mt-2 font-display text-lg uppercase tracking-wide text-forest">
                    {value.title}
                  </h3>
                  <p className="mt-3 text-[13px] leading-relaxed text-steel">{value.body}</p>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-paper py-20 lg:py-24">
        <div className="container-x grid gap-14 lg:grid-cols-2 lg:gap-16">
          <div>
            <Reveal>
              <span className="eyebrow">Academic methodology</span>
              <h2 className="display-md mt-4 text-forest">From diagnosis to examination hall.</h2>
            </Reveal>
            <ol className="mt-8 divide-y divide-forest/12 border-y border-forest/12">
              {academicMethod.map((item, index) => (
                <Reveal as="li" key={item.step} delay={index * 0.05} className="py-5">
                  <div className="flex gap-4">
                    <span className="font-mono text-[10px] tracking-[0.2em] text-olive">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <h3 className="font-display text-base uppercase tracking-wide text-forest">
                        {item.step}
                      </h3>
                      <p className="mt-2 text-[13.5px] leading-relaxed text-steel">{item.detail}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </ol>
          </div>
          <div>
            <Reveal delay={0.1}>
              <span className="eyebrow">Physical methodology</span>
              <h2 className="display-md mt-4 text-forest">Conditioning that matches the test.</h2>
            </Reveal>
            <ol className="mt-8 divide-y divide-forest/12 border-y border-forest/12">
              {physicalMethod.map((item, index) => (
                <Reveal as="li" key={item.step} delay={index * 0.05} className="py-5">
                  <div className="flex gap-4">
                    <span className="font-mono text-[10px] tracking-[0.2em] text-olive">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <h3 className="font-display text-base uppercase tracking-wide text-forest">
                        {item.step}
                      </h3>
                      <p className="mt-2 text-[13.5px] leading-relaxed text-steel">{item.detail}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </ol>
            <Link
              href="/physical-training"
              className="mt-8 inline-flex items-center gap-2 border-b border-olive pb-1 font-mono text-[10px] uppercase tracking-[0.2em] text-forest hover:text-olive"
            >
              Physical training detail
              <ArrowRight size={12} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-white py-20 lg:py-24">
        <div className="container-x grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <span className="eyebrow">Faculty & mentorship</span>
            <h2 className="display-md mt-4 text-forest">Three kinds of mentor, one cadet.</h2>
            <p className="mt-5 text-[14.5px] leading-relaxed text-steel">
              A candidate is never handed between disconnected departments. Academic teachers,
              physical training instructors and interview mentors work from the same assessment
              record, so a weakness found on the ground is visible in the classroom and in the mock
              interview.
            </p>
            <p className="mt-4 text-[13px] leading-relaxed text-steel/80">
              The academy does not publish faculty counts, qualifications or biographies that it
              cannot verify. Teaching staff are introduced at counselling and at the start of each
              batch.
            </p>
            <Link
              href="/team"
              className="mt-6 inline-flex items-center gap-2 border-b border-olive pb-1 font-mono text-[10px] uppercase tracking-[0.2em] text-forest hover:text-olive"
            >
              Appointments and responsibilities
              <ArrowRight size={12} aria-hidden="true" />
            </Link>
          </div>
          <div className="lg:col-span-7">
            <div className="grid gap-px border border-forest/12 bg-forest/12 sm:grid-cols-3">
              {[
                {
                  title: "Subject faculty",
                  body: "Mathematics, English, general studies and reasoning, teaching to the paper pattern of the target entry.",
                },
                {
                  title: "Ground instructors",
                  body: "Timed running, strength stations, jumps and measurement preparation, recorded against service standards.",
                },
                {
                  title: "Interview mentors",
                  body: "SSB module delivery — OIR, PPDT, psychological tests, GTO tasks — and mock personal interviews.",
                },
              ].map((item) => (
                <div key={item.title} className="bg-white p-6">
                  <p className="font-mono text-[9.5px] uppercase tracking-[0.2em] text-olive">
                    Mentorship
                  </p>
                  <h3 className="mt-3 font-display text-base uppercase tracking-wide text-forest">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-[13px] leading-relaxed text-steel">{item.body}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="camo-soft relative overflow-hidden py-20 lg:py-24">
        <div className="container-x">
          <SectionHeading
            eyebrow="Infrastructure & facilities"
            title="What the programme requires."
            intro="Training dictates the facility. These are the environments the four tracks depend on; the specific campus provision is confirmed during counselling and at the campus visit."
            action={
              <Link href="/physical-training#training-estate" className="btn-ghost-dark">
                Training estate
                <ArrowRight size={14} aria-hidden="true" />
              </Link>
            }
          />
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {[
              {
                title: "Classrooms",
                body: "Instruction rooms sized for paper-pattern teaching, mock tests and small-group remediation.",
              },
              {
                title: "Ground & track",
                body: "Measured running routes for 1.6 km, 2.4 km, 4.8 km and 5 km efforts, with space for strength stations.",
              },
              {
                title: "Obstacle & jump area",
                body: "Long jump and high jump pits, a 9-ft ditch approach and zig-zag balance marking.",
              },
              {
                title: "Screening room",
                body: "A private space for height, chest, posture, eyesight and colour-vision screening at admission.",
              },
            ].map((item) => (
              <Reveal key={item.title} className="flex gap-4 border border-forest/12 bg-paper p-6">
                <Building2 size={18} className="mt-0.5 shrink-0 text-olive" aria-hidden="true" />
                <div>
                  <h3 className="font-display text-base uppercase tracking-wide text-forest">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-[13.5px] leading-relaxed text-steel">{item.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <p className="mt-6 max-w-3xl text-[12px] leading-relaxed text-steel/80">
            {content.settings.disclaimer}
          </p>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="container-x flex flex-col items-start justify-between gap-6 border border-forest/12 bg-paper p-8 sm:flex-row sm:items-center lg:p-10">
          <div>
            <p className="eyebrow">Next step</p>
            <h2 className="mt-3 font-display text-2xl uppercase tracking-wide text-forest">
              See whether the academy fits the entry.
            </h2>
            <p className="mt-2 max-w-xl text-[13.5px] leading-relaxed text-steel">
              Submit an enquiry with the target examination. The admissions office will confirm the
              age, qualification and physical benchmark before a batch is discussed.
            </p>
          </div>
          <Link href="/admission" className="btn-primary shrink-0">
            Admission enquiry
            <ArrowRight size={14} aria-hidden="true" />
          </Link>
        </div>
      </section>
    </>
  );
}
