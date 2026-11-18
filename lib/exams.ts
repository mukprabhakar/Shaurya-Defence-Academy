/**
 * Examination directory.
 *
 * Every entry below is transcribed from the academy's reference guide
 * ("Indian Defence, Paramilitary, Police & Military School Exams").
 * Nothing here is invented: where the guide does not state a criterion, the
 * field says so explicitly and carries the `verify` marker so the UI can flag
 * it for confirmation against the latest official notification.
 *
 * To add a new examination, append an object to `exams`. Pages, filters,
 * search, sitemap, mega menu and JSON-LD all read from this array.
 */

export type CategoryId = "officer" | "soldier" | "capf" | "police" | "school";

export type Force =
  | "Army"
  | "Navy"
  | "Air Force"
  | "Coast Guard"
  | "CAPF"
  | "State Police"
  | "Military Schools";

export type Level = "school" | "class10" | "class12" | "graduate";

export type AgeBand = "school" | "17-21" | "20-25" | "25+";

export type ExamCategory = {
  id: CategoryId;
  code: string;
  label: string;
  title: string;
  blurb: string;
  detail: string;
};

export type Exam = {
  slug: string;
  name: string;
  short: string;
  category: CategoryId;
  forces: Force[];
  body: string;
  posts: string;
  age: string;
  ageBands: AgeBand[];
  qualification: string;
  levels: Level[];
  written: { paper: string; detail: string }[];
  selection: string[];
  interview: string;
  physical: { label: string; value: string }[];
  medical: string;
  program: ProgramSlug;
  summary: string;
  notes?: string[];
  verify?: string;
};

export type ProgramSlug =
  | "foundation"
  | "officer-entry"
  | "soldier-police"
  | "screening";

export const categories: ExamCategory[] = [
  {
    id: "officer",
    code: "A",
    label: "Officer-Level",
    title: "Officer-Level Examinations",
    blurb:
      "Commissioned entries where academic aptitude is followed by a five-day Services Selection Board interview.",
    detail:
      "Officer entries emphasise academic aptitude followed by a 5-day Services Selection Board (SSB / AFSB) interview. Minimum height standards vary by service branch and gender — typically 157.5 cm for Army males, 162.5 cm for Air Force Flying Branch, and 152 cm for females, with relaxations for candidates from hill regions.",
  },
  {
    id: "soldier",
    code: "B",
    label: "Soldier, Sailor & Airman",
    title: "Soldier, Sailor & Airman Entries",
    blurb:
      "Agniveer and Coast Guard entries combining a computer-based written test with a physical fitness test and medical examination.",
    detail:
      "These entries recruit soldiers, sailors and airmen for a 4-year tenure under the Agnipath scheme (with permanent retention for up to 25% of the batch), alongside regular cadre recruitment in the Indian Coast Guard.",
  },
  {
    id: "capf",
    code: "C",
    label: "Paramilitary / CAPF",
    title: "Paramilitary Forces (CAPF)",
    blurb:
      "Central Armed Police Forces under the Ministry of Home Affairs, recruiting at Gazetted Officer, Sub-Inspector and Constable level.",
    detail:
      "CAPF comprises BSF, CISF, CRPF, ITBP, SSB and Assam Rifles. Recruitment takes place across three primary entry levels: Gazetted Officers (Assistant Commandant), Subordinate Officers (Sub-Inspector) and Constables.",
  },
  {
    id: "police",
    code: "D",
    label: "State Police",
    title: "State Police Forces",
    blurb:
      "State recruitment boards conduct their own written examinations, physical efficiency tests and medicals for SI and Constable posts.",
    detail:
      "Each Indian state conducts its own police recruitment through a state recruitment board (such as UPPRPB in Uttar Pradesh). Physical measurements and core subjects are similar nationwide, but exact age limits and running distances vary slightly by state notification. Uttar Pradesh Police is used here as a representative benchmark.",
  },
  {
    id: "school",
    code: "E",
    label: "Defence Boarding Schools",
    title: "Defence Boarding Schools",
    blurb:
      "School-level feeder entries for the NDA — residential military institutions that begin preparation from middle school.",
    detail:
      "Residential military institutions prepare cadets from middle school specifically for the UPSC NDA entrance examination. There are no minimum height restrictions at the time of school admission, though candidates must pass a thorough medical fitness check.",
  },
];

