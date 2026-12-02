import { site } from "@/lib/site";
import { categories, exams } from "@/lib/exams";
import { programs } from "@/lib/programs";
import {
  dailySchedule,
  fitnessProtocols,
  screeningChecks,
  trainingModules,
} from "@/lib/training";
import { faqs } from "@/lib/faq";
import { programmeFacts, testimonials, upcomingBatches } from "@/lib/records";
import { feePlans, feeTerms, scholarships } from "@/lib/fees";
import { handbookRules, kitItems, messMenu } from "@/lib/handbook";
import { legalDocuments } from "@/lib/legal";
import { pageCopySeeds } from "./page-copy";
import type { SiteContent } from "./types";

/**
 * Seed content. This is what the site renders until the academy publishes its
 * own records through the admin panel.
 *
 * Deliberate omissions: no invented names, photographs, result claims,
 * faculty counts or facility dimensions. Desks carry role titles only; team
 * profiles list appointments and responsibilities; results start empty. All of
 * it is editable in Admin → Content.
 */

const leadership: SiteContent["leadership"] = [
  {
    id: "desk-chairman",
    role: "Chairman",
    name: "Mukesh",
    appointment: "Governance and institutional direction",
    message: `A defence academy is judged by the accuracy of what it tells a family, not by the size of its advertising. Our responsibility at the level of governance is to keep that standard: eligibility verified before a batch is sold, physical standards quoted from the current notification, and a clear line between what the academy teaches and what the selection authority decides.

We do not publish a selection claim we cannot produce a record for, and we do not describe a facility we cannot show. Where a criterion changes between recruitment cycles, the academy says so and asks the candidate to verify it at the source.

Candidates who train here are preparing to accept responsibility for other people. The institution they learn that in should hold itself to the same standard.`,
    photo: "",
    order: 1,
    active: true,
  },
  {
    id: "desk-managing-director",
    role: "Managing Director",
    name: "",
    appointment: "Academy operations, admissions and standards",
    message: `Most candidates arrive with one question: which examination can I actually clear? The academy was built around answering it honestly. Age, qualification, stream and physical measurement come first. Only then does the conversation move to a batch, a timetable and a fee.

Our method is deliberately unglamorous. A candidate is assessed against the paper they intend to sit, taught to that pattern, and tested under the same time pressure the authority will apply. On the ground, the distances and stations are trained as they are measured — 1.6 km, 2.4 km, 4.8 km or 5 km; pull-ups, jumps, ditch clearance and balance.

Admissions are handled by the academy office, not by agents. Every enquiry is recorded, every batch has a stated intake, and no one is promised a result the candidate must still earn.`,
    photo: "",
    order: 2,
    active: true,
  },
  {
    id: "desk-director-academics",
    role: "Director — Academics",
    name: "",
    appointment: "Curriculum, faculty and examination alignment",
    message: `The written examination is where most preparation fails quietly. A candidate studies hard for months without ever checking which sections carry the marks — 900 for NDA, 300 for AFCAT, 160 for SSC GD Constable.

Academic work here begins with the paper pattern and the mark weight of each section, then builds backwards to a weekly plan. Mathematics is taught for accuracy under time, English for comprehension and expression, general studies for recall that survives a computer-based test.

We keep the official syllabus and the academy's preparation material clearly separated. When a topic is our addition rather than a notified requirement, the student is told so.`,
    photo: "",
    order: 3,
    active: true,
  },
  {
    id: "desk-director-training",
    role: "Director — Training & Physical Standards",
    name: "",
    appointment: "Ground conditioning, screening and SSB preparation",
    message: `Physical standards are published numbers, and they are not negotiable at the recruitment medical. Height, chest expansion, eyesight and colour vision can end a candidature long before a written result is announced.

Training therefore starts with measurement. A candidate is screened at admission, told plainly where they stand against the target entry, and given a conditioning plan that matches the test they will face. Endurance work is progressive; strength work is scheduled around it; jumps and obstacle technique are rehearsed as separate stations.

For officer entries, the ground is only half the assessment. The five-day SSB tests how a candidate thinks, speaks and works in a group. That is trained — through OIR practice, PPDT, psychological tests, GTO tasks and mock interviews — not left to chance.`,
    photo: "",
    order: 4,
    active: true,
  },
];

