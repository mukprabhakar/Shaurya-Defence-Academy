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

export const dailySchedule = [
  {
    slot: "05:45",
    block: "Morning ground",
    detail:
      "Warm-up, endurance run at prescribed distance, cool-down and stretch. Distance and pace are set per entry — 1.6 km, 2.4 km, 4.8 km or 5 km.",
  },
  {
    slot: "07:30",
    block: "Strength & measurement",
    detail:
      "Pull-up ladder, push-ups, sit-ups, squats, chest expansion and posture work, followed by measurement review where scheduled.",
  },
  {
    slot: "10:00",
    block: "Academic block",
    detail:
      "Written-examination classes: mathematics, reasoning, language and general studies, mapped to the candidate's target paper pattern.",
  },
  {
    slot: "16:00",
    block: "Skill & interview",
    detail:
      "SSB module work for officer-entry cadets — OIR practice, PPDT, psychological tests and GTO task briefings — or viva-voce grooming for the foundation batch.",
  },
  {
    slot: "18:00",
    block: "Evening ground",
    detail:
      "Agility, jumps, obstacle technique and a recovery run. Timed test simulations are scheduled at the end of each training block.",
  },
];

export const screeningChecks = [
  {
    title: "Height measurement",
    detail:
      "Recorded against the minimum height for the target service, branch and category, including the hill-region relaxations stated in the guide.",
  },
  {
    title: "Chest expansion",
    detail:
      "Chest measured with the minimum expansion required by the entry — 5 cm for Agniveer Vayu, Navy and Coast Guard; 77 cm plus 5 cm for Army Agniveer.",
  },
  {
    title: "Flat feet screening",
    detail:
      "Preliminary observation of the arch, so a candidate can seek a professional opinion well before the recruitment medical.",
  },
  {
    title: "Knock knees screening",
    detail:
      "Alignment check performed standing and walking, flagged for professional assessment where alignment appears off.",
  },
  {
    title: "Carrying angle",
    detail: "Observation of the arm's carrying angle, referenced against service medical standards.",
  },
  {
    title: "Eyesight assessment",
    detail: "Vision checked against the 6/6 reference used in the guide.",
  },
  {
    title: "Colour vision screening",
    detail:
      "Colour blindness screening, which affects branch eligibility in several services.",
  },
];
