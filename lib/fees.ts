/**
 * Fee and batch architecture.
 *
 * Transcribed from the academy's fee and batch template document. The figures
 * are indicative Tier-2 / Tier-3 city bands from that document; the academy
 * office confirms the current fee sheet at admission. Everything here is
 * editable in Admin → Fees and Admin → Fee terms.
 */

export type FeePlanSeed = {
  group: "Track" | "Add-on";
  title: string;
  exams: string;
  duration: string;
  delivery: string;
  scholarFee: string;
  residentialFee: string;
};

export const feePlans: FeePlanSeed[] = [
  {
    group: "Track",
    title: "Track A — Officer Foundation",
    exams: "NDA with 10+2 board integrated",
    duration: "1 year (Class XII) or 2 years (Class XI–XII)",
    delivery:
      "5 hrs academics/day · 1.5 hrs morning PT · weekly mock and SSB introduction · intake April and July",
    scholarFee: "1-yr ₹55,000–₹75,000 · 2-yr ₹95,000–₹1,30,000",
    residentialFee: "1-yr ₹1,35,000–₹1,75,000 · 2-yr ₹2,40,000–₹3,10,000",
  },
  {
    group: "Track",
    title: "Track B — Officer Target Batch",
    exams: "NDA, CDS, AFCAT, CAPF AC",
    duration: "6 months (target) or 4 months (crash)",
    delivery:
      "4.5 hrs classroom/day · 1 hr morning conditioning · bi-weekly full-length OMR/CBT · intake January, May and September",
    scholarFee: "6-mo ₹28,000–₹42,000 · 4-mo ₹20,000–₹30,000",
    residentialFee: "6-mo ₹72,000–₹95,000 · 4-mo ₹50,000–₹68,000",
  },
  {
    group: "Track",
    title: "Track C — SSB / AFSB Interview Capsule",
    exams: "NDA, CDS, AFCAT, TES, NCC Special Entry",
    duration: "14 days or 21 days (intensive capsule)",
    delivery:
      "7–8 hrs/day full immersion · OIR, PPDT, psychological tests · GTO ground obstacles and two mocks · intake every 1st and 16th",
    scholarFee: "14-day ₹12,000–₹16,000 · 21-day ₹16,000–₹22,000",
    residentialFee: "14-day ₹19,500–₹26,000 · 21-day ₹26,500–₹35,000",
  },
  {
    group: "Track",
    title: "Track D — Armed Forces Non-Officer",
    exams: "Army Agniveer, Agniveer Vayu, Navy Agniveer, Indian Coast Guard",
    duration: "4 months (standard) or 6 months (foundation)",
    delivery:
      "3.5 hrs CBT academics/day · 2 hrs morning and 1.5 hrs evening ground PT · rolling intake",
    scholarFee: "4-mo ₹14,000–₹20,000 · 6-mo ₹20,000–₹28,000",
    residentialFee: "4-mo ₹42,000–₹56,000 · 6-mo ₹60,000–₹78,000",
  },
  {
    group: "Track",
    title: "Track E — CAPF & State Police",
    exams: "SSC GD, SSC CPO, state police SI and constable",
    duration: "5 months (constable / GD) or 6 months (SI / CPO)",
    delivery:
      "4 hrs classroom and CBT/day · 2 hrs endurance PT (4.8 km / 5 km run and jumps) · quarterly intake",
    scholarFee: "5-mo ₹15,000–₹22,000 · 6-mo ₹20,000–₹28,000",
    residentialFee: "5-mo ₹50,000–₹65,000 · 6-mo ₹62,000–₹80,000",
  },
  {
    group: "Track",
    title: "Track F — Defence Boarding School Prep",
    exams: "Sainik School (AISSEE), RMS CET, RIMC",
    duration: "1 year (Class V / VIII) or 2 years (junior foundation)",
    delivery:
      "4 hrs academics and IQ/day · 1 hr sports and drills · viva-voce and interview preparation · intake April and July",
    scholarFee: "1-yr ₹32,000–₹48,000 · 2-yr ₹58,000–₹82,000",
    residentialFee: "1-yr ₹1,05,000–₹1,45,000 · 2-yr ₹1,95,000–₹2,60,000",
  },
  {
    group: "Add-on",
    title: "Ground Physical Conditioning (PET / PST)",
    exams: "Agniveer, SSC GD, SSC CPO, state police aspirants",
    duration: "1 month or 3 months, morning or evening",
    delivery:
      "Timed 1.6 km and 5 km runs, beam pull-ups, long and high jump, chest expansion, biometric timing",
    scholarFee: "1-mo ₹2,500–₹3,500 · 3-mo ₹6,500–₹9,000",
    residentialFee: "Not offered — day module",
  },
  {
    group: "Add-on",
    title: "CBT & OMR Test Series Pass",
    exams: "All written-examination aspirants, including self-study candidates",
    duration: "3 months (30–40 full mocks)",
    delivery:
      "Exam-interface computer lab tests, sectional speed drills, rank analytics and doubt clinics",
    scholarFee: "₹1,500–₹3,000 (one-time pass)",
    residentialFee: "Not offered — day module",
  },
  {
    group: "Add-on",
    title: "Pre-Medical & Diet Audit",
    exams: "All defence and police applicants before the rally",
    duration: "2-day diagnostic camp",
    delivery:
      "6/6 vision and colour blindness check, flat foot and knock knee screening, BMI and corrective exercise plan",
    scholarFee: "₹800–₹1,500 (waived on enrolment)",
    residentialFee: "Not offered — day module",
  },
  {
    group: "Add-on",
    title: "Spoken English & GD Booster",
    exams: "Hindi-medium NDA, CDS, AFCAT and Air Force Phase-II candidates",
    duration: "6 weeks (1.5 hrs/day)",
    delivery:
      "Group discussion practice, lecturette topics, situation reaction tests and stage confidence",
    scholarFee: "₹4,500–₹7,000",
    residentialFee: "Not offered — day module",
  },
];

