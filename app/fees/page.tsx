import type { Metadata } from "next";
import { breadcrumbSchema, buildPageMetadata, jsonLd } from "@/lib/seo";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { published, readContent } from "@/lib/content/store";
import { pageCopyFor, sectionFor } from "@/lib/content/page-copy";
import { HeadlineLines } from "@/components/site/HeadlineLines";

export const dynamic = "force-dynamic";

export const metadata: Metadata = buildPageMetadata({
  title: "Fees, Batches & Scholarships",
  description:
    "Day-scholar and residential fee bands, batch durations, instalment plans, hostel charges, scholarship concessions, and refund rules.",
  path: "/fees",
  keywords: [
    "Defence Academy Fees",
    "Defence academy fees in Meerut",
    "NDA coaching fees in Meerut",
  ],
});

const termGroups = ["Instalments", "Kit & hostel", "Refund & transfer"] as const;

export default async function FeesPage() {
  const content = await readContent();
  const plans = published(content.fees);
  const tracks = plans.filter((plan) => plan.group === "Track");
  const addOns = plans.filter((plan) => plan.group === "Add-on");
  const terms = published(content.feeTerms);
  const scholarships = published(content.scholarships);
  const batches = published(content.batches);
  const copy = pageCopyFor(content.pages, "fees");
  const trackCopy = sectionFor("fees", copy, "tracks");
  const addOnCopy = sectionFor("fees", copy, "addons");
  const policyCopy = sectionFor("fees", copy, "policies");
  const scholarshipCopy = sectionFor("fees", copy, "scholarships");

  const feesFaqSchema =
    terms.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: terms.map((term) => ({
            "@type": "Question",
            name: term.title,
            acceptedAnswer: { "@type": "Answer", text: term.detail },
          })),
        }
      : null;

  const schemas = [
    ...(feesFaqSchema ? [feesFaqSchema] : []),
    breadcrumbSchema(content.settings.url, [
      { name: "Home", path: "/" },
      { name: "Fees", path: "/fees" },
    ]),
  ];

  return (
    <>
      <section className="camo-field relative overflow-hidden pb-16 pt-32 lg:pb-20 lg:pt-40">
        <div className="tactical-grid-light absolute inset-0 opacity-40" aria-hidden="true" />
        <div className="noise-layer" aria-hidden="true" />
        <div className="container-x relative">
          <Breadcrumbs tone="light" items={[{ label: "Fees" }]} />
          <p className="eyebrow-light mt-8">{copy.eyebrow}</p>
          <h1 className="display-xl mt-5 max-w-4xl text-white">
            <HeadlineLines lines={copy.headline} />
          </h1>
          <p className="mt-6 max-w-2xl text-[15px] leading-relaxed text-white/60">{copy.intro}</p>
          <nav aria-label="Fees on this page" className="mt-10 flex flex-wrap gap-2">
            {[
              { label: "Training tracks", href: "#tracks" },
              { label: "Add-on modules", href: "#addons" },
              { label: "Policies", href: "#policies" },
              { label: "Scholarships", href: "#scholarships" },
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

      <section id="tracks" className="scroll-mt-24 bg-paper py-16 lg:py-20">
        <div className="container-x">
          <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-olive">
            {trackCopy.eyebrow}
          </p>
          <h2 className="mt-4 font-display text-3xl uppercase leading-tight tracking-wide text-forest sm:text-4xl">
            {trackCopy.heading}
          </h2>
          {trackCopy.note ? (
            <p className="mt-4 max-w-2xl text-[14.5px] leading-relaxed text-steel">{trackCopy.note}</p>
          ) : null}

          <div className="mt-10 space-y-4">
            {tracks.map((plan) => (
              <article
                key={plan.id}
                className="border border-forest/12 bg-white p-6 lg:grid lg:grid-cols-12 lg:gap-8 lg:p-8"
              >
                <div className="lg:col-span-5">
                  <h3 className="font-display text-xl uppercase leading-tight tracking-wide text-forest">
                    {plan.title}
                  </h3>
                  <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.16em] text-olive">
                    {plan.exams}
                  </p>
                  <p className="mt-4 text-[13.5px] leading-relaxed text-steel">{plan.duration}</p>
                  <p className="mt-2 text-[13px] leading-relaxed text-steel/80">{plan.delivery}</p>
                </div>
                <dl className="mt-6 space-y-4 border-t border-forest/10 pt-5 lg:col-span-7 lg:mt-0 lg:grid lg:grid-cols-2 lg:gap-6 lg:space-y-0 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
                  <div>
                    <dt className="font-mono text-[9.5px] uppercase tracking-[0.18em] text-steel/70">
                      Day-scholar
                    </dt>
                    <dd className="mt-2 text-[14px] font-semibold leading-relaxed text-forest">
                      {plan.scholarFee}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[9.5px] uppercase tracking-[0.18em] text-steel/70">
                      Residential
                    </dt>
                    <dd className="mt-2 text-[14px] font-semibold leading-relaxed text-forest">
                      {plan.residentialFee}
                    </dd>
                  </div>
                </dl>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="addons" className="scroll-mt-24 bg-white py-16 lg:py-20">
        <div className="container-x">
          <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-olive">
            {addOnCopy.eyebrow}
          </p>
          <h2 className="mt-4 font-display text-3xl uppercase leading-tight tracking-wide text-forest sm:text-4xl">
            {addOnCopy.heading}
          </h2>
          {addOnCopy.note ? (
            <p className="mt-4 max-w-2xl text-[14.5px] leading-relaxed text-steel">{addOnCopy.note}</p>
          ) : null}

          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            {addOns.map((plan) => (
              <article key={plan.id} className="border border-forest/12 bg-paper p-6">
                <h3 className="font-display text-lg uppercase leading-tight tracking-wide text-forest">
                  {plan.title}
                </h3>
                <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.16em] text-olive">
                  {plan.duration}
                </p>
                <p className="mt-4 text-[13.5px] leading-relaxed text-steel">{plan.delivery}</p>
                <p className="mt-4 border-t border-forest/10 pt-4 text-[13px] leading-relaxed text-steel">
                  <span className="font-mono text-[9.5px] uppercase tracking-[0.18em] text-steel/70">
                    Eligible candidates
                  </span>
                  <br />
                  {plan.exams}
                </p>
                <p className="mt-4 font-display text-lg text-forest">{plan.scholarFee}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="policies" className="scroll-mt-24 bg-paper py-16 lg:py-20">
        <div className="container-x">
          <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-olive">
            {policyCopy.eyebrow}
          </p>
          <h2 className="mt-4 font-display text-3xl uppercase leading-tight tracking-wide text-forest sm:text-4xl">
            {policyCopy.heading}
          </h2>
          {policyCopy.note ? (
            <p className="mt-4 max-w-2xl text-[14.5px] leading-relaxed text-steel">{policyCopy.note}</p>
          ) : null}

          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {termGroups.map((group) => {
              const rows = terms.filter((term) => term.group === group);
              if (rows.length === 0) return null;
              return (
                <div key={group} className="border border-forest/12 bg-white p-6">
                  <h3 className="font-mono text-[10px] uppercase tracking-[0.2em] text-olive">
                    {group}
                  </h3>
                  <dl className="mt-5 space-y-5">
                    {rows.map((term) => (
                      <div key={term.id}>
                        <dt className="text-[13.5px] font-semibold text-forest">{term.title}</dt>
                        <dd className="mt-1.5 text-[13px] leading-relaxed text-steel">
                          {term.detail}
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

      <section id="scholarships" className="scroll-mt-24 bg-white py-16 lg:py-20">
        <div className="container-x">
          <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-olive">
            {scholarshipCopy.eyebrow}
          </p>
          <h2 className="mt-4 font-display text-3xl uppercase leading-tight tracking-wide text-forest sm:text-4xl">
            {scholarshipCopy.heading}
          </h2>
          {scholarshipCopy.note ? (
            <p className="mt-4 max-w-2xl text-[14.5px] leading-relaxed text-steel">
              {scholarshipCopy.note}
            </p>
          ) : null}

          <div className="mt-10 overflow-x-auto border border-forest/12">
            <table className="w-full min-w-[640px] border-collapse text-left">
              <thead>
                <tr className="bg-forest text-white">
                  <th className="px-5 py-3 font-mono text-[9.5px] uppercase tracking-[0.18em]">
                    Eligibility category
                  </th>
                  <th className="px-5 py-3 font-mono text-[9.5px] uppercase tracking-[0.18em]">
                    Document required
                  </th>
                  <th className="px-5 py-3 font-mono text-[9.5px] uppercase tracking-[0.18em]">
                    Concession
                  </th>
                </tr>
              </thead>
              <tbody>
                {scholarships.map((row, index) => (
                  <tr
                    key={row.id}
                    className={index % 2 === 0 ? "bg-paper" : "bg-white"}
                  >
                    <td className="px-5 py-4 align-top text-[13.5px] font-semibold text-forest">
                      {row.category}
                    </td>
                    <td className="px-5 py-4 align-top text-[13px] leading-relaxed text-steel">
                      {row.document}
                    </td>
                    <td className="px-5 py-4 align-top text-[13px] leading-relaxed text-steel">
                      {row.concession}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {batches.length > 0 ? (
            <div className="mt-10 border border-forest/12 bg-paper p-6">
              <h3 className="font-mono text-[10px] uppercase tracking-[0.2em] text-olive">
                Current intake
              </h3>
              <ul className="mt-4 grid gap-4 sm:grid-cols-3">
                {batches.map((batch) => (
                  <li key={batch.id}>
                    <p className="text-[13.5px] font-semibold text-forest">{batch.title}</p>
                    <p className="mt-1 text-[12.5px] leading-relaxed text-steel">{batch.entry}</p>
                    <p className="mt-1 text-[12.5px] leading-relaxed text-steel/80">{batch.status}</p>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}

          <p className="mt-8 max-w-3xl text-[12.5px] leading-relaxed text-steel/80">
            Fee bands are indicative Tier-2 and Tier-3 city rates and are confirmed in writing by
            the academy office before admission. The current fee sheet, payment schedule and
            refund terms issued at the counter take precedence over any figure published here.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Link
              href="/admission"
              className="inline-flex items-center gap-2 bg-forest px-6 py-3 font-mono text-[10.5px] uppercase tracking-[0.18em] text-white transition-colors hover:bg-ink"
            >
              Book an admission counselling slot
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/programs"
              className="inline-flex items-center gap-2 border border-forest/25 px-6 py-3 font-mono text-[10.5px] uppercase tracking-[0.18em] text-forest transition-colors hover:border-forest"
            >
              Compare the training tracks
            </Link>
          </div>
        </div>
      </section>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd(schemas) }}
      />
    </>
  );
}
