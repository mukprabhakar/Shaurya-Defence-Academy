"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  HelpCircle,
  RotateCcw,
  XCircle,
} from "lucide-react";
import {
  evaluate,
  levelLabels,
  type EligibilityResult,
  type Gender,
  type Stream,
} from "@/lib/eligibility";
import type { Exam, Level } from "@/lib/exams";
import type { Program } from "@/lib/programs";

type FormState = {
  dob: string;
  level: Level | "";
  stream: Stream;
  gender: Gender | "";
  height: string;
  chest: string;
};

const emptyForm: FormState = {
  dob: "",
  level: "",
  stream: "not-sure",
  gender: "",
  height: "",
  chest: "",
};

const statusStyles = {
  eligible: "border-olive/45 bg-white",
  verify: "border-amber-700/35 bg-white",
  ineligible: "border-forest/12 bg-[#fbfbf9]",
} as const;

const statusLabels = {
  eligible: "Eligible",
  verify: "Check details",
  ineligible: "Not eligible",
} as const;

const statusIcons = {
  eligible: CheckCircle2,
  verify: HelpCircle,
  ineligible: XCircle,
} as const;

const statusIconTone = {
  eligible: "text-olive",
  verify: "text-amber-700",
  ineligible: "text-steel",
} as const;

function ResultCard({ result }: { result: EligibilityResult }) {
  const Icon = statusIcons[result.status];

  return (
    <details className={`group border ${statusStyles[result.status]}`}>
      <summary className="flex cursor-pointer list-none items-start gap-4 p-5 marker:hidden">
        <Icon
          size={18}
          className={`mt-0.5 shrink-0 ${statusIconTone[result.status]}`}
          aria-hidden="true"
        />
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <h3 className="font-display text-base uppercase tracking-wide text-forest">
              {result.exam.name}
            </h3>
            <span
              className={`font-mono text-[8.5px] uppercase tracking-[0.18em] ${
                result.status === "eligible"
                  ? "text-olive"
                  : result.status === "verify"
                    ? "text-amber-700"
                    : "text-steel"
              }`}
            >
              {statusLabels[result.status]}
            </span>
          </div>
          <p className="mt-1 text-[12px] leading-relaxed text-steel">
            {result.exam.age} · {result.exam.qualification}
          </p>
          {result.reasons.length > 0 ? (
            <p className="mt-2 text-[12px] leading-relaxed text-forest/70">
              {result.reasons.join(" · ")}
            </p>
          ) : null}
        </div>
        <ChevronDown
          size={15}
          className="mt-1 shrink-0 text-steel transition-transform group-open:rotate-180"
          aria-hidden="true"
        />
      </summary>

      <div className="border-t border-forest/10 px-5 pb-5 pt-4">
        <ul className="space-y-2.5">
          {result.checks.map((check, index) => (
            <li key={`${check.label}-${index}`} className="flex gap-3 text-[12.5px] leading-relaxed">
              <span
                className={`mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full ${
                  check.state === "fail"
                    ? "bg-red-800"
                    : check.state === "pass"
                      ? "bg-olive"
                      : "bg-amber-700"
                }`}
                aria-hidden="true"
              />
              <span className="text-steel">
                <span className="font-medium text-forest">{check.label}: </span>
                {check.detail}
              </span>
            </li>
          ))}
        </ul>
        <div className="mt-5 flex flex-wrap items-center gap-4 border-t border-forest/10 pt-4">
          <Link
            href={`/exams/${result.exam.slug}`}
            className="inline-flex items-center gap-1.5 font-mono text-[9.5px] uppercase tracking-[0.18em] text-olive hover:text-forest"
          >
            Open examination
            <ArrowRight size={11} aria-hidden="true" />
          </Link>
          <Link
            href="/admission"
            className="font-mono text-[9.5px] uppercase tracking-[0.18em] text-steel hover:text-forest"
          >
            Ask admissions
          </Link>
        </div>
      </div>
    </details>
  );
}

