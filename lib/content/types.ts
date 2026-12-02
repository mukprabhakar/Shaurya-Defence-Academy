/**
 * Content model shared by the public site and the admin panel.
 *
 * Every record here is authored through the admin panel and stored in
 * `data/content.json`. Nothing in this shape is invented by the UI: what the
 * academy has not confirmed simply stays unpublished.
 */

import type { Exam, ExamCategory } from "@/lib/exams";
import type { Program } from "@/lib/programs";
import type { FitnessProtocol, TrainingModule } from "@/lib/training";
import type { SiteSettings } from "@/lib/site";
import type { PageSectionCopy } from "./page-copy";

export type { PageSectionCopy };

export type CollectionId =
  | "leadership"
  | "team"
  | "advisoryCommittee"
  | "gallery"
  | "results"
  | "facilities"
  | "blog"
  | "news"
  | "categories"
  | "exams"
  | "programs"
  | "trainingModules"
  | "fitnessProtocols"
  | "screeningChecks"
  | "schedule"
  | "faqs"
  | "stats"
  | "batches"
  | "testimonials"
  | "fees"
  | "feeTerms"
  | "scholarships"
  | "rules"
  | "messMenu"
  | "kitItems"
  | "pages"
  | "legal";

export type LeadershipDesk = {
  id: string;
  role: string;
  name: string;
  appointment: string;
  message: string;
  photo: string;
  order: number;
  active: boolean;
};

export type TeamDepartment = "LEADERSHIP" | "ACADEMICS" | "TRAINING" | "ADMINISTRATION";

export type TeamMember = {
  id: string;
  name: string;
  role: string;
  department: TeamDepartment;
  focus: string;
  bio: string;
  photo: string;
  email: string;
  phone: string;
  order: number;
  active: boolean;
};

export type AdvisoryMember = {
  id: string;
  name: string;
  position: string;
  service: string;
  description: string;
  photo: string;
  order: number;
  active: boolean;
};

export type GalleryCategory = "Campus" | "Training" | "Academics" | "Ceremony";

export type GalleryItem = {
  id: string;
  title: string;
  caption: string;
  category: GalleryCategory;
  image: string;
  aspect: "landscape" | "portrait" | "square";
  year: string;
  order: number;
  active: boolean;
};

export type ResultEntry = {
  id: string;
  studentName: string;
  exam: string;
  year: string;
  achievement: string;
  note: string;
  photo: string;
  order: number;
  active: boolean;
};

export type Facility = {
  id: string;
  title: string;
  category: string;
  detail: string;
  specs: string[];
  image: string;
  order: number;
  active: boolean;
};

export type BlogCategory = "Guidance" | "Training" | "Interview" | "Academy";

export type BlogPost = {
  id: string;
  title: string;
  slug: string;
  category: BlogCategory;
  excerpt: string;
  body: string;
  /** Bylined author. A role line carries the accountability, so a personal name is optional. */
  author: string;
  authorRole: string;
  date: string;
  image: string;
  featured: boolean;
  order: number;
  active: boolean;
};

export type NewsCategory = "Notice" | "Admission" | "Examination" | "Academy";

export type NewsItem = {
  id: string;
  title: string;
  slug: string;
  category: NewsCategory;
  summary: string;
  body: string;
  date: string;
  pinned: boolean;
  order: number;
  active: boolean;
};

export type EnquiryStatus = "NEW" | "CONTACTED" | "CLOSED";

export type Enquiry = {
  id: string;
  createdAt: string;
  /** DPDP Act 2023: consent given through the admission form. */
  consent: boolean;
  consentAt?: string;
  studentName: string;
  email: string;
  mobile: string;
  dob: string;
  qualification: string;
  exam: string;
  program: string;
  message: string;
  status: EnquiryStatus;
};

/** An examination family (officer, soldier, CAPF, state police, school). */
export type CategoryRecord = ExamCategory & { order: number; active: boolean };

/** A directory entry. Nested arrays are stored as structured JSON. */
export type ExamRecord = Exam & { id: string; order: number; active: boolean };

/** A training track with its phases and outcomes. */
export type ProgramRecord = Program & { id: string; order: number; active: boolean };

export type TrainingModuleRecord = TrainingModule & {
  id: string;
  order: number;
  active: boolean;
};

export type FitnessProtocolRecord = FitnessProtocol & {
  id: string;
  order: number;
  active: boolean;
};

export type ScreeningCheck = {
  id: string;
  title: string;
  detail: string;
  order: number;
  active: boolean;
};

export type ScheduleSlot = {
  id: string;
  slot: string;
  block: string;
  detail: string;
  order: number;
  active: boolean;
};

export type FaqGroup = "admission" | "exams" | "training";

