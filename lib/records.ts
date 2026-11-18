/**
 * Verified student testimonials.
 *
 * Intentionally empty: no testimonials may be published until the academy has
 * documented consent from the student concerned. The homepage renders an
 * honest empty state rather than invented quotes.
 */
export type Testimonial = {
  quote: string;
  name: string;
  entry: string;
  year: string;
};

export const testimonials: Testimonial[] = [];

/**
 * Achievement records.
 *
 * Also intentionally empty. Selection results, merit positions and academy
 * statistics must come from the academy's own verified records. The site shows
 * a programme-level summary (counts derived from the source guide) instead of
 * unverified claims.
 */
export const achievements: { title: string; detail: string; year: string }[] = [];

/** Programme facts derived from the source guide — not performance claims. */
export const programmeFacts = [
  { value: 19, suffix: "", label: "Examinations mapped", detail: "Officer, Agniveer, CAPF, state police and school entries" },
  { value: 5, suffix: "", label: "Examination families", detail: "Officer, soldier–sailor–airman, CAPF, state police, boarding schools" },
  { value: 4, suffix: "", label: "Training tracks", detail: "Foundation, officer entry, soldier & police, screening" },
  { value: 21, suffix: " days", label: "SSB module ceiling", detail: "14-to-21-day interview and GTO module" },
];

export const upcomingBatches = [
  {
    title: "Foundation Batch",
    entry: "Class V – VIII",
    status: "Enquiries open",
    note: "AISSEE, RMS CET and RIMC preparation. Commencement dates are issued by the admissions office.",
  },
  {
    title: "Officer Entry Batch",
    entry: "Class 12 / Graduate",
    status: "Enquiries open",
    note: "NDA, CDS, AFCAT and CAPF AC, including the SSB module.",
  },
  {
    title: "Soldier & Police Batch",
    entry: "Class 8 – 12",
    status: "Enquiries open",
    note: "Agniveer, Navy, Coast Guard, SSC and state police, with daily ground conditioning.",
  },
];
