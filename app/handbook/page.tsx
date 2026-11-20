import type { Metadata } from "next";
import { openGraphBase } from "@/lib/seo";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { published, readContent } from "@/lib/content/store";
import { pageCopyFor, sectionFor } from "@/lib/content/page-copy";
import { HeadlineLines } from "@/components/site/HeadlineLines";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Cadet Handbook",
  description:
    "Code of conduct, attendance and leave rules, daily routine, weekly training schedule, mess menu and the hostel kit checklist for enrolled cadets.",
  alternates: { canonical: "/handbook" },
  openGraph: { ...openGraphBase, url: "/handbook", title: "Cadet Handbook" },
};

const conductSections = [
  "Attendance",
  "Turnout & grooming",
  "Academics",
  "Phones & devices",
  "Hostel & mess",
  "Zero tolerance",
] as const;

export default async function HandbookPage() {
  const content = await readContent();
  const rules = published(content.rules);
  const weekly = rules.filter((rule) => rule.group === "Weekly routine");
  const routine = published(content.schedule);
  const mess = published(content.messMenu);
  const kit = published(content.kitItems);
  const kitGroups = ["Training & academic", "Personal & hostel"] as const;
  const copy = pageCopyFor(content.pages, "handbook");
  const conductCopy = sectionFor("handbook", copy, "conduct");
  const routineCopy = sectionFor("handbook", copy, "routine");
  const messCopy = sectionFor("handbook", copy, "mess");
  const kitCopy = sectionFor("handbook", copy, "kit");

  return (
    <>
      <section className="camo-field relative overflow-hidden pb-16 pt-32 lg:pb-20 lg:pt-40">
        <div className="tactical-grid-light absolute inset-0 opacity-40" aria-hidden="true" />
        <div className="noise-layer" aria-hidden="true" />
        <div className="container-x relative">
          <Breadcrumbs tone="light" items={[{ label: "Cadet Handbook" }]} />
          <p className="eyebrow-light mt-8">{copy.eyebrow}</p>
          <h1 className="display-xl mt-5 max-w-4xl text-white">
            <HeadlineLines lines={copy.headline} />
          </h1>
          <p className="mt-6 max-w-2xl text-[15px] leading-relaxed text-white/60">{copy.intro}</p>
          <nav aria-label="Handbook sections" className="mt-10 flex flex-wrap gap-2">
            {[
              { label: "Code of conduct", href: "#conduct" },
              { label: "Daily routine", href: "#routine" },
              { label: "Weekly routine", href: "#weekly" },
              { label: "Mess menu", href: "#mess" },
              { label: "Kit checklist", href: "#kit" },
            ].map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="border border-white/25 px-4 py-2 font-mono text-[10px] uppercase tracking-[0.16em] text-white/70 transition-colors hover:border-white hover:text-white"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      </section>

      <section id="conduct" className="scroll-mt-24 bg-paper py-16 lg:py-20">
        <div className="container-x">
          <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-olive">
            {conductCopy.eyebrow}
          </p>
          <h2 className="mt-4 font-display text-3xl uppercase leading-tight tracking-wide text-forest sm:text-4xl">
            {conductCopy.heading}
          </h2>
          {conductCopy.note ? (
            <p className="mt-4 max-w-2xl text-[14.5px] leading-relaxed text-steel">
              {conductCopy.note}
            </p>
          ) : null}

          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            {conductSections.map((section) => {
              const rows = rules.filter((rule) => rule.group === section);
              if (rows.length === 0) return null;
              return (
                <div key={section} className="border border-forest/12 bg-white p-6">
                  <h3 className="font-mono text-[10px] uppercase tracking-[0.2em] text-olive">
                    {section}
                  </h3>
                  <dl className="mt-5 space-y-5">
                    {rows.map((rule) => (
                      <div key={rule.id}>
                        <dt className="text-[13.5px] font-semibold text-forest">{rule.title}</dt>
                        <dd className="mt-1.5 text-[13px] leading-relaxed text-steel">
                          {rule.detail}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section id="routine" className="scroll-mt-24 bg-white py-16 lg:py-20">
        <div className="container-x">
          <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-olive">
            {routineCopy.eyebrow}
          </p>
          <h2 className="mt-4 font-display text-3xl uppercase leading-tight tracking-wide text-forest sm:text-4xl">
            {routineCopy.heading}
          </h2>
          {routineCopy.note ? (
            <p className="mt-4 max-w-2xl text-[14.5px] leading-relaxed text-steel">
              {routineCopy.note}
            </p>
          ) : null}

          <ol className="mt-10 divide-y divide-forest/10 border-y border-forest/10">
            {routine.map((slot) => (
              <li key={slot.id} className="grid gap-2 py-5 sm:grid-cols-12 sm:gap-6">
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-olive sm:col-span-3">
                  {slot.slot}
                </p>
                <div className="sm:col-span-9">
                  <p className="text-[14px] font-semibold text-forest">{slot.block}</p>
                  <p className="mt-1 text-[13px] leading-relaxed text-steel">{slot.detail}</p>
                </div>
              </li>
            ))}
          </ol>

          <div id="weekly" className="mt-14 scroll-mt-24">
            <h3 className="font-display text-xl uppercase leading-tight tracking-wide text-forest">
              Weekly assessment &amp; Sunday routine
            </h3>
            <div className="mt-6 grid gap-4 sm:grid-cols-3">
              {weekly.map((rule) => (
                <div key={rule.id} className="border border-forest/12 bg-paper p-5">
                  <p className="text-[13.5px] font-semibold text-forest">{rule.title}</p>
                  <p className="mt-2 text-[13px] leading-relaxed text-steel">{rule.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="mess" className="scroll-mt-24 bg-paper py-16 lg:py-20">
        <div className="container-x">
          <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-olive">
            {messCopy.eyebrow}
          </p>
          <h2 className="mt-4 font-display text-3xl uppercase leading-tight tracking-wide text-forest sm:text-4xl">
            {messCopy.heading}
          </h2>
          {messCopy.note ? (
            <p className="mt-4 max-w-2xl text-[14.5px] leading-relaxed text-steel">{messCopy.note}</p>
          ) : null}

          <div className="mt-10 overflow-x-auto border border-forest/12">
            <table className="w-full min-w-[820px] border-collapse text-left">
              <thead>
                <tr className="bg-forest text-white">
                  {["Day", "Pre-PT · 04:45", "Breakfast · 07:15", "Lunch · 13:15", "Dinner · 19:30"].map(
                    (heading) => (
                      <th
                        key={heading}
                        className="px-4 py-3 font-mono text-[9px] uppercase tracking-[0.16em]"
                      >
                        {heading}
                      </th>
                    ),
                  )}
                </tr>
              </thead>
              <tbody>
                {mess.map((day, index) => (
                  <tr key={day.id} className={index % 2 === 0 ? "bg-white" : "bg-paper"}>
                    <td className="px-4 py-4 align-top font-mono text-[9.5px] uppercase tracking-[0.14em] text-olive">
                      {day.day}
                    </td>
                    <td className="px-4 py-4 align-top text-[13px] leading-relaxed text-steel">
                      {day.prePT}
                    </td>
                    <td className="px-4 py-4 align-top text-[13px] leading-relaxed text-steel">
                      {day.breakfast}
                    </td>
                    <td className="px-4 py-4 align-top text-[13px] leading-relaxed text-steel">
                      {day.lunch}
                    </td>
                    <td className="px-4 py-4 align-top text-[13px] leading-relaxed text-steel">
                      {day.dinner}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section id="kit" className="scroll-mt-24 bg-white py-16 lg:py-20">
        <div className="container-x">
          <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-olive">
            {kitCopy.eyebrow}
          </p>
          <h2 className="mt-4 font-display text-3xl uppercase leading-tight tracking-wide text-forest sm:text-4xl">
            {kitCopy.heading}
          </h2>
          {kitCopy.note ? (
            <p className="mt-4 max-w-2xl text-[14.5px] leading-relaxed text-steel">{kitCopy.note}</p>
          ) : null}

          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            {kitGroups.map((group) => {
              const rows = kit.filter((item) => item.group === group);
              if (rows.length === 0) return null;
              return (
                <div key={group} className="border border-forest/12 bg-paper p-6">
                  <h3 className="font-mono text-[10px] uppercase tracking-[0.2em] text-olive">
                    {group}
                  </h3>
                  <ul className="mt-5 space-y-3">
                    {rows.map((item) => (
                      <li
                        key={item.id}
                        className="flex gap-3 text-[13px] leading-relaxed text-steel"
                      >
                        <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 bg-olive" />
                        {item.item}
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>

          <div className="mt-10 border border-forest/15 bg-paper p-6 lg:p-8">
            <h3 className="font-display text-lg uppercase leading-tight tracking-wide text-forest">
              Cadet &amp; guardian declaration
            </h3>
            <p className="mt-3 max-w-3xl text-[13.5px] leading-relaxed text-steel">
              By enrolling, the cadet and guardian confirm they have read and understood the rules,
              daily routine, mobile-phone restrictions and zero-tolerance clauses in this handbook,
              and accept that a violation of discipline or safety rules leads to strict
              disciplinary action, including rustication without fee refund.
            </p>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Link
              href="/fees"
              className="inline-flex items-center gap-2 border border-forest/25 px-6 py-3 font-mono text-[10.5px] uppercase tracking-[0.18em] text-forest transition-colors hover:border-forest"
            >
              Fees, batches &amp; scholarships
            </Link>
            <Link
              href="/admission"
              className="inline-flex items-center gap-2 bg-forest px-6 py-3 font-mono text-[10.5px] uppercase tracking-[0.18em] text-white transition-colors hover:bg-ink"
            >
              Start an admission enquiry
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
