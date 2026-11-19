export type FitnessProtocol = {
  force: string;
  test: string;
  detail: string[];
};

/**
 * Physical efficiency standards exactly as stated in the reference guide.
 * Where a service does not publish a distance/time in the guide, it is omitted
 * rather than estimated.
 */
export const fitnessProtocols: FitnessProtocol[] = [
  {
    force: "Indian Army Agniveer",
    test: "Physical Fitness Test",
    detail: [
      "1.6 km run",
      "Pull-ups",
      "9-ft ditch",
      "Zig-zag balance",
    ],
  },
  {
    force: "Agniveer Vayu",
    test: "Physical Fitness Test",
    detail: ["1.6 km run", "Push-ups", "Sit-ups", "Squats"],
  },
  {
    force: "Indian Navy Agniveer",
    test: "Physical Fitness Test",
    detail: ["1.6 km run", "Squats", "Push-ups"],
  },
  {
    force: "Indian Coast Guard",
    test: "Stage-II PFT",
    detail: ["1.6 km run in 7 minutes", "20 squats", "10 push-ups"],
  },
  {
    force: "SSC GD Constable",
    test: "PET",
    detail: [
      "5 km run in 24 minutes (males)",
      "1.6 km run in 8.5 minutes (females)",
      "Physical Standard Test",
    ],
  },
  {
    force: "UP Police Sub-Inspector",
    test: "PET",
    detail: [
      "4.8 km run in 28 minutes (males)",
      "2.4 km run in 16 minutes (females)",
      "Document verification & PST",
    ],
  },
  {
    force: "UP Police Constable",
    test: "PET",
    detail: [
      "4.8 km run in 25 minutes (males)",
      "2.4 km run in 14 minutes (females)",
      "Document verification & PST",
    ],
  },
];

export type TrainingModule = {
  slug: string;
  title: string;
  eyebrow: string;
  body: string;
  emphasis: number;
  detail: string[];
};

export const trainingModules: TrainingModule[] = [
  {
    slug: "endurance",
    title: "Running & Endurance",
    eyebrow: "Aerobic base",
    body: "Progressive timed running built around the exact distances used by each service — 1.6 km for Agniveer and Coast Guard entries, 5 km for SSC GD, and 4.8 km for state police.",
    emphasis: 92,
    detail: [
      "Base-building easy runs with a weekly timed effort",
      "Distance-specific pace work for 1.6 km, 2.4 km, 4.8 km and 5 km tests",
      "Recovery discipline between morning and evening ground sessions",
    ],
  },
  {
    slug: "strength",
    title: "Strength Training",
    eyebrow: "Load tolerance",
    body: "Bodyweight strength work supporting push-ups, sit-ups and squats — the three stations used by Agniveer Vayu and the Navy — plus the chest-expansion exercises measured at the PST.",
    emphasis: 80,
    detail: [
      "Push-up and sit-up ladders against test repetitions",
      "Squat volume for Navy and Coast Guard fitness tests",
      "Chest expansion exercises for measurement readiness",
    ],
  },
  {
    slug: "pull-ups",
    title: "Pull-Up Training",
    eyebrow: "Grip & lat strength",
    body: "A dedicated pull-up ladder, because the Army Agniveer fitness test scores pull-ups directly after the 1.6 km run.",
    emphasis: 74,
    detail: [
      "Assisted and negative repetitions for beginners",
      "Grip and scapular strength accessory work",
      "Dead-hang endurance to protect form late in the test",
    ],
  },
  {
    slug: "jumps",
    title: "Long Jump & High Jump",
    eyebrow: "Explosive power",
    body: "Approach, take-off and landing mechanics for the long and high jump, alongside the 9-ft ditch and zig-zag balance stations used in Army recruitment.",
    emphasis: 68,
    detail: [
      "Standing and running jump technique",
      "Landing safety and ankle conditioning",
      "Ditch clearance and zig-zag balance drills",
    ],
  },
  {
    slug: "agility",
    title: "Agility & Balance",
    eyebrow: "Coordination",
    body: "Change-of-direction work and balance drills that translate into obstacle clearance and the zig-zag balance station.",
    emphasis: 62,
    detail: [
      "Ladder and cone change-of-direction drills",
      "Single-leg balance and proprioception work",
      "Obstacle approach rehearsal at controlled intensity",
    ],
  },
  {
    slug: "measurement",
    title: "Physical Measurement Preparation",
    eyebrow: "PST readiness",
    body: "Structured preparation for height, chest and weight measurement, including the posture work that affects how a measurement is recorded.",
    emphasis: 58,
    detail: [
      "Chest expansion routine for measurement day",
      "Posture, spinal alignment and breathing work",
      "Documented measurement checks through the screening cycle",
    ],
  },
];

