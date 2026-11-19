import type { Exam, Level } from "@/lib/exams";

/**
 * Eligibility rules used by the eligibility calculator.
 *
 * Age windows, qualification levels, stream requirements and minimum
 * measurements are transcribed from the academy's reference guide — the same
 * source as `lib/exams.ts`. Where the guide does not state a number, no number
 * is entered and the result carries a "verify" note instead.
 */

export type Gender = "male" | "female";
export type Stream = "pcm" | "non-pcm" | "not-sure";

export type EligibilityInput = {
  dob: string;
  level: Level;
  stream: Stream;
  gender: Gender;
  height?: number;
  chest?: number;
};

export type Criterion = {
  slug: string;
  minAge: number;
  maxAge: number;
  minLevel: Level;
  /** "mandatory" = entry requires PCM; "branch" = only some branches do. */
  pcm?: "mandatory" | "branch";
  maleOnly?: boolean;
  minHeight?: { male?: number; female?: number };
  minChest?: number;
  ageNote?: string;
  caveat?: string;
};

const levelRank: Record<Level, number> = {
  school: 0,
  class10: 1,
  class12: 2,
  graduate: 3,
};

export const levelLabels: Record<Level, string> = {
  school: "Class V – VIII",
  class10: "Class 10",
  class12: "Class 12",
  graduate: "Graduate",
};

export const criteria: Criterion[] = [
  {
    slug: "upsc-nda",
    minAge: 16.5,
    maxAge: 19.5,
    minLevel: "class12",
    pcm: "branch",
    minHeight: { male: 157.5, female: 152 },
    caveat:
      "PCM is mandatory for Navy and Air Force cadet entries; Army entries accept other streams. Air Force Flying Branch requires 162.5 cm.",
  },
  {
    slug: "upsc-cds",
    minAge: 19,
    maxAge: 25,
    minLevel: "graduate",
    minHeight: { male: 157.5, female: 152 },
    caveat:
      "Age windows differ by academy (IMA, INA, AFA, OTA) and are set by the current UPSC notification.",
  },
  {
    slug: "afcat",
    minAge: 20,
    maxAge: 26,
    minLevel: "graduate",
    pcm: "branch",
    minHeight: { male: 162.5, female: 152 },
    caveat:
      "Flying Branch requires PCM at 10+2 and 162.5 cm; Ground Duty and Technical branches have separate age and height standards.",
  },
  {
    slug: "territorial-army",
    minAge: 18,
    maxAge: 42,
    minLevel: "graduate",
    minHeight: { male: 157.5, female: 152 },
    caveat: "Applicants must also be gainfully employed, as required by the Territorial Army entry.",
  },
  {
    slug: "tes",
    minAge: 16.5,
    maxAge: 19.5,
    minLevel: "class12",
    pcm: "mandatory",
    maleOnly: true,
    minHeight: { male: 157.5 },
    ageNote: "Age window and cut-offs are set by the latest Army notification.",
    caveat: "Shortlisting is on JEE Main and PCM marks; there is no written examination.",
  },
  {
    slug: "tgc-ssc-tech",
    minAge: 20,
    maxAge: 27,
    minLevel: "graduate",
    minHeight: { male: 157.5, female: 152 },
    ageNote: "Age window is set by the latest Army notification.",
    caveat: "Engineering graduates are shortlisted directly for the SSB.",
  },
  {
    slug: "ncc-special-entry",
    minAge: 19,
    maxAge: 25,
    minLevel: "graduate",
    minHeight: { male: 157.5 },
    ageNote: "Age window is set by the latest Army notification.",
    caveat: "Requires an NCC 'C' Certificate.",
  },
  {
    slug: "army-agniveer",
    minAge: 17.5,
    maxAge: 21,
    minLevel: "class10",
    minHeight: { male: 162 },
    caveat: "Height varies by region (162–170 cm); Class 8 is accepted for some trades.",
  },
  {
    slug: "agniveer-vayu",
    minAge: 17.5,
    maxAge: 21,
    minLevel: "class12",
    pcm: "mandatory",
    minHeight: { male: 152.5, female: 152.5 },
    caveat: "Requires Physics, Mathematics and English at 10+2, or a three-year diploma.",
  },
  {
    slug: "navy-agniveer-ssr-mr",
    minAge: 17.5,
    maxAge: 21,
    minLevel: "class10",
    pcm: "branch",
    minHeight: { male: 157, female: 152 },
    caveat: "SSR requires 10+2 with Mathematics and Physics; MR accepts Class 10.",
  },
  {
    slug: "indian-coast-guard",
    minAge: 18,
    maxAge: 22,
    minLevel: "class10",
    minHeight: { male: 157 },
    caveat: "Yantrik requires an engineering diploma; Navik (GD) requires 10+2 with Mathematics and Physics.",
  },
  {
    slug: "upsc-capf-ac",
    minAge: 20,
    maxAge: 25,
    minLevel: "graduate",
    minHeight: { male: 165, female: 157 },
    minChest: 81,
  },
  {
    slug: "ssc-cpo",
    minAge: 20,
    maxAge: 25,
    minLevel: "graduate",
    minHeight: { male: 170, female: 157 },
    minChest: 80,
    caveat: "CISF SI (Fire) has a different age band and requires B.Sc PCM or an engineering diploma.",
  },
  {
    slug: "ssc-gd-constable",
    minAge: 18,
    maxAge: 23,
    minLevel: "class10",
    minHeight: { male: 170, female: 157 },
    minChest: 80,
    ageNote: "Upper age limit carries relaxations for OBC, SC and ST candidates.",
  },
  {
    slug: "state-police-si",
    minAge: 21,
    maxAge: 28,
    minLevel: "graduate",
    minHeight: { male: 168, female: 152 },
    minChest: 79,
    ageNote: "Age and measurements vary by state notification (Uttar Pradesh shown).",
  },
  {
    slug: "state-police-constable",
    minAge: 18,
    maxAge: 25,
    minLevel: "class12",
    minHeight: { male: 168, female: 152 },
    minChest: 79,
    ageNote: "Upper age limit varies by gender and state category (Uttar Pradesh shown).",
  },
  {
    slug: "sainik-school-aissee",
    minAge: 10,
    maxAge: 15,
    minLevel: "school",
    ageNote: "Class VI entry: 10–12 years. Class IX entry: 13–15 years, as on 31 March.",
  },
  {
    slug: "rms-cet",
    minAge: 10,
    maxAge: 15,
    minLevel: "school",
    ageNote: "Class VI entry: 10–12 years. Class IX entry: 13–15 years, as on 31 March.",
  },
  {
    slug: "rimc-dehradun",
    minAge: 11.5,
    maxAge: 13,
    minLevel: "school",
    ageNote: "11.5–13 years as on 31 March, studying in or having passed Class VII.",
  },
];