const team: SiteContent["team"] = [
  {
    id: "team-registrar",
    name: "",
    role: "Registrar",
    department: "LEADERSHIP",
    focus: "Academic records, batch allocation and certification",
    bio: "Owns the candidate record from enquiry to batch completion: documents, eligibility checks, attendance and the assessment file shared by academic and ground staff.",
    email: "",
    photo: "",
    phone: "",
    order: 1,
    active: true,
  },
  {
    id: "team-head-academics",
    name: "",
    role: "Head of Academics",
    department: "ACADEMICS",
    focus: "Curriculum design against notified paper patterns",
    bio: "Builds the teaching calendar from the target examination's paper structure and mark weight, and reviews mock-test performance with each subject teacher.",
    email: "",
    photo: "",
    phone: "",
    order: 2,
    active: true,
  },
  {
    id: "team-mathematics",
    name: "",
    role: "Mathematics Faculty",
    department: "ACADEMICS",
    focus: "NDA higher mathematics, CDS and AFCAT numerical ability",
    bio: "Teaches 10+2 mathematics for NDA and elementary mathematics for CDS and AFCAT, with timed practice sets reviewed for method rather than score alone.",
    email: "",
    photo: "",
    phone: "",
    order: 3,
    active: true,
  },
  {
    id: "team-english",
    name: "",
    role: "English & General Studies Faculty",
    department: "ACADEMICS",
    focus: "Comprehension, expression and current affairs",
    bio: "Covers English comprehension and writing alongside general studies and current affairs for the written papers and the interview stages that follow them.",
    email: "",
    photo: "",
    phone: "",
    order: 4,
    active: true,
  },
  {
    id: "team-reasoning",
    name: "",
    role: "Reasoning & Aptitude Faculty",
    department: "ACADEMICS",
    focus: "Speed-based computer-test preparation",
    bio: "Prepares candidates for the speed-driven reasoning and quantitative sections used in Agniveer, Coast Guard, SSC and state police computer-based tests.",
    email: "",
    photo: "",
    phone: "",
    order: 5,
    active: true,
  },
  {
    id: "team-head-training",
    name: "",
    role: "Head of Physical Training",
    department: "TRAINING",
    focus: "Ground programme, test simulation and measurement",
    bio: "Sets the morning and evening ground schedule, runs timed test simulations, and records height, chest and weight against the target service standard.",
    email: "",
    photo: "",
    phone: "",
    order: 6,
    active: true,
  },
  {
    id: "team-endurance",
    name: "",
    role: "Ground Instructor — Endurance",
    department: "TRAINING",
    focus: "Distance-specific running and recovery",
    bio: "Coaches progressive running for the 1.6 km, 2.4 km, 4.8 km and 5 km tests, including pace work, recovery discipline and injury prevention.",
    email: "",
    photo: "",
    phone: "",
    order: 7,
    active: true,
  },
  {
    id: "team-strength",
    name: "",
    role: "Ground Instructor — Strength & Jumps",
    department: "TRAINING",
    focus: "Pull-ups, strength stations, long and high jump",
    bio: "Runs the pull-up ladder, strength circuits and jump technique sessions, along with ditch clearance and zig-zag balance practice.",
    email: "",
    photo: "",
    phone: "",
    order: 8,
    active: true,
  },
  {
    id: "team-ssb",
    name: "",
    role: "SSB Interview Mentor",
    department: "TRAINING",
    focus: "OIR, PPDT, psychological tests and GTO tasks",
    bio: "Delivers the officer-entry interview module and conducts mock personal interviews, feeding observations back into the candidate's assessment record.",
    email: "",
    photo: "",
    phone: "",
    order: 9,
    active: true,
  },
  {
    id: "team-admissions",
    name: "",
    role: "Admissions Officer",
    department: "ADMINISTRATION",
    focus: "Enquiries, counselling and batch onboarding",
    bio: "Responds to admission enquiries, confirms eligibility documents before counselling, and explains batch schedules, fees and reporting requirements.",
    email: "",
    photo: "",
    phone: "",
    order: 10,
    active: true,
  },
  {
    id: "team-welfare",
    name: "",
    role: "Student Welfare Officer",
    department: "ADMINISTRATION",
    focus: "Cadet welfare, attendance and family communication",
    bio: "Handles day-to-day welfare, attendance follow-up and communication with families, and escalates medical or personal concerns to the academy office.",
    email: "",
    photo: "",
    phone: "",
    order: 11,
    active: true,
  },
];