/** Residential cadet routine, transcribed from the cadet handbook. */
export const dailySchedule = [
  {
    slot: "04:30",
    block: "Wake-up call & freshen-up",
    detail:
      "Bed-making with hospital corners, room tidying, a glass of lukewarm water and a kit check before the parade ground.",
  },
  {
    slot: "05:00 – 06:45",
    block: "Morning PT & ground drills",
    detail:
      "1.6 km or 5 km endurance running, warm-up, pull-ups, push-ups, sit-ups, obstacle course and stamina drills.",
  },
  {
    slot: "06:45 – 07:45",
    block: "Bath, turnout & breakfast",
    detail:
      "Shower, change into the academy classroom uniform, and the morning mess breakfast.",
  },
  {
    slot: "08:00 – 08:15",
    block: "Assembly & current affairs",
    detail:
      "Parade fall-in, national anthem, uniform inspection and the daily headline and defence-news quiz.",
  },
  {
    slot: "08:15 – 13:15",
    block: "Classroom academic sessions",
    detail:
      "Four lectures on the core syllabus — mathematics, English, general studies and science, reasoning or Hindi — with a 15-minute mid-break.",
  },
  {
    slot: "13:15 – 14:30",
    block: "Lunch & afternoon rest",
    detail: "A balanced meal in the mess followed by quiet rest in the hostel or rest lounge.",
  },
  {
    slot: "14:30 – 16:00",
    block: "Doubt clearing, SSB & spoken English",
    detail:
      "OIR practice, PPDT / TAT / WAT workshops, group discussions, lecturettes and Hindi-to-English fluency drills.",
  },
  {
    slot: "16:15 – 17:45",
    block: "Evening sports & GTO tasks",
    detail:
      "Team games — football, basketball, volleyball — long and high jump, rope climbing and chest expansion drills.",
  },
  {
    slot: "18:00 – 19:30",
    block: "Wash-up & supervised self-study",
    detail:
      "Daily homework, daily practice problems, and vocabulary and formula revision.",
  },
  {
    slot: "19:30 – 20:30",
    block: "Dinner & night roll call",
    detail: "Mess dinner followed by mandatory attendance roll call by the hostel warden.",
  },
  {
    slot: "20:30 – 22:00",
    block: "Night revision & kit preparation",
    detail:
      "Newspaper notes, weak-topic revision, shoe polishing and laying out the PT kit for the morning.",
  },
  {
    slot: "22:15",
    block: "Lights out",
    detail: "Complete silence in all dormitories, with a corridor and room check by duty staff.",
  },
];

/** Pre-admission screening parameters, transcribed from the admission form. */
export const screeningChecks = [
  {
    title: "Height measurement (barefoot)",
    detail:
      "Recorded against the minimum height for the target service, branch and category, including the hill-region relaxations stated in the guide.",
  },
  {
    title: "Chest measurement & expansion",
    detail:
      "Unexpanded and expanded chest recorded; the minimum expansion is 5 cm, and Army Agniveer requires 77 cm plus 5 cm expansion.",
  },
  {
    title: "Weight & BMI",
    detail:
      "Weight recorded with BMI, and a corrective diet and exercise plan where the reading is outside the target band.",
  },
  {
    title: "Distant & near vision",
    detail:
      "Vision recorded eye by eye against the 6/6 unaided reference and the permissible limits for the target branch.",
  },
  {
    title: "Colour vision (Ishihara)",
    detail:
      "Screened against the CP-II / CP-III standard; red-green deficiency restricts several branches and trades.",
  },
  {
    title: "Knock knees (genu valgum)",
    detail:
      "Inter-malleolar gap assessed with the knees together; a gap under 5 cm is the benchmark for a clear result.",
  },
  {
    title: "Bow legs & flat foot",
    detail: "Plantar arch and tibial alignment observed, with no bowing recorded for a clear result.",
  },
  {
    title: "Carrying angle (elbow)",
    detail:
      "A carrying angle of 10°–15° is normal; cubitus valgus beyond that range is flagged for review.",
  },
  {
    title: "Spine & scoliosis",
    detail: "Spinal alignment checked for straight posture, with no kyphosis or scoliosis recorded.",
  },
  {
    title: "Varicose veins & tremors",
    detail: "Leg veins examined for tortuosity and outstretched hands checked for tremor.",
  },
  {
    title: "ENT & dental points",
    detail: "Tympanic membrane checked and dental points recorded against the minimum of 14.",
  },
  {
    title: "Permanent body tattoos",
    detail:
      "Tattoos are permitted only on the inner forearm or the dorsum of the hand; anything else is flagged.",
  },
  {
    title: "Past surgery & chronic illness",
    detail:
      "History of asthma, epilepsy, hernia, hydrocele or fractures is recorded for the service medical board.",
  },
];