export type FeeTermSeed = {
  group: "Instalments" | "Kit & hostel" | "Refund & transfer";
  title: string;
  detail: string;
};

export const feeTerms: FeeTermSeed[] = [
  {
    group: "Instalments",
    title: "One-time upfront payment",
    detail:
      "A flat 10% discount on the tuition fee when the full course fee is paid at admission.",
  },
  {
    group: "Instalments",
    title: "Two-installment plan",
    detail:
      "60% at admission and 40% within 45 days of batch commencement, by post-dated cheque or auto-debit mandate. Available on courses of four months or longer.",
  },
  {
    group: "Instalments",
    title: "Three-installment plan",
    detail:
      "For one-year and two-year batches: 40% at admission, 35% at month three and 25% at month six.",
  },
  {
    group: "Kit & hostel",
    title: "Registration and academy kit",
    detail:
      "₹2,500–₹4,000 one time. Covers admission processing, ID card, two sets of academy PT kit, backpack and printed study modules.",
  },
  {
    group: "Kit & hostel",
    title: "Hostel security deposit",
    detail:
      "₹3,000–₹5,000, refundable on course completion after deducting any property damage.",
  },
  {
    group: "Kit & hostel",
    title: "Mess and nutrition standard",
    detail:
      "Residential cadets receive four meals a day — pre-PT sprouts or milk, breakfast, lunch, evening tea and dinner — with high-protein options for physical trainees.",
  },
  {
    group: "Refund & transfer",
    title: "Trial and cooling-off period",
    detail:
      "Three free demo classes before fee lock-in. A withdrawal within seven days of admission is refunded 80% of the tuition fee; the registration and kit fee is non-refundable.",
  },
  {
    group: "Refund & transfer",
    title: "Medical rejection clause",
    detail:
      "If a candidate is found medically unfit at the academy's initial screening within 10 days, 90% of tuition and unused hostel fees are refunded.",
  },
  {
    group: "Refund & transfer",
    title: "Batch transfer flexibility",
    detail:
      "A cadet may upgrade from a short-term target batch to a one-year batch within 30 days by paying only the difference in fee.",
  },
];

export type ScholarshipSeed = {
  category: string;
  document: string;
  concession: string;
};

export const scholarships: ScholarshipSeed[] = [
  {
    category: "Written examination cleared",
    document: "Valid UPSC / SSC / armed forces call letter for SSB or PET",
    concession: "30%–50% off the SSB capsule or physical PET batch",
  },
  {
    category: "Wards of serving / ex-servicemen and martyrs",
    document: "Discharge book, serving certificate, or widow / dependency card",
    concession:
      "15%–25% off; 100% tuition waiver for wards of battle casualties",
  },
  {
    category: "NCC 'B' / 'C' certificate and national sports",
    document: "NCC directorate certificate or SGFI / national medal certificate",
    concession: "15%–20% off the tuition fee",
  },
  {
    category: "Academy scholarship-cum-admission test",
    document: "Score of 85% or above in the academy entrance screening test",
    concession: "25%–50% merit scholarship on 6-month and 1-year courses",
  },
];