const gallery: SiteContent["gallery"] = [
  {
    id: "gallery-drill-square",
    title: "Drill square",
    caption:
      "Marked drill and assembly area used for formation practice, roll call and morning assembly.",
    category: "Campus",
    image: "/images/plates/drill-square.svg",
    aspect: "landscape",
    year: "Training estate",
    order: 1,
    active: true,
  },
  {
    id: "gallery-running-track",
    title: "Measured running track",
    caption:
      "Distance-marked running route for the 1.6 km, 2.4 km, 4.8 km and 5 km efforts used by service tests.",
    category: "Training",
    image: "/images/plates/running-track.svg",
    aspect: "landscape",
    year: "Training estate",
    order: 2,
    active: true,
  },
  {
    id: "gallery-obstacle",
    title: "Obstacle and jump area",
    caption:
      "Long jump and high jump practice alongside the 9-ft ditch and zig-zag balance stations.",
    category: "Training",
    image: "/images/plates/obstacle-course.svg",
    aspect: "landscape",
    year: "Training estate",
    order: 3,
    active: true,
  },
  {
    id: "gallery-strength",
    title: "Strength park",
    caption:
      "Pull-up bars, parallel bars and benches for the strength and chest-expansion work measured at the PST.",
    category: "Training",
    image: "/images/plates/strength-park.svg",
    aspect: "landscape",
    year: "Training estate",
    order: 4,
    active: true,
  },
  {
    id: "gallery-classroom",
    title: "Instruction room",
    caption:
      "Paper-pattern teaching and mock-test layout, set for both full-batch instruction and small-group remediation.",
    category: "Academics",
    image: "/images/plates/classroom.svg",
    aspect: "landscape",
    year: "Academics",
    order: 5,
    active: true,
  },
  {
    id: "gallery-gate",
    title: "Campus entrance",
    caption: "Gatehouse and approach road — visitor registration and security post at the entrance.",
    category: "Campus",
    image: "/images/plates/campus-gate.svg",
    aspect: "landscape",
    year: "Campus",
    order: 6,
    active: true,
  },
  {
    id: "gallery-ceremony",
    title: "Morning assembly",
    caption: "Batch formation at the flag mast before the first ground session of the day.",
    category: "Ceremony",
    image: "/images/plates/flag-ceremony.svg",
    aspect: "landscape",
    year: "Daily routine",
    order: 7,
    active: true,
  },
];