export const categoryById = (id: CategoryId) =>
  categories.find((category) => category.id === id)!;

export const exams: Exam[] = [
  {
    slug: "upsc-nda",
    name: "UPSC NDA",
    short: "National Defence Academy & Naval Academy Examination",
    category: "officer",
    forces: ["Army", "Navy", "Air Force"],
    body: "Union Public Service Commission (UPSC)",
    posts: "Army, Navy and Air Force cadet entries to the National Defence Academy",
    age: "16.5 – 19.5 years",
    ageBands: ["school", "17-21"],
    qualification: "12th Pass (PCM mandatory for Navy & Air Force)",
    levels: ["class12"],
    written: [
      { paper: "Paper I — Mathematics", detail: "300 marks" },
      {
        paper: "Paper II — General Ability Test (GAT)",
        detail: "English, General Knowledge and General Science — 600 marks",
      },
    ],
    selection: [
      "Written Examination (900 marks)",
      "5-Day SSB Interview (900 marks)",
      "Medical Examination",
    ],
    interview:
      "A five-day Services Selection Board assessment covering Officer Intelligence Rating, screening, psychological tests and Group Testing Officer tasks, conducted at a selection centre allotted by the Services.",
    physical: [
      {
        label: "Height",
        value:
          "157.5 cm for Army males; 162.5 cm for Air Force Flying Branch; 152 cm for females — with relaxations for candidates from hill regions",
      },
    ],
    medical: "Medical Examination at a designated military hospital as per service standards.",
    program: "officer-entry",
    summary:
      "The school-leaver route to a permanent commission, combining a 900-mark written examination with a 900-mark five-day SSB.",
  },
  {
    slug: "upsc-cds",
    name: "UPSC CDS",
    short: "Combined Defence Services Examination",
    category: "officer",
    forces: ["Army", "Navy", "Air Force"],
    body: "Union Public Service Commission (UPSC)",
    posts: "IMA, INA, AFA and OTA entries",
    age: "19 – 25 years",
    ageBands: ["20-25"],
    qualification:
      "Bachelor's Degree (B.E./B.Tech or B.Sc PCM for INA and AFA)",
    levels: ["graduate"],
    written: [
      { paper: "English", detail: "100 marks" },
      { paper: "General Knowledge", detail: "100 marks" },
      {
        paper: "Elementary Mathematics",
        detail: "100 marks — OTA candidates skip Mathematics",
      },
    ],
    selection: [
      "Written Examination",
      "5-Day SSB Interview",
      "Medical Examination",
    ],
    interview:
      "A five-day SSB interview at an allotted selection centre, following the same assessment structure used for other officer entries.",
    physical: [
      {
        label: "Height",
        value:
          "Branch and gender specific — 157.5 cm for Army males, 162.5 cm for Air Force Flying Branch, 152 cm for females, with hill-region relaxations",
      },
    ],
    medical: "Medical Examination as per the applicable service standards.",
    program: "officer-entry",
    summary:
      "The graduate route to a commission in the Army, Navy, Air Force or Officers Training Academy.",
  },
  {
    slug: "afcat",
    name: "AFCAT",
    short: "Air Force Common Admission Test",
    category: "officer",
    forces: ["Air Force"],
    body: "Indian Air Force",
    posts: "Flying Branch and Ground Duty branches",
    age: "20 – 26 years",
    ageBands: ["20-25", "25+"],
    qualification:
      "Graduation with 60% marks (10+2 with PCM required for Flying and Technical branches)",
    levels: ["graduate"],
    written: [
      {
        paper: "Online CBT",
        detail:
          "Verbal Ability, Numerical Ability, Reasoning & Military Aptitude, General Awareness — 300 marks",
      },
    ],
    selection: [
      "Online CBT (300 marks)",
      "5-Day AFSB Testing",
      "Medical Examination",
    ],
    interview:
      "Five-day Air Force Selection Board (AFSB) testing, the Air Force equivalent of the SSB.",
    physical: [
      {
        label: "Height",
        value: "162.5 cm for the Flying Branch; branch-specific standards apply for ground duty",
      },
    ],
    medical: "Medical Examination at an Air Force medical establishment.",
    program: "officer-entry",
    summary:
      "The Air Force's own officer selection test, followed by five days of AFSB testing at a selection board.",
  },
  {
    slug: "territorial-army",
    name: "Territorial Army",
    short: "Territorial Army Officer Entry",
    category: "officer",
    forces: ["Army"],
    body: "Indian Army",
    posts: "Part-time officer commission in the Territorial Army",
    age: "18 – 42 years",
    ageBands: ["17-21", "20-25", "25+"],
    qualification: "Graduation, plus gainfully employed",
    levels: ["graduate"],
    written: [
      {
        paper: "Online Written CBT",
        detail: "Reasoning, Elementary Mathematics, General Knowledge, English",
      },
    ],
    selection: [
      "Online Written CBT",
      "Preliminary Interview Board (PIB)",
      "5-Day SSB Interview & Medical",
    ],
    interview:
      "A Preliminary Interview Board followed by the five-day SSB interview and medical examination.",
    physical: [
      {
        label: "Height",
        value: "157.5 cm for male candidates; 152 cm for female candidates, with hill-region relaxations",
      },
    ],
    medical: "Medical examination as part of the SSB stage.",
    program: "officer-entry",
    summary:
      "A part-time officer commission for gainfully employed graduates, open across the widest age band of any officer entry.",
  },
  {
    slug: "tes",
    name: "TES",
    short: "10+2 Technical Entry Scheme",
    category: "officer",
    forces: ["Army"],
    body: "Indian Army",
    posts: "Technical entry for 10+2 candidates",
    age: "As per the latest official notification — verify",
    ageBands: ["17-21"],
    qualification: "10+2 with PCM, shortlisting based on JEE Main and PCM marks",
    levels: ["class12"],
    written: [
      {
        paper: "No written examination",
        detail:
          "Candidates are shortlisted on the basis of JEE Main and PCM marks, then called directly for the SSB",
      },
    ],
    selection: ["Shortlisting on JEE Main and PCM marks", "5-Day SSB Interview"],
    interview: "Five-day SSB interview, with no written examination stage.",
    physical: [
      {
        label: "Height",
        value: "157.5 cm for male candidates, with hill-region relaxations as notified",
      },
    ],
    medical: "Medical examination following the SSB.",
    program: "officer-entry",
    summary:
      "A direct officer entry for 10+2 science students, shortlisted on JEE Main and PCM marks with no written examination.",
    verify: "Age limits and cut-offs are set by the latest Army notification.",
  },
  {
    slug: "tgc-ssc-tech",
    name: "TGC / SSC Tech",
    short: "Technical Graduate Course & Short Service Commission (Technical)",
    category: "officer",
    forces: ["Army"],
    body: "Indian Army",
    posts: "Technical entries for engineering graduates",
    age: "As per the latest official notification — verify",
    ageBands: ["20-25", "25+"],
    qualification: "Engineering graduates",
    levels: ["graduate"],
    written: [
      {
        paper: "No written examination",
        detail: "Engineering graduates are shortlisted directly for the five-day SSB interview",
      },
    ],
    selection: ["Shortlisting of engineering graduates", "5-Day SSB Interview"],
    interview: "Five-day SSB interview, with no written examination stage.",
    physical: [
      {
        label: "Height",
        value: "157.5 cm for male candidates, with hill-region relaxations as notified",
      },
    ],
    medical: "Medical examination following the SSB.",
    program: "officer-entry",
    summary:
      "Direct technical officer entries for engineering graduates, shortlisted straight to the SSB.",
    verify: "Age limits, streams and cut-offs are set by the latest Army notification.",
  },
  {
    slug: "ncc-special-entry",
    name: "NCC Special Entry",
    short: "NCC Special Entry Scheme",
    category: "officer",
    forces: ["Army"],
    body: "Indian Army",
    posts: "Officer entry for NCC 'C' Certificate holders",
    age: "As per the latest official notification — verify",
    ageBands: ["20-25"],
    qualification: "Graduates holding an NCC 'C' Certificate",
    levels: ["graduate"],
    written: [
      {
        paper: "No written examination",
        detail: "'C' Certificate holders are shortlisted directly for the five-day SSB interview",
      },
    ],
    selection: ["Shortlisting of NCC 'C' Certificate holders", "5-Day SSB Interview"],
    interview: "Five-day SSB interview, with no written examination stage.",
    physical: [
      {
        label: "Height",
        value: "157.5 cm for male candidates, with hill-region relaxations as notified",
      },
    ],
    medical: "Medical examination following the SSB.",
    program: "officer-entry",
    summary:
      "A direct officer entry that recognises NCC 'C' Certificate holders with a place at the SSB.",
    verify: "Eligibility conditions are set by the latest Army notification.",
  },
  {
    slug: "army-agniveer",
    name: "Indian Army Agniveer",
    short: "Agniveer General Duty, Technical, Clerk/SKT and Tradesman",
    category: "soldier",
    forces: ["Army"],
    body: "Indian Army",
    posts: "General Duty (GD), Technical, Clerk/SKT, Tradesman",
    age: "17.5 – 21 years",
    ageBands: ["17-21"],
    qualification: "Class 8th, 10th or 12th Pass (trade-specific)",
    levels: ["class10", "class12"],
    written: [
      {
        paper: "Online Common Entrance Exam (CEE)",
        detail: "General Knowledge, General Science, Mathematics, Reasoning/English",
      },
    ],
    selection: [
      "Online Common Entrance Exam (CEE)",
      "Physical Fitness Test — 1.6 km run, pull-ups, 9-ft ditch, zig-zag balance",
      "Physical Measurement & Medical",
    ],
    interview:
      "No interview stage is specified in the reference guide; selection proceeds from the CEE to the Physical Fitness Test and then to measurement and medical examination.",
    physical: [
      {
        label: "Height",
        value: "162–170 cm (varies by region); 162 cm for Clerks",
      },
      { label: "Chest", value: "77 cm with 5 cm expansion" },
    ],
    medical: "Physical Measurement & Medical examination after the fitness test.",
    program: "soldier-police",
    summary:
      "The Army's Agnipath entry, screened through a common entrance exam and a four-station physical fitness test.",
  },
  {
    slug: "agniveer-vayu",
    name: "Agniveer Vayu",
    short: "Agniveer Vayu (Air Force)",
    category: "soldier",
    forces: ["Air Force"],
    body: "Indian Air Force",
    posts: "Science and Other than Science Subjects",
    age: "17.5 – 21 years",
    ageBands: ["17-21"],
    qualification:
      "10+2 with Physics, Mathematics and English (50%) or a 3-year Diploma",
    levels: ["class12"],
    written: [
      {
        paper: "Online CBT",
        detail: "English, Physics, Mathematics, Reasoning & General Awareness",
      },
    ],
    selection: [
      "Online CBT",
      "Physical Fitness Test — 1.6 km run, push-ups, sit-ups, squats",
      "Adaptability Tests & Medical",
    ],
    interview:
      "Adaptability Tests form the interview-equivalent stage, followed by the medical examination.",
    physical: [
      { label: "Height", value: "152.5 cm" },
      { label: "Chest", value: "Minimum 5 cm expansion" },
    ],
    medical: "Medical examination after the adaptability tests.",
    program: "soldier-police",
    summary:
      "The Air Force's Agnipath entry for science and non-science streams, with a CBT, fitness test and adaptability testing.",
  },
  {
    slug: "navy-agniveer-ssr-mr",
    name: "Indian Navy Agniveer (SSR / MR)",
    short: "Senior Secondary Recruit & Matric Recruit",
    category: "soldier",
    forces: ["Navy"],
    body: "Indian Navy",
    posts: "Senior Secondary Recruit (SSR) and Matric Recruit (MR)",
    age: "17.5 – 21 years",
    ageBands: ["17-21"],
    qualification: "Class 10th (MR) or 10+2 with Mathematics & Physics (SSR)",
    levels: ["class10", "class12"],
    written: [
      {
        paper: "Computer-Based Screening Exam",
        detail: "English, Science, Mathematics, General Awareness",
      },
      { paper: "Written Exam", detail: "Conducted alongside the Physical Fitness Test" },
    ],
    selection: [
      "Computer-Based Screening Exam",
      "Written Exam + Physical Fitness Test — 1.6 km run, squats, push-ups",
      "Recruitment Medical Exam",
    ],
    interview:
      "No interview stage is specified in the reference guide; selection moves from screening and written test to the fitness test and recruitment medical.",
    physical: [
      { label: "Height", value: "157 cm (Male), 152 cm (Female)" },
      { label: "Chest", value: "Minimum 5 cm expansion" },
    ],
    medical: "Recruitment Medical Exam.",
    program: "soldier-police",
    summary:
      "The Navy's sailor entries for 10+2 science candidates (SSR) and matriculates (MR).",
  },
  {
    slug: "indian-coast-guard",
    name: "Indian Coast Guard",
    short: "Navik (GD), Navik (DB) & Yantrik",
    category: "soldier",
    forces: ["Coast Guard"],
    body: "Indian Coast Guard",
    posts: "Navik (GD), Navik (DB), Yantrik",
    age: "18 – 22 years",
    ageBands: ["17-21", "20-25"],
    qualification:
      "Class 10th (DB), 10+2 with Mathematics & Physics (GD), or an Engineering Diploma (Yantrik)",
    levels: ["class10", "class12"],
    written: [
      {
        paper: "Stage-I CBT",
        detail: "Mathematics, Science, English, Reasoning, General Knowledge",
      },
    ],
    selection: [
      "Stage-I CBT",
      "Stage-II Physical Fitness Test — 1.6 km run in 7 minutes, 20 squats, 10 push-ups, and Document Verification",
      "Stage-III Medical Exam",
    ],
    interview:
      "Document verification follows the fitness test; no separate interview stage is specified in the reference guide.",
    physical: [
      { label: "Height", value: "157 cm" },
      { label: "Chest", value: "Minimum 5 cm expansion" },
      {
        label: "Fitness test",
        value: "1.6 km run in 7 minutes, 20 squats, 10 push-ups",
      },
    ],
    medical: "Stage-III Medical Exam.",
    program: "soldier-police",
    summary:
      "Coast Guard recruitment for Navik General Duty, Navik Domestic Branch and Yantrik trades, across three stages.",
  },
  {
    slug: "upsc-capf-ac",
    name: "UPSC CAPF (AC)",
    short: "Assistant Commandant",
    category: "capf",
    forces: ["CAPF"],
    body: "Union Public Service Commission (UPSC)",
    posts:
      "Assistant Commandant — Group A Officer in BSF, CRPF, CISF, ITBP and SSB",
    age: "20 – 25 years",
    ageBands: ["20-25"],
    qualification: "Bachelor's Degree",
    levels: ["graduate"],
    written: [
      {
        paper: "Paper I — General Ability & Intelligence",
        detail: "250 marks",
      },
      {
        paper: "Paper II — General Studies, Essay & Comprehension",
        detail: "200 marks",
      },
    ],
    selection: [
      "Written Examination",
      "PET / PST & Medical",
      "Personality Test / Interview (150 marks)",
    ],
    interview:
      "A Personality Test / Interview worth 150 marks, conducted after the physical efficiency and medical stages.",
    physical: [
      { label: "Height", value: "Male 165 cm, Female 157 cm" },
      { label: "Chest (Male)", value: "81–86 cm" },
    ],
    medical: "Medical examination as part of the PET/PST stage.",
    program: "officer-entry",
    summary:
      "The Gazetted Officer route into the Central Armed Police Forces, closing with a 150-mark personality test.",
  },
  {
    slug: "ssc-cpo",
    name: "SSC CPO",
    short: "Sub-Inspector in CAPFs & Delhi Police",
    category: "capf",
    forces: ["CAPF"],
    body: "Staff Selection Commission (SSC)",
    posts: "Sub-Inspector in CAPFs and Delhi Police",
    age: "20 – 25 years",
    ageBands: ["20-25"],
    qualification:
      "Bachelor's Degree (18–30 years and B.Sc PCM / Engineering Diploma for CISF SI Fire)",
    levels: ["graduate"],
    written: [
      {
        paper: "Paper I",
        detail: "Reasoning, General Knowledge, Quantitative Aptitude, English — 200 marks",
      },
      {
        paper: "Paper II",
        detail: "English Language & Comprehension — 200 marks",
      },
    ],
    selection: [
      "Paper I",
      "PST / PET",
      "Paper II",
      "Medical (No Interview)",
    ],
    interview:
      "There is no interview stage. Selection closes with the medical examination after Paper II.",
    physical: [
      {
        label: "Height",
        value: "Male 170 cm (ST 162.5 cm), Female 157 cm (ST 154 cm)",
      },
      { label: "Chest (Male)", value: "80–85 cm" },
    ],
    medical: "Medical examination after Paper II.",
    program: "soldier-police",
    summary:
      "The Sub-Inspector entry into CAPFs and Delhi Police, with a two-paper written test and no interview.",
  },
  {
    slug: "ssc-gd-constable",
    name: "SSC GD Constable",
    short: "Constable (General Duty)",
    category: "capf",
    forces: ["CAPF"],
    body: "Staff Selection Commission (SSC)",
    posts:
      "Constable GD in BSF, CISF, CRPF, ITBP, SSB, SSF and Assam Rifles",
    age: "18 – 23 years (age relaxations for OBC/SC/ST)",
    ageBands: ["17-21", "20-25"],
    qualification: "Class 10th Pass",
    levels: ["class10"],
    written: [
      {
        paper: "CBT",
        detail:
          "General Intelligence & Reasoning, General Knowledge, Elementary Mathematics, English/Hindi — 160 marks",
      },
    ],
    selection: [
      "CBT",
      "PET / PST",
      "Medical",
    ],
    interview:
      "No interview stage. The computer-based test is followed by the physical efficiency and measurement tests, then the medical.",
    physical: [
      {
        label: "Height",
        value: "Male 170 cm (ST 162.5 cm), Female 157 cm (ST 150 cm)",
      },
      { label: "Chest (Male)", value: "80–85 cm" },
      {
        label: "PET",
        value: "5 km run in 24 minutes for males; 1.6 km in 8.5 minutes for females",
      },
    ],
    medical: "Medical examination after PET/PST.",
    program: "soldier-police",
    summary:
      "The Constable entry across seven central armed police forces, with a 160-mark CBT and a timed endurance run.",
  },
  {
    slug: "state-police-si",
    name: "State Police Sub-Inspector",
    short: "State Police SI (UP Police benchmark)",
    category: "police",
    forces: ["State Police"],
    body: "State recruitment boards — UPPRPB benchmark for Uttar Pradesh",
    posts: "Sub-Inspector",
    age: "21 – 28 years (subject to state category and special relaxations)",
    ageBands: ["20-25", "25+"],
    qualification: "Bachelor's Degree",
    levels: ["graduate"],
    written: [
      {
        paper: "Online Written Exam",
        detail:
          "General Hindi, Law / Constitution / General Knowledge, Numerical & Mental Ability, Mental Aptitude / IQ / Reasoning",
      },
    ],
    selection: [
      "Online Written Exam",
      "Document Verification & PST",
      "PET — 4.8 km run in 28 minutes for males; 2.4 km in 16 minutes for females",
      "Medical Exam",
    ],
    interview:
      "No interview stage. Selection runs from the written examination through document verification, physical tests and the medical.",
    physical: [
      {
        label: "Height (UP benchmark)",
        value: "Male 168 cm (ST 160 cm), Female 152 cm (ST 147 cm)",
      },
      { label: "Chest (Male)", value: "79–84 cm (ST 77–82 cm)" },
      {
        label: "PET (UP benchmark)",
        value: "4.8 km run in 28 minutes for males; 2.4 km in 16 minutes for females",
      },
    ],
    medical: "Medical examination after the physical efficiency test.",
    program: "soldier-police",
    summary:
      "State-level Sub-Inspector recruitment, benchmarked here on the Uttar Pradesh Police standards.",
    verify:
      "Age limits, physical measurements and running distances vary by state notification.",
  },
  {
    slug: "state-police-constable",
    name: "State Police Constable",
    short: "State Police Constable (UP Police benchmark)",
    category: "police",
    forces: ["State Police"],
    body: "State recruitment boards — UPPRPB benchmark for Uttar Pradesh",
    posts: "Constable",
    age: "18 – 22/25 years (varies by gender and state category relaxations)",
    ageBands: ["17-21", "20-25"],
    qualification: "Class 12th Pass",
    levels: ["class12"],
    written: [
      {
        paper: "Written Exam",
        detail:
          "General Knowledge, General Hindi, Numerical & Mental Ability, Mental Aptitude / IQ / Reasoning",
      },
    ],
    selection: [
      "Written Exam",
      "Document Verification & PST",
      "PET — 4.8 km run in 25 minutes for males; 2.4 km in 14 minutes for females",
      "Medical Exam",
    ],
    interview:
      "No interview stage. The written examination is followed by document verification, physical tests and the medical.",
    physical: [
      {
        label: "Height (UP benchmark)",
        value: "Male 168 cm (ST 160 cm), Female 152 cm (ST 147 cm)",
      },
      { label: "Chest (Male)", value: "79–84 cm (ST 77–82 cm)" },
      {
        label: "PET (UP benchmark)",
        value: "4.8 km run in 25 minutes for males; 2.4 km in 14 minutes for females",
      },
    ],
    medical: "Medical examination after the physical efficiency test.",
    program: "soldier-police",
    summary:
      "State-level Constable recruitment, with the shortest endurance window of the state police tests described in the guide.",
    verify:
      "Age limits, physical measurements and running distances vary by state notification.",
  },
  {
    slug: "sainik-school-aissee",
    name: "Sainik Schools (AISSEE)",
    short: "All India Sainik Schools Entrance Examination",
    category: "school",
    forces: ["Military Schools"],
    body: "National Testing Agency (NTA)",
    posts: "Class VI and Class IX entry — open to boys and girls",
    age: "Class VI: 10 – 12 years (passed Class V); Class IX: 13 – 15 years (passed Class VIII), as on 31 March",
    ageBands: ["school"],
    qualification: "Passed Class V for Class VI entry; passed Class VIII for Class IX entry",
    levels: ["school"],
    written: [
      {
        paper: "Class VI",
        detail: "Mathematics, Intelligence, Language, General Knowledge",
      },
      {
        paper: "Class IX",
        detail:
          "Mathematics, Intelligence, English, General Science, Social Science",
      },
    ],
    selection: [
      "OMR-Based Written Exam",
      "E-Counselling & Seat Allotment",
      "Medical Examination (No Interview)",
    ],
    interview:
      "There is no interview. Admission proceeds from the OMR-based written examination to e-counselling and seat allotment, then the medical examination.",
    physical: [
      {
        label: "Height",
        value:
          "No minimum height restriction at the time of school admission; a thorough medical fitness check applies",
      },
    ],
    medical: "Medical examination after seat allotment.",
    program: "foundation",
    summary:
      "The national entrance test for Sainik Schools, with an OMR written exam, e-counselling and a medical.",
  },
  {
    slug: "rms-cet",
    name: "Rashtriya Military Schools (RMS CET)",
    short: "RMS Common Entrance Test",
    category: "school",
    forces: ["Military Schools"],
    body: "Directorate General of Military Training / NTA",
    posts: "Class VI and Class IX entry — open to boys and girls",
    age: "Class VI: 10 – 12 years; Class IX: 13 – 15 years",
    ageBands: ["school"],
    qualification: "Class VI and Class IX entry, with age computed as on 31 March",
    levels: ["school"],
    written: [
      {
        paper: "Class VI",
        detail: "Intelligence, General Knowledge, Mathematics, English",
      },
      {
        paper: "Class IX",
        detail: "English, Hindi, Social Science, Mathematics, Science",
      },
    ],
    selection: ["Written CET", "Personal Interview", "Medical Examination"],
    interview:
      "A personal interview follows the written Common Entrance Test, before the medical examination.",
    physical: [
      {
        label: "Height",
        value:
          "No minimum height restriction at the time of school admission; a thorough medical fitness check applies",
      },
    ],
    medical: "Medical examination after the interview.",
    program: "foundation",
    summary:
      "Rashtriya Military School entry, with a written CET, a personal interview and a medical.",
  },
  {
    slug: "rimc-dehradun",
    name: "RIMC Dehradun",
    short: "Rashtriya Indian Military College",
    category: "school",
    forces: ["Military Schools"],
    body: "Ministry of Defence / NTA",
    posts: "Class VIII entry — open to boys and girls",
    age: "11.5 – 13 years (studying in Class VII or passed), as on 31 March",
    ageBands: ["school"],
    qualification: "Studying in Class VII or passed Class VII",
    levels: ["school"],
    written: [
      {
        paper: "English",
        detail: "Subjective and objective pattern",
      },
      { paper: "Mathematics", detail: "Subjective and objective pattern" },
      { paper: "General Knowledge", detail: "Subjective and objective pattern" },
    ],
    selection: ["Written Examination", "Viva-Voce (Personal Interview)", "Medical Examination"],
    interview:
      "A viva-voce personal interview follows the written examination, before the medical.",
    physical: [
      {
        label: "Height",
        value:
          "No minimum height restriction at the time of admission; a thorough medical fitness check applies",
      },
    ],
    medical: "Medical examination after the viva-voce.",
    program: "foundation",
    summary:
      "The Dehradun military college entry at Class VIII, assessed through a subjective and objective written test and a viva-voce.",
  },
];

