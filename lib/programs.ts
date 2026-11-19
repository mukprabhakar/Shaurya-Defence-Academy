import type { ProgramSlug } from "@/lib/exams";

export type Program = {
  slug: ProgramSlug;
  index: string;
  title: string;
  subtitle: string;
  entry: string;
  exams: string[];
  summary: string;
  phases: { label: string; focus: string[] }[];
  outcomes: string[];
};

export const programs: Program[] = [
  {
    slug: "foundation",
    index: "01",
    title: "Foundation Batch",
    subtitle: "AISSEE / RMS / RIMC",
    entry: "School level — Class V to Class VIII",
    exams: ["Sainik Schools (AISSEE)", "Rashtriya Military Schools (RMS CET)", "RIMC Dehradun"],
    summary:
      "A school-level foundation built on NCERT Class 5–8 content, aligned to the written papers and viva-voce interviews used by defence boarding schools.",
    phases: [
      {
        label: "Academic core",
        focus: [
          "NCERT Class 5–8 Mathematics",
          "English grammar",
          "Essay writing",
          "Logical intelligence",
          "Static general knowledge",
        ],
      },
      {
        label: "Interview & personality",
        focus: [
          "Spoken English",
          "Personality grooming for RMS and RIMC viva-voce interviews",
          "Confidence and expression practice",
        ],
      },
    ],
    outcomes: [
      "Comfort with the AISSEE Class VI and Class IX paper patterns",
      "Written expression for subjective papers",
      "Interview readiness for RMS and RIMC viva-voce",
    ],
  },
  {
    slug: "officer-entry",
    index: "02",
    title: "Officer Entry Batch",
    subtitle: "NDA / CDS / AFCAT / CAPF AC",
    entry: "Class 12 and graduate level",
    exams: ["UPSC NDA", "UPSC CDS", "AFCAT", "UPSC CAPF (AC)"],
    summary:
      "A two-phase officer programme: a classroom academic module for the written examination, followed by a dedicated SSB interview module.",
    phases: [
      {
        label: "Phase A — Classroom academic module",
        focus: [
          "10+2 Higher Mathematics for NDA",
          "Elementary Mathematics",
          "English",
          "Current affairs and General Studies",
        ],
      },
      {
        label: "Phase B — 14-to-21-day SSB interview module",
        focus: [
          "Officer Intelligence Rating (OIR) tests",
          "Picture Perception & Description Test (PPDT)",
          "Psychological tests — TAT, WAT, SRT, SD",
          "GTO outdoor tasks",
          "Mock personal interviews",
        ],
      },
    ],
    outcomes: [
      "Written-examination coverage mapped to each paper and mark weight",
      "Familiarity with every SSB testing stage",
      "Rehearsed interview and group-task performance",
    ],
  },
  {
    slug: "soldier-police",
    index: "03",
    title: "Soldier, Sailor, Airman & Police Batch",
    subtitle: "Agniveer / SSC GD / SSC CPO / State Police",
    entry: "Class 8, 10 and 12 level",
    exams: [
      "Indian Army Agniveer",
      "Agniveer Vayu",
      "Indian Navy Agniveer (SSR / MR)",
      "Indian Coast Guard",
      "SSC GD Constable",
      "SSC CPO",
      "State Police Sub-Inspector",
      "State Police Constable",
    ],
    summary:
      "Speed-oriented computer-based-test preparation combined with daily morning and evening ground conditioning.",
    phases: [
      {
        label: "Phase A — CBT preparation",
        focus: [
          "Quantitative aptitude",
          "Reasoning",
          "Hindi / English",
          "Static general knowledge",
        ],
      },
      {
        label: "Phase B — Ground conditioning",
        focus: [
          "1.6 km and 5 km timed endurance runs",
          "Pull-ups",
          "Long jump and high jump",
          "Chest expansion workouts",
        ],
      },
    ],
    outcomes: [
      "Timed accuracy for speed-based computer tests",
      "Progressive endurance against service cut-offs",
      "Physical measurement preparation before the PST",
    ],
  },
  {
    slug: "screening",
    index: "04",
    title: "Pre-Admission Physical & Medical Screening",
    subtitle: "Measurement & medical readiness",
    entry: "At admission, before batch allotment",
    exams: ["All officer, soldier, CAPF, police and school entries"],
    summary:
      "A preliminary screening at admission so cadets are counselled into forces for which they meet the exact medical and physical criteria.",
    phases: [
      {
        label: "Measurement screening",
        focus: [
          "Height measurement",
          "Chest expansion",
          "Flat feet screening",
          "Knock knees screening",
          "Carrying angle",
        ],
      },
      {
        label: "Vision screening",
        focus: ["Eyesight assessment (6/6 reference)", "Colour vision screening"],
      },
    ],
    outcomes: [
      "Early identification of correctable gaps",
      "Guidance towards entries the candidate can realistically meet",
      "A documented baseline to track preparation",
    ],
  },
];

export const programBySlug = (list: Program[], slug: string) =>
  list.find((program) => program.slug === slug);

/** Slug → title map used wherever a program is referenced by slug. */
export const programLabelMap = (list: { slug: string; title: string }[]) =>
  Object.fromEntries(list.map((program) => [program.slug, program.title])) as Record<
    string,
    string
  >;

export const comparisonRows: { label: string; values: Record<string, string> }[] = [
  {
    label: "Entry level",
    values: {
      foundation: "Class V – VIII",
      "officer-entry": "Class 12 / Graduate",
      "soldier-police": "Class 8 – 12",
      screening: "All applicants",
    },
  },
  {
    label: "Written focus",
    values: {
      foundation: "Maths, English, intelligence, GK",
      "officer-entry": "Higher Maths, elementary maths, English, GS",
      "soldier-police": "Quant, reasoning, language, static GK",
      screening: "None — measurement only",
    },
  },
  {
    label: "Interview / SSB",
    values: {
      foundation: "Viva-voce grooming",
      "officer-entry": "14–21-day SSB module",
      "soldier-police": "Not applicable",
      screening: "Not applicable",
    },
  },
  {
    label: "Physical training",
    values: {
      foundation: "School-level fitness",
      "officer-entry": "SSB task conditioning",
      "soldier-police": "Daily morning & evening ground",
      screening: "Screening only",
    },
  },
  {
    label: "Target examinations",
    values: {
      foundation: "AISSEE, RMS CET, RIMC",
      "officer-entry": "NDA, CDS, AFCAT, CAPF AC",
      "soldier-police": "Agniveer, Navy, ICG, SSC, state police",
      screening: "All entries",
    },
  },
];