const facilities: SiteContent["facilities"] = [
  {
    id: "facility-parade-ground",
    title: "Drill square & parade ground",
    category: "Discipline",
    detail:
      "The square is the first place a candidate learns how a batch moves together. Assembly, roll call, marching and inspection practice all run here before the academic day begins.",
    specs: [
      "Marked drill and assembly area",
      "Formation, marching and inspection practice",
      "Morning assembly and roll call",
      "Flag mast for daily ceremonies",
    ],
    image: "/images/plates/drill-square.svg",
    order: 1,
    active: true,
  },
  {
    id: "facility-track",
    title: "Measured running track",
    category: "Endurance",
    detail:
      "Endurance is trained at the distance the candidate will actually be tested on. A measured loop with marked splits lets an instructor set pace work for a 1.6 km effort and a 5 km effort on the same ground.",
    specs: [
      "Measured loop with distance splits",
      "Separate pace work for 1.6 km, 2.4 km, 4.8 km and 5 km",
      "Weekly timed effort under test conditions",
      "Warm-up and cool-down lane",
    ],
    image: "/images/plates/running-track.svg",
    order: 2,
    active: true,
  },
  {
    id: "facility-obstacle",
    title: "Obstacle, ditch & jump area",
    category: "Power & agility",
    detail:
      "Jump and obstacle stations are trained separately, then sequenced into a timed circuit so the candidate meets them tired rather than fresh — the way a physical efficiency test does.",
    specs: [
      "Long jump pit with measured take-off board",
      "High jump approach and landing area",
      "9-ft ditch clearance drill",
      "Zig-zag balance marking",
    ],
    image: "/images/plates/obstacle-course.svg",
    order: 3,
    active: true,
  },
  {
    id: "facility-strength",
    title: "Strength & pull-up park",
    category: "Strength",
    detail:
      "The Army Agniveer fitness test scores pull-ups directly after the 1.6 km run. Strength work is therefore scheduled as its own station, with assisted and negative repetitions for candidates starting from zero.",
    specs: [
      "Pull-up bars with multiple grips",
      "Parallel bars and sit-up boards",
      "Assisted and negative repetition setup",
      "Chest-expansion and posture routine",
    ],
    image: "/images/plates/strength-park.svg",
    order: 4,
    active: true,
  },
  {
    id: "facility-screening",
    title: "Screening & measurement room",
    category: "Screening",
    detail:
      "A private room for the preliminary checks taken at admission: height, weight, chest expansion, posture, eyesight and colour vision. Findings are recorded against the target entry and discussed with the candidate.",
    specs: [
      "Height scale and weighing scale",
      "Chest measurement with expansion check",
      "Eyesight assessment against the 6/6 reference",
      "Colour vision screening plates",
    ],
    image: "/images/plates/classroom.svg",
    order: 5,
    active: true,
  },
  {
    id: "facility-briefing",
    title: "Briefing & recovery zone",
    category: "Recovery",
    detail:
      "Session briefings, stretch and recovery work sit between the two ground sessions. Timed test simulations are briefed here so every candidate knows the sequence, station order and cut-off before it starts.",
    specs: [
      "Session briefing board and station order",
      "Stretch and mobility area",
      "Hydration point",
      "Post-session review with the instructor",
    ],
    image: "/images/plates/flag-ceremony.svg",
    order: 6,
    active: true,
  },
];