export const examBySlug = (slug: string) => exams.find((exam) => exam.slug === slug);

export const examsByCategory = (category: CategoryId) =>
  exams.filter((exam) => exam.category === category);

export const forceOptions: Force[] = [
  "Army",
  "Navy",
  "Air Force",
  "Coast Guard",
  "CAPF",
  "State Police",
  "Military Schools",
];

export const levelOptions: { id: Level; label: string }[] = [
  { id: "school", label: "Class V – VIII" },
  { id: "class10", label: "Class 10" },
  { id: "class12", label: "Class 12" },
  { id: "graduate", label: "Graduate" },
];

export const ageOptions: { id: AgeBand; label: string }[] = [
  { id: "school", label: "Under 16" },
  { id: "17-21", label: "17 – 21" },
  { id: "20-25", label: "20 – 25" },
  { id: "25+", label: "25 and above" },
];

export const programLabels: Record<ProgramSlug, string> = {
  foundation: "Foundation Batch",
  "officer-entry": "Officer Entry Batch",
  "soldier-police": "Soldier, Sailor, Airman & Police Batch",
  screening: "Pre-Admission Physical & Medical Screening",
};

export const relatedExams = (exam: Exam, limit = 3) =>
  exams
    .filter((candidate) => candidate.category === exam.category && candidate.slug !== exam.slug)
    .slice(0, limit);
