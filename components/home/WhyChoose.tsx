import {
  Activity,
  ClipboardCheck,
  Dumbbell,
  FileCheck2,
  HeartPulse,
  MessagesSquare,
  Users,
} from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

const reasons = [
  {
    icon: Users,
    title: "Faculty & Mentorship",
    body: "Subject teachers for mathematics, English and general studies, physical training instructors on the ground, and interview mentors for the SSB and viva-voce stages.",
  },
  {
    icon: ClipboardCheck,
    title: "Structured Academic Preparation",
    body: "Teaching mapped to the actual paper pattern and mark weight of each target examination — 900 marks for NDA, 300 for AFCAT, 160 for SSC GD, and so on.",
  },
  {
    icon: Dumbbell,
    title: "Physical Fitness Training",
    body: "Morning and evening ground sessions built around the timed distances, pull-ups, squats and jumps each service actually tests.",
  },
  {
    icon: MessagesSquare,
    title: "SSB Interview Preparation",
    body: "A 14-to-21-day module covering OIR tests, PPDT, TAT, WAT, SRT, Self-Description, GTO outdoor tasks and mock personal interviews.",
  },
  {
    icon: Activity,
    title: "Personality Development",
    body: "Spoken English, expression and confidence work — essential for RMS and RIMC viva-voce and for group tasks at the selection centre.",
  },
  {
    icon: FileCheck2,
    title: "Mock Examinations",
    body: "Timed papers under examination conditions, followed by a review of accuracy and speed rather than only a score.",
  },
  {
    icon: HeartPulse,
    title: "Medical & Physical Guidance",
    body: "Preliminary screening for height, chest expansion, flat feet, knock knees, carrying angle, eyesight and colour vision, with referral guidance.",
  },
];

export function WhyChoose() {
  return (
    <section className="relative bg-white py-20 lg:py-28">
      <div className="container-x">
        <SectionHeading
          eyebrow="Why this academy"
          title={
            <>
              Everything a selection
              <br />
              actually tests.
            </>
          }
          intro="No shortcut promises. Each element of the programme exists because a recruiting authority measures it."
        />

        <div className="mt-12 grid gap-px border border-forest/12 bg-forest/12 sm:grid-cols-2 lg:grid-cols-3">
          {reasons.map((reason, index) => {
            const Icon = reason.icon;
            return (
              <Reveal
                key={reason.title}
                delay={Math.min(index * 0.05, 0.3)}
                className={`group bg-white p-7 transition-colors duration-500 hover:bg-paper ${
                  index === 6 ? "lg:col-span-1 sm:col-span-2 lg:col-span-1" : ""
                }`}
              >
                <div className="flex items-center justify-between">
                  <Icon size={20} aria-hidden="true" className="text-olive" />
                  <span className="font-mono text-[10px] tracking-[0.2em] text-forest/20">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>
                <h3 className="mt-6 font-display text-lg uppercase leading-tight tracking-wide text-forest">
                  {reason.title}
                </h3>
                <p className="mt-3 text-[13.5px] leading-relaxed text-steel">{reason.body}</p>
              </Reveal>
            );
          })}
          <div className="flex flex-col justify-center bg-forest p-7">
            <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-white/40">
              A note on claims
            </p>
            <p className="mt-4 text-[13.5px] leading-relaxed text-white/70">
              This website does not publish unverified selection statistics, rankings, faculty
              counts or placement claims. Programme details are documented; results remain the
              recruiting authority&apos;s.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