const blog: SiteContent["blog"] = [
  {
    id: "blog-eligibility-before-batch",
    title: "Check eligibility before you choose a batch",
    slug: "eligibility-before-batch",
    category: "Guidance",
    excerpt:
      "Age, qualification, stream and physical measurement decide your entry. The batch you wanted to join does not.",
    body: `Most admission conversations start in the wrong place — with a batch, a timetable and a fee. They should start with four questions, because those four answers decide whether any batch is the right one.

First, age. Every entry has a window, and the window is calculated against a cut-off date stated in the notification — not against the day the candidate walks in. A candidate who is eligible this cycle may not be eligible in the next one, and the reverse is also true.

Second, qualification and stream. NDA requires 10+2 with a specified stream for the technical wings; CDS requires a degree; Agniveer and constable entries sit at a different level again. A preparation plan built on the wrong paper is wasted effort, however disciplined the study.

Third, physical measurement. Height, chest expansion, eyesight and colour vision are checked at the recruitment medical and can end a candidature before any written result is announced. Measuring at the start is the honest way to find out.

Fourth, the selection stages. A written examination, a physical efficiency test, a medical and — for officer entries — a five-day SSB interview are not interchangeable. Each needs its own preparation.

Run the numbers before you choose anything else. The eligibility calculator on this site is a starting point built from a reference guide; the current official notification remains the only authority, and it is the document you should check before paying for a batch.`,
    author: "Academy Editorial Desk",
    authorRole: "Admissions & standards",
    date: "2026-01-12",
    image: "",
    featured: true,
    order: 1,
    active: true,
  },
  {
    id: "blog-reading-a-pet",
    title: "Reading a physical efficiency test correctly",
    slug: "reading-a-physical-efficiency-test",
    category: "Training",
    excerpt:
      "A test is a sequence, not a list of exercises. Training the sequence is what changes a result.",
    body: `A physical efficiency test is usually written down as a set of numbers: a distance, a time, a count of pull-ups, a jump measurement. Read as a list, it invites a candidate to train each number in isolation. Read as a sequence, it explains why so many candidates fall short on the day.

The run comes first, and the strength and jump stations follow it. That order is deliberate. A candidate who can complete ten pull-ups fresh may complete four after a hard 1.6 km effort, and the score that counts is the second one.

So the ground programme sequences the stations the way the test does: a measured run, a short recovery, then the strength and jump work under fatigue. Timings are recorded each week so progress is visible in the record rather than in how a session felt.

Distance matters as well. The 1.6 km, 2.4 km, 4.8 km and 5 km efforts are different problems — a pace that holds for 1.6 km will not hold for 5 km. Pace work is set against the distance the candidate will actually be tested on.

Technique is the cheapest improvement available. A measured take-off board, a repeatable approach to the high jump and a rehearsed ditch clearance are learned skills, not raw strength.

Finally, recovery. A programme that trains every station at maximum effort every day produces injuries, not scores. Strength work is scheduled around the endurance work, and the week includes a genuine lighter day.

None of this replaces the notified standard. It only means that when the candidate stands at the start line, the sequence is familiar.`,
    author: "Academy Editorial Desk",
    authorRole: "Training & physical standards",
    date: "2026-02-03",
    image: "",
    featured: false,
    order: 2,
    active: true,
  },
  {
    id: "blog-ssb-assesses",
    title: "What the SSB actually assesses — and what it does not",
    slug: "what-the-ssb-assesses",
    category: "Interview",
    excerpt:
      "The five-day board is not a knowledge test. It observes how a candidate thinks, speaks and works with other people.",
    body: `Candidates often prepare for the Services Selection Board as though it were a fifth written paper: more facts, more current affairs, a longer list of achievements. The board is not testing recall.

Across the five days, assessors are looking at a small number of things. How clearly does the candidate express an idea? How does the candidate behave when a group task goes badly? Does the candidate take responsibility for a decision, or wait for someone else to take it? Is the account given in the interview consistent with what was written in the psychological tests?

The instruments are different but the question is the same. The OIR measures reasoning under time. The PPDT asks for a story read from a blurred picture, then a group discussion of it. The psychological tests ask for a self-description and a set of written responses. The GTO tasks put the group on the ground with a problem and no instructions beyond the rules. The personal interview revisits the candidate's own record.

Preparation therefore looks unglamorous. Practise speaking for two minutes without padding. Write about your own life honestly rather than impressively. Learn to listen to a group without either dominating it or disappearing into it. Read the news well enough to hold an opinion you can defend and revise.

What the board is not doing is scoring how many mock interviews were attended, or rewarding a rehearsed answer. An answer that sounds borrowed tends to collapse under a follow-up question.

That is also why an academy cannot promise a recommendation. The board decides. What training can do is make the candidate familiar with each stage, honest about weaknesses and steady under observation — and then leave the decision where it belongs.`,
    author: "Academy Editorial Desk",
    authorRole: "SSB preparation",
    date: "2026-02-24",
    image: "",
    featured: false,
    order: 3,
    active: true,
  },
];

const news: SiteContent["news"] = [
  {
    id: "news-verify-notification",
    title: "Verify every criterion against the current official notification",
    slug: "verify-criteria-against-notification",
    category: "Notice",
    summary:
      "Eligibility, physical standards and selection stages change between recruitment cycles. The academy's summary is guidance, not the authority.",
    body: `Every eligibility table, physical standard and selection stage summarised on this website is compiled from a reference guide. Recruitment cycles change — age windows are recalculated, physical standards are revised, and stages are added or dropped.

Before applying, check the current notification issued by the authority conducting that recruitment: UPSC for NDA and CDS, the Ministry of Defence and the Indian Armed Forces for Agniveer and officer entries, SSC for constable and assistant commandant posts, the National Testing Agency where applicable, and the relevant state recruitment board for police entries.

If a figure here and a figure in the notification disagree, the notification governs. The academy office will correct the website when a change is confirmed, and will tell a candidate plainly when a criterion it once quoted has changed.`,
    date: "2026-01-05",
    pinned: true,
    order: 1,
    active: true,
  },
  {
    id: "news-counselling-documents",
    title: "Documents to carry for admission counselling",
    slug: "documents-for-admission-counselling",
    category: "Admission",
    summary:
      "The academy office verifies eligibility documents before a batch is allotted. Carry originals and one set of photocopies.",
    body: `Eligibility is verified at the academy office before a batch is allotted. Carry originals for verification and one set of photocopies for the candidate record.

Bring the class 10 and class 12 marksheets and certificates, the degree marksheets where the entry requires a degree, a government photo identity document, recent passport photographs, and the date of birth proof used in the application.

Where a candidate is claiming a category or a service quota, bring the certificate that supports it. Where a physical measurement is close to a notified limit, the preliminary screening at the academy will record it and explain the standard; it is not a medical fitness certification.

Admissions are handled by the academy office, not by agents. Every enquiry submitted through this website is recorded in the academy inbox with its reference details.`,
    date: "2026-01-20",
    pinned: false,
    order: 2,
    active: true,
  },
];

