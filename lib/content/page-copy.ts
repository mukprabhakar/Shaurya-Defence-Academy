/**
 * Editable page copy.
 *
 * Every public page reads its eyebrow, headline (one line per row), intro and
 * section headings from the "Page copy" collection, so the wording is changed in
 * the admin panel rather than in JSX. The defaults below are the fallback used
 * when a record is deleted, so a page never renders empty.
 */

export type PageSectionCopy = {
  key: string;
  eyebrow: string;
  heading: string;
  note: string;
};

export type PageCopySeed = {
  id: string;
  label: string;
  eyebrow: string;
  headline: string[];
  intro: string;
  sections: PageSectionCopy[];
};

const emptySections: PageSectionCopy[] = [];

export const pageCopySeeds: PageCopySeed[] = [
  {
    id: "fees",
    label: "Fees & batches (/fees)",
    eyebrow: "Fees & batches",
    headline: ["What a batch costs,", "before you commit"],
    intro:
      "Durations, daily hours, day-scholar and residential fee bands, installment options and the concession matrix — published together so a family can plan the year.",
    sections: [
      {
        key: "tracks",
        eyebrow: "Training tracks",
        heading: "Six tracks, each priced for its own duration",
        note: "Day-scholar fee covers tuition and physical training. The residential fee adds hostel, mess and kit. Where a track is delivered as a short capsule, both rates are quoted for each duration.",
      },
      {
        key: "addons",
        eyebrow: "Modular add-ons",
        heading: "Join for one part, not the whole course",
        note: "Candidates who clear the written examination independently can take the ground conditioning, test series, medical audit or spoken-English module on its own.",
      },
      {
        key: "policies",
        eyebrow: "Payment & policy",
        heading: "How the fee is paid, and what is refunded",
        note: "",
      },
      {
        key: "scholarships",
        eyebrow: "Concessions",
        heading: "Scholarship & fee concession matrix",
        note: "Concessions are applied at admission against the document listed. Wards of battle casualties receive a full tuition waiver.",
      },
    ],
  },
  {
    id: "handbook",
    label: "Cadet handbook (/handbook)",
    eyebrow: "Cadet rulebook",
    headline: ["Discipline is", "the syllabus"],
    intro:
      "Selection into the armed forces, central armed police and state police turns on conditioning, resilience and self-discipline. This is the standard every cadet — day-scholar or residential — is held to from the first whistle.",
    sections: [
      {
        key: "conduct",
        eyebrow: "Section 1",
        heading: "Code of conduct, attendance & campus discipline",
        note: "",
      },
      {
        key: "routine",
        eyebrow: "Section 2",
        heading: "Daily cadet routine — Monday to Saturday",
        note: "The day runs from the 04:30 whistle to lights out at 22:15, with academic sessions, ground training and supervised self-study in between.",
      },
      {
        key: "mess",
        eyebrow: "Section 3",
        heading: "Seven-day mess menu",
        note: "Built for high-stamina training: fresh seasonal fruit, sprouts and milk daily, with boiled eggs or paneer on alternate days.",
      },
      {
        key: "kit",
        eyebrow: "Section 4",
        heading: "Mandatory hostel & training kit",
        note: "",
      },
    ],
  },
  {
    id: "programs",
    label: "Training programs (/programs)",
    eyebrow: "Training programs",
    headline: ["Four tracks.", "One timetable."],
    intro:
      "Batches are organised around the selection methodology of the target entry — classroom academics, ground conditioning and interview training, delivered together.",
    sections: emptySections,
  },
  {
    id: "exams",
    label: "Examinations (/exams)",
    eyebrow: "Directory",
    headline: ["Defence examinations."],
    intro:
      "Every entry the academy prepares for, organised by tier: officer-level, soldier, sailor and airman, paramilitary, state police and defence boarding schools. Filter by qualification, age band or force, then open an entry for its full detail.",
    sections: emptySections,
  },
  {
    id: "admission",
    label: "Admission (/admission)",
    eyebrow: "Admission",
    headline: ["Begin your journey."],
    intro:
      "Share the student's details and the target examination. The admissions office confirms eligibility and the physical benchmark before discussing a batch.",
    sections: emptySections,
  },
  {
    id: "physical-training",
    label: "Physical training (/physical-training)",
    eyebrow: "Ground conditioning",
    headline: ["The test is timed.", "Train that way."],
    intro:
      "Morning and evening ground sessions built around the distances, repetitions and stations each service actually measures — from the 1.6 km run to the 5 km physical efficiency test.",
    sections: emptySections,
  },
  {
    id: "about",
    label: "The Academy (/about)",
    eyebrow: "Academy profile",
    headline: ["Built for the day", "the board calls."],
    intro:
      "A defence preparation institution for candidates entering the Armed Forces, Central Armed Police Forces, state police and military schools — organised around how each authority actually selects.",
    sections: emptySections,
  },
  {
    id: "results",
    label: "Results (/results)",
    eyebrow: "Selection records",
    headline: ["A result is a record,", "not a poster."],
    intro:
      "Selection outcomes are published here only after the academy holds the supporting document. Where a candidate has asked not to be named, the record is counted without a name — never replaced with an illustrative one.",
    sections: emptySections,
  },
  {
    id: "gallery",
    label: "Gallery (/gallery)",
    eyebrow: "Visual record",
    headline: ["The ground,", "as it is used."],
    intro:
      "Training environments, instruction rooms and the daily routine — presented as measured plates where a photograph is not yet published, so nothing on this page misrepresents the campus.",
    sections: emptySections,
  },
  {
    id: "blog",
    label: "Blog (/blog)",
    eyebrow: "Guidance notes",
    headline: ["Preparation,", "written down properly."],
    intro:
      "Eligibility, physical standards, written work and the interview stage — explained by the desk accountable for each subject. No promises, no invented numbers; where a criterion comes from an official notification, it is quoted as such.",
    sections: emptySections,
  },
  {
    id: "news",
    label: "News (/news)",
    eyebrow: "Academy notices",
    headline: ["Notices,", "dated and on the record."],
    intro:
      "Admission updates, examination notices and administrative announcements from the academy office. Every notice carries the date it was published — and is edited or withdrawn when the position changes, never quietly rewritten.",
    sections: emptySections,
  },
  {
    id: "team",
    label: "Our team (/team)",
    eyebrow: "Appointments & responsibilities",
    headline: ["One cadet.", "Three mentors."],
    intro:
      "Academic teaching, ground instruction and interview preparation are delivered by separate appointments that work from the same candidate record. This page lists the roles the academy runs, not a directory of claims.",
    sections: emptySections,
  },
  {
    id: "advisory-committee",
    label: "Advisory committee (/advisory-committee)",
    eyebrow: "Advisory committee",
    headline: ["Guided by service.", "Grounded in standard."],
    intro:
      "Officers and specialists serving across India's defence and government systems who guide the academy's institutional discipline, officer orientation, and academic standards.",
    sections: emptySections,
  },
  {
    id: "eligibility-calculator",
    label: "Eligibility calculator (/eligibility-calculator)",
    eyebrow: "Eligibility check",
    headline: ["Which entry", "fits you?"],
    intro:
      "Six details are enough to narrow the examinations down to the ones your age, qualification and measurements can actually support — before a batch, a fee or a move is discussed.",
    sections: emptySections,
  },
];