export function EligibilityCalculator({
  exams,
  programs,
}: {
  exams: Exam[];
  programs: Program[];
}) {
  const [form, setForm] = useState<FormState>(emptyForm);
  const [error, setError] = useState("");
  const [results, setResults] = useState<EligibilityResult[] | null>(null);

  const update = (field: keyof FormState) => (
    event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    setForm((current) => ({ ...current, [field]: event.target.value }));
    setError("");
  };

  const grouped = useMemo(() => {
    if (!results) return null;
    return {
      eligible: results.filter((item) => item.status === "eligible"),
      verify: results.filter((item) => item.status === "verify"),
      ineligible: results.filter((item) => item.status === "ineligible"),
    };
  }, [results]);

  const onSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!form.dob) {
      setError("Enter your date of birth.");
      return;
    }
    if (!form.level) {
      setError("Select your highest completed or appearing qualification.");
      return;
    }
    if (!form.gender) {
      setError("Select a gender — several entries publish different standards.");
      return;
    }

    const birth = new Date(form.dob);
    if (Number.isNaN(birth.getTime()) || birth > new Date()) {
      setError("Enter a valid date of birth.");
      return;
    }

    const years = (Date.now() - birth.getTime()) / (365.25 * 24 * 60 * 60 * 1000);
    if (years < 5 || years > 65) {
      setError("The calculator checks entries for candidates between 5 and 65 years of age.");
      return;
    }

    let parsedHeight: number | undefined;
    if (form.height) {
      parsedHeight = Number(form.height);
      if (Number.isNaN(parsedHeight) || parsedHeight < 100 || parsedHeight > 250) {
        setError("Enter a valid height between 100 cm and 250 cm.");
        return;
      }
    }

    let parsedChest: number | undefined;
    if (form.chest) {
      parsedChest = Number(form.chest);
      if (Number.isNaN(parsedChest) || parsedChest < 50 || parsedChest > 150) {
        setError("Enter a valid chest measurement between 50 cm and 150 cm.");
        return;
      }
    }

    const computed = evaluate(
      {
        dob: form.dob,
        level: form.level,
        stream: form.stream,
        gender: form.gender,
        height: parsedHeight,
        chest: parsedChest,
      },
      exams,
    );

    setResults(computed);
  };

  const reset = () => {
    setForm(emptyForm);
    setResults(null);
    setError("");
  };

  return (
    <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
      <div className="lg:col-span-5">
        <form onSubmit={onSubmit} noValidate className="border border-forest/12 bg-white p-6 sm:p-7">
          <p className="eyebrow">Candidate details</p>
          <h2 className="mt-3 font-display text-xl uppercase tracking-wide text-forest">
            Six details, one check.
          </h2>
          <p className="mt-2 text-[12.5px] leading-relaxed text-steel">
            Nothing entered here is sent to a server or stored. The check runs in this browser.
          </p>

          <div className="mt-6 space-y-5">
            <div>
              <label htmlFor="dob" className="field-label">
                Date of birth *
              </label>
              <input
                id="dob"
                type="date"
                value={form.dob}
                onChange={update("dob")}
                className="field"
              />
            </div>

            <div>
              <label htmlFor="level" className="field-label">
                Highest qualification *
              </label>
              <select id="level" value={form.level} onChange={update("level")} className="field">
                <option value="">Select qualification</option>
                {(Object.keys(levelLabels) as Level[]).map((level) => (
                  <option key={level} value={level}>
                    {levelLabels[level]}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="stream" className="field-label">
                10+2 stream
              </label>
              <select
                id="stream"
                value={form.stream}
                onChange={update("stream")}
                className="field"
              >
                <option value="pcm">Science with Physics, Chemistry &amp; Maths</option>
                <option value="non-pcm">Science / Arts / Commerce without PCM</option>
                <option value="not-sure">Not applicable or not sure</option>
              </select>
            </div>

            <fieldset>
              <legend className="field-label">Gender *</legend>
              <div className="grid grid-cols-2 gap-2">
                {(["male", "female"] as Gender[]).map((gender) => (
                  <label
                    key={gender}
                    className={`flex cursor-pointer items-center gap-2.5 border px-4 py-3 font-mono text-[10px] uppercase tracking-[0.16em] transition-colors ${
                      form.gender === gender
                        ? "border-olive bg-paper text-forest"
                        : "border-forest/15 bg-white text-steel hover:border-olive/60"
                    }`}
                  >
                    <input
                      type="radio"
                      name="gender"
                      value={gender}
                      checked={form.gender === gender}
                      onChange={update("gender")}
                      className="accent-olive"
                    />
                    {gender}
                  </label>
                ))}
              </div>
            </fieldset>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label htmlFor="height" className="field-label">
                  Height (cm)
                </label>
                <input
                  id="height"
                  type="number"
                  inputMode="decimal"
                  min={100}
                  max={230}
                  value={form.height}
                  onChange={update("height")}
                  placeholder="e.g. 170"
                  className="field"
                />
              </div>
              <div>
                <label htmlFor="chest" className="field-label">
                  Chest (cm)
                </label>
                <input
                  id="chest"
                  type="number"
                  inputMode="decimal"
                  min={50}
                  max={150}
                  value={form.chest}
                  onChange={update("chest")}
                  placeholder="e.g. 82"
                  className="field"
                />
              </div>
            </div>
          </div>

          <div aria-live="polite">
            {error ? (
              <p className="mt-4 flex items-start gap-2 border border-red-800/30 bg-red-50 p-3 text-[12px] leading-relaxed text-red-900">
                <AlertCircle size={14} className="mt-0.5 shrink-0" aria-hidden="true" />
                {error}
              </p>
            ) : null}
          </div>

          <div className="mt-6 flex items-center gap-3 border-t border-forest/10 pt-5">
            <button type="submit" className="btn-primary flex-1">
              Check eligibility
              <ArrowRight size={14} aria-hidden="true" />
            </button>
            {results ? (
              <button
                type="button"
                onClick={reset}
                className="grid h-12 w-12 place-items-center border border-forest/20 text-steel transition-colors hover:border-forest hover:text-forest"
                aria-label="Reset the calculator"
              >
                <RotateCcw size={15} aria-hidden="true" />
              </button>
            ) : null}
          </div>

          <p className="mt-4 text-[11px] leading-relaxed text-steel/80">
            Age relaxations, hill-region height relaxations and medical standards are set by the
            recruiting authority. Confirm any result against the current official notification.
          </p>
        </form>
      </div>

      <div className="lg:col-span-7">
        {!results || !grouped ? (
          <div className="flex h-full min-h-[360px] flex-col justify-center border border-dashed border-forest/20 bg-white/60 p-8">
            <p className="eyebrow">Result</p>
            <h2 className="mt-3 font-display text-2xl uppercase leading-tight tracking-wide text-forest">
              Your shortlist appears here.
            </h2>
            <p className="mt-3 max-w-md text-[13.5px] leading-relaxed text-steel">
              Fill in the details and submit. Each entry is marked eligible, worth checking, or not
              eligible — with the specific criterion that decided it.
            </p>
            <ul className="mt-6 grid gap-2 border-t border-forest/10 pt-5 sm:grid-cols-2">
              {programs.slice(0, 4).map((program) => (
                <li key={program.slug} className="text-[12px] leading-relaxed text-steel">
                  <span className="font-mono text-[9px] tracking-[0.16em] text-olive">
                    {program.index}
                  </span>{" "}
                  {program.title}
                </li>
              ))}
            </ul>
          </div>
        ) : (
          <div>
            <div className="grid grid-cols-3 gap-px border border-forest/12 bg-forest/12">
              {[
                { label: "Eligible", value: grouped.eligible.length, tone: "text-olive" },
                { label: "Check details", value: grouped.verify.length, tone: "text-amber-700" },
                { label: "Not eligible", value: grouped.ineligible.length, tone: "text-steel" },
              ].map((item) => (
                <div key={item.label} className="bg-white p-5">
                  <p className={`font-display text-3xl leading-none ${item.tone}`}>{item.value}</p>
                  <p className="mt-2 font-mono text-[8.5px] uppercase tracking-[0.16em] text-steel">
                    {item.label}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-4 flex items-start gap-2.5 border border-forest/15 bg-paper p-4">
              <AlertCircle size={15} className="mt-0.5 shrink-0 text-olive" aria-hidden="true" />
              <p className="text-[12px] leading-relaxed text-steel">
                {grouped.eligible.length > 0
                  ? `Based on what you entered, ${grouped.eligible.length} ${
                      grouped.eligible.length === 1 ? "entry is" : "entries are"
                    } open to you. Entries marked “check details” depend on a branch, stream or document the calculator cannot confirm.`
                  : "No entry is fully open on these details. Review the reasons above — a different stream, qualification or cycle can change the outcome."}
              </p>
            </div>

            {(["eligible", "verify", "ineligible"] as const).map((status) => {
              const items = grouped[status];
              if (items.length === 0) return null;
              return (
                <div key={status} className="mt-6">
                  <div className="flex items-center justify-between border-b border-forest/12 pb-2">
                    <h3 className="font-mono text-[9.5px] uppercase tracking-[0.2em] text-forest/60">
                      {status === "eligible"
                        ? "Eligible on your details"
                        : status === "verify"
                          ? "Worth checking"
                          : "Not eligible"}
                    </h3>
                    <span className="font-mono text-[9px] tracking-[0.16em] text-steel">
                      {String(items.length).padStart(2, "0")}
                    </span>
                  </div>
                  <div className="mt-3 space-y-2.5">
                    {items.map((item) => (
                      <ResultCard key={item.exam.slug} result={item} />
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