/** Stable id from a label, used for seed records that have no natural id. */
const seedId = (prefix: string, value: string) =>
  `${prefix}-${value
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")}`;

const ordered = <T extends object>(items: T[]) =>
  items.map((item, index) => ({
    ...item,
    id:
      (item as { id?: string }).id ??
      (item as { slug?: string }).slug ??
      `record-${index + 1}`,
    order: index + 1,
    active: true,
  }));

/**
 * Seed content. Everything below can be edited in the admin panel; these
 * values are what the site shows until the academy publishes its own records.
 */
export const defaults: SiteContent = {
  settings: site,
  leadership,
  team,
  advisoryCommittee: [],
  gallery,
  results: [],
  facilities,
  blog,
  news,
  categories: ordered(categories),
  exams: ordered(exams),
  programs: ordered(programs),
  trainingModules: ordered(trainingModules),
  fitnessProtocols: fitnessProtocols.map((protocol, index) => ({
    ...protocol,
    id: seedId("protocol", protocol.force),
    order: index + 1,
    active: true,
  })),
  screeningChecks: screeningChecks.map((check, index) => ({
    ...check,
    id: seedId("check", check.title),
    order: index + 1,
    active: true,
  })),
  schedule: dailySchedule.map((slot, index) => ({
    ...slot,
    id: seedId("slot", `${slot.slot}-${slot.block}`),
    order: index + 1,
    active: true,
  })),
  faqs: faqs.map((faq, index) => ({
    id: seedId("faq", faq.q.slice(0, 40)),
    question: faq.q,
    answer: faq.a,
    group: faq.group,
    order: index + 1,
    active: true,
  })),
  stats: programmeFacts.map((fact, index) => ({
    ...fact,
    id: seedId("stat", fact.label),
    order: index + 1,
    active: true,
  })),
  batches: upcomingBatches.map((batch, index) => ({
    ...batch,
    id: seedId("batch", batch.title),
    order: index + 1,
    active: true,
  })),
  testimonials: testimonials.map((testimonial, index) => ({
    ...testimonial,
    id: seedId("testimonial", testimonial.name || String(index + 1)),
    order: index + 1,
    active: true,
  })),
  fees: feePlans.map((plan, index) => ({
    ...plan,
    id: seedId("fee", plan.title),
    order: index + 1,
    active: true,
  })),
  feeTerms: feeTerms.map((term, index) => ({
    ...term,
    id: seedId("term", term.title),
    order: index + 1,
    active: true,
  })),
  scholarships: scholarships.map((scholarship, index) => ({
    ...scholarship,
    id: seedId("scholarship", scholarship.category),
    order: index + 1,
    active: true,
  })),
  rules: handbookRules.map((rule, index) => ({
    ...rule,
    id: seedId("rule", rule.title),
    order: index + 1,
    active: true,
  })),
  messMenu: messMenu.map((day, index) => ({
    ...day,
    id: seedId("mess", day.day),
    order: index + 1,
    active: true,
  })),
  kitItems: kitItems.map((item, index) => ({
    ...item,
    id: seedId("kit", item.item.slice(0, 40)),
    order: index + 1,
    active: true,
  })),
  pages: pageCopySeeds.map((page, index) => ({
    ...page,
    key: page.id,
    order: index + 1,
    active: true,
  })),
  legal: legalDocuments.map((document, index) => ({
    ...document,
    id: seedId("legal", document.slug),
    order: index + 1,
    active: true,
  })),
  enquiries: [],
};
