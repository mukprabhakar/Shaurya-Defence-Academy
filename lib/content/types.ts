/**
 * Content model shared by the public site and the admin panel.
 *
 * Every record here is authored through the admin panel and stored in
 * `data/content.json`. Nothing in this shape is invented by the UI: what the
 * academy has not confirmed simply stays unpublished.
 */

export type CollectionId =
  | "leadership"
  | "team"
  | "gallery"
  | "results"
  | "facilities"
  | "blog"
  | "news";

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

export type SiteContent = {
  leadership: LeadershipDesk[];
  team: TeamMember[];
  gallery: GalleryItem[];
  results: ResultEntry[];
  facilities: Facility[];
  blog: BlogPost[];
  news: NewsItem[];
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