export type CheckState = "pass" | "fail" | "info";

export type EligibilityResult = {
  exam: Exam;
  status: "eligible" | "verify" | "ineligible";
  age: number | null;
  reasons: string[];
  checks: { label: string; state: CheckState; detail: string }[];
};

export function ageInYears(dob: string, on = new Date()): number | null {
  const birth = new Date(dob);
  if (Number.isNaN(birth.getTime()) || birth > on) return null;
  let years = on.getFullYear() - birth.getFullYear();
  const month = on.getMonth() - birth.getMonth();
  if (month < 0 || (month === 0 && on.getDate() < birth.getDate())) years -= 1;
  const anniversary = new Date(on.getFullYear(), birth.getMonth(), birth.getDate());
  if (anniversary > on) anniversary.setFullYear(anniversary.getFullYear() - 1);
  const next = new Date(anniversary);
  next.setFullYear(next.getFullYear() + 1);
  return years + (on.getTime() - anniversary.getTime()) / (next.getTime() - anniversary.getTime());
}

export function evaluate(
  input: EligibilityInput,
  exams: Exam[],
  on = new Date(),
): EligibilityResult[] {
  const age = ageInYears(input.dob, on);
  const examBy = new Map(exams.map((exam) => [exam.slug, exam]));

  return criteria
    .map((criterion) => {
      const exam = examBy.get(criterion.slug);
      if (!exam) return null;

      const checks: EligibilityResult["checks"] = [];
      const reasons: string[] = [];
      let needsVerification = false;

      // Age
      if (age === null) {
        checks.push({ label: "Age", state: "fail", detail: "Enter a valid date of birth." });
        reasons.push("Date of birth missing or invalid");
      } else if (age < criterion.minAge) {
        const gap = criterion.minAge - age;
        if (gap <= 1) {
          checks.push({
            label: "Age",
            state: "info",
            detail: `You turn ${criterion.minAge} within a year — check the next cycle's window.`,
          });
          needsVerification = true;
          reasons.push(`Below the minimum age of ${criterion.minAge} for this cycle`);
        } else {
          checks.push({
            label: "Age",
            state: "fail",
            detail: `Minimum age is ${criterion.minAge} years; you are ${age.toFixed(1)}.`,
          });
          reasons.push(`Below the minimum age of ${criterion.minAge}`);
        }
      } else if (age > criterion.maxAge) {
        checks.push({
          label: "Age",
          state: "fail",
          detail: `Upper age limit is ${criterion.maxAge} years; you are ${age.toFixed(1)}.`,
        });
        reasons.push(`Above the upper age limit of ${criterion.maxAge}`);
      } else {
        checks.push({
          label: "Age",
          state: "pass",
          detail: `Within the ${criterion.minAge}–${criterion.maxAge} year window (${age.toFixed(1)}).`,
        });
      }

      // Qualification
      if (levelRank[input.level] < levelRank[criterion.minLevel]) {
        checks.push({
          label: "Qualification",
          state: "fail",
          detail: `Requires ${levelLabels[criterion.minLevel]}; you selected ${levelLabels[input.level]}.`,
        });
        reasons.push(`Qualification below ${levelLabels[criterion.minLevel]}`);
      } else {
        checks.push({
          label: "Qualification",
          state: "pass",
          detail: `Meets the ${levelLabels[criterion.minLevel]} requirement.`,
        });
      }

      // Stream
      if (criterion.pcm && input.stream !== "pcm") {
        if (criterion.pcm === "mandatory") {
          checks.push({
            label: "Stream",
            state: "fail",
            detail: "Physics, Chemistry and Mathematics at 10+2 are required.",
          });
          reasons.push("PCM stream required");
        } else {
          checks.push({
            label: "Stream",
            state: "info",
            detail: "Some branches require PCM at 10+2 — confirm the branch before applying.",
          });
          needsVerification = true;
        }
      } else if (criterion.pcm) {
        checks.push({ label: "Stream", state: "pass", detail: "PCM stream satisfies this entry." });
      }

      // Gender restriction stated by the source guide
      if (criterion.maleOnly && input.gender === "female") {
        checks.push({
          label: "Gender",
          state: "fail",
          detail: "This entry is listed for male candidates in the reference guide.",
        });
        reasons.push("Entry listed for male candidates");
      }

      // Height
      const minHeight = criterion.minHeight?.[input.gender];
      if (minHeight && input.height) {
        if (input.height < minHeight) {
          checks.push({
            label: "Height",
            state: "fail",
            detail: `Minimum ${minHeight} cm for this entry; you entered ${input.height} cm.`,
          });
          reasons.push(`Height below the ${minHeight} cm minimum`);
        } else {
          checks.push({
            label: "Height",
            state: "pass",
            detail: `${input.height} cm meets the ${minHeight} cm minimum.`,
          });
        }
      } else if (minHeight) {
        checks.push({
          label: "Height",
          state: "info",
          detail: `Minimum ${minHeight} cm — add your height to check this.`,
        });
      }

      // Chest
      if (criterion.minChest && input.chest) {
        if (input.chest < criterion.minChest) {
          checks.push({
            label: "Chest",
            state: "fail",
            detail: `Minimum ${criterion.minChest} cm; you entered ${input.chest} cm.`,
          });
          reasons.push(`Chest below the ${criterion.minChest} cm minimum`);
        } else {
          checks.push({
            label: "Chest",
            state: "pass",
            detail: `${input.chest} cm meets the ${criterion.minChest} cm minimum.`,
          });
        }
      } else if (criterion.minChest) {
        checks.push({
          label: "Chest",
          state: "info",
          detail: `Minimum ${criterion.minChest} cm — add your chest measurement to check this.`,
        });
      }

      const failed = checks.some((check) => check.state === "fail");
      return {
        exam,
        age,
        checks,
        reasons,
        status: failed ? "ineligible" : needsVerification ? "verify" : "eligible",
      } satisfies EligibilityResult;
    })
    .filter((item): item is EligibilityResult => item !== null);
}

export function criterionFor(slug: string) {
  return criteria.find((item) => item.slug === slug);
}