export type FaqRecord = {
  id: string;
  question: string;
  answer: string;
  group: FaqGroup;
  order: number;
  active: boolean;
};

export type StatRecord = {
  id: string;
  label: string;
  value: number;
  suffix: string;
  detail: string;
  order: number;
  active: boolean;
};

export type BatchRecord = {
  id: string;
  title: string;
  entry: string;
  status: string;
  note: string;
  order: number;
  active: boolean;
};

export type TestimonialRecord = {
  id: string;
  quote: string;
  name: string;
  entry: string;
  year: string;
  order: number;
  active: boolean;
};

/** A fee line: a training track or a standalone add-on module. */
export type FeePlan = {
  id: string;
  group: "Track" | "Add-on";
  title: string;
  exams: string;
  duration: string;
  delivery: string;
  scholarFee: string;
  residentialFee: string;
  order: number;
  active: boolean;
};

/** Installment, kit/hostel and refund policy clauses. */
export type FeeTerm = {
  id: string;
  group: "Instalments" | "Kit & hostel" | "Refund & transfer";
  title: string;
  detail: string;
  order: number;
  active: boolean;
};

export type FeeTermGroup = FeeTerm["group"];

export type Scholarship = {
  id: string;
  category: string;
  document: string;
  concession: string;
  order: number;
  active: boolean;
};

export type RuleGroup =
  | "Attendance"
  | "Turnout & grooming"
  | "Academics"
  | "Phones & devices"
  | "Hostel & mess"
  | "Zero tolerance"
  | "Weekly routine";

export type HandbookRule = {
  id: string;
  group: RuleGroup;
  title: string;
  detail: string;
  order: number;
  active: boolean;
};

export type MessDay = {
  id: string;
  day: string;
  prePT: string;
  breakfast: string;
  lunch: string;
  dinner: string;
  order: number;
  active: boolean;
};

export type KitItem = {
  id: string;
  group: "Training & academic" | "Personal & hostel";
  item: string;
  order: number;
  active: boolean;
};

export type KitGroup = KitItem["group"];

/** A privacy notice, grievance policy or other legal document. */
export type LegalDocumentRecord = {
  id: string;
  slug: string;
  title: string;
  summary: string;
  body: string;
  /** ISO date the published wording took effect. */
  updated: string;
  order: number;
  active: boolean;
};

export type PageCopyRecord = {
  id: string;
  /** Route key the page looks up, e.g. "fees". */
  key: string;
  label: string;
  eyebrow: string;
  headline: string[];
  intro: string;
  sections: PageSectionCopy[];
  order: number;
  active: boolean;
};

export type SiteContent = {
  settings: SiteSettings;
  leadership: LeadershipDesk[];
  team: TeamMember[];
  advisoryCommittee: AdvisoryMember[];
  gallery: GalleryItem[];
  results: ResultEntry[];
  facilities: Facility[];
  blog: BlogPost[];
  news: NewsItem[];
  categories: CategoryRecord[];
  exams: ExamRecord[];
  programs: ProgramRecord[];
  trainingModules: TrainingModuleRecord[];
  fitnessProtocols: FitnessProtocolRecord[];
  screeningChecks: ScreeningCheck[];
  schedule: ScheduleSlot[];
  faqs: FaqRecord[];
  stats: StatRecord[];
  batches: BatchRecord[];
  testimonials: TestimonialRecord[];
  fees: FeePlan[];
  feeTerms: FeeTerm[];
  scholarships: Scholarship[];
  rules: HandbookRule[];
  messMenu: MessDay[];
  kitItems: KitItem[];
  pages: PageCopyRecord[];
  legal: LegalDocumentRecord[];
  enquiries: Enquiry[];
};

export type ContentItem = SiteContent[CollectionId][number];

export const teamDepartmentLabels: Record<TeamDepartment, string> = {
  LEADERSHIP: "Academy leadership",
  ACADEMICS: "Academic faculty",
  TRAINING: "Training & ground staff",
  ADMINISTRATION: "Admissions & administration",
};

export const galleryCategoryLabels: Record<GalleryCategory, string> = {
  Campus: "Campus",
  Training: "Training",
  Academics: "Academics",
  Ceremony: "Ceremony",
};

export const blogCategoryLabels: Record<BlogCategory, string> = {
  Guidance: "Guidance",
  Training: "Training",
  Interview: "Interview",
  Academy: "Academy",
};

export const newsCategoryLabels: Record<NewsCategory, string> = {
  Notice: "Notice",
  Admission: "Admission",
  Examination: "Examination",
  Academy: "Academy",
};

export const faqGroupLabels: Record<FaqGroup, string> = {
  admission: "Admission",
  exams: "Examinations",
  training: "Training",
};