/** Copy for one page, falling back to the shipped default. */
export function pageCopyFor<T extends { id: string; key?: string }>(
  list: T[],
  id: string,
): PageCopySeed {
  const record = list.find((page) => (page.key ?? page.id) === id);
  if (record) return record as unknown as PageCopySeed;
  return pageCopySeeds.find((page) => page.id === id) ?? pageCopySeeds[0];
}

/** Copy for one section, resolving that page's shipped defaults automatically. */
export function sectionFor(pageId: string, copy: PageCopySeed, key: string): PageSectionCopy {
  const fallbacks = pageCopySeeds.find((page) => page.id === pageId)?.sections ?? [];
  return sectionCopy(fallbacks, copy, key);
}

/** Copy for one section of a page, falling back to the shipped default. */
export function sectionCopy(
  fallbacks: PageSectionCopy[],
  page: { sections: Array<{ key: string; eyebrow: string; heading: string; note: string }> },
  key: string,
): PageSectionCopy {
  const fallback = fallbacks.find((section) => section.key === key);
  const record = page.sections.find((section) => section.key === key);
  return {
    key,
    eyebrow: record?.eyebrow || fallback?.eyebrow || "",
    heading: record?.heading || fallback?.heading || "",
    note: record?.note || fallback?.note || "",
  };
}
