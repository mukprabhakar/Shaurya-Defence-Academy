/**
 * Site settings.
 *
 * These are the defaults. Everything here is editable in Admin → Site
 * settings, so the academy identity, contact details, disclaimers and homepage
 * hero copy can be corrected without a redeploy.
 */

export type SiteSettings = {
  name: string;
  shortName: string;
  tagline: string;
  promise: string;
  description: string;
  url: string;
  email: string;
  phone: string;
  phoneHref: string;
  addressLines: string[];
  /** Shows the "replace before launch" note in the footer and admission page. */
  contactIsPlaceholder: boolean;
  disclaimer: string;
  screeningDisclaimer: string;
  announcement: string;
  announcementLinkLabel: string;
  announcementHref: string;
  heroEyebrow: string;
  heroTitle: string[];
  heroPromise: string;
  heroIntro: string;
  heroCoordinates: string;
};

export const site: SiteSettings = {
  name: "Shaurya Defence Academy",
  shortName: "Shaurya",
  tagline: "Discipline. Courage. Honour.",
  promise: "Prepare Today. Lead Tomorrow. Serve the Nation.",
  description:
    "A structured defence preparation academy for officer entries, Agniveer and police recruitment, and defence boarding schools — covering written examinations, physical conditioning and SSB interview training.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://shaurya-defence.example",
  email: "admissions@shaurya-defence.example",
  phone: "+91 00000 00000",
  phoneHref: "tel:+910000000000",
  addressLines: ["Academy Campus", "India"],
  contactIsPlaceholder: true,
  disclaimer:
    "Eligibility, physical standards, syllabus and selection stages summarised on this website are compiled from a reference guide and are subject to change. Always verify against the latest official notification issued by UPSC, the Ministry of Defence, the Indian Armed Forces, SSC, the National Testing Agency or the relevant state recruitment board before applying.",
  screeningDisclaimer:
    "Pre-admission screening is preliminary guidance only. It is not an official medical fitness certification, and it does not guarantee eligibility, selection or appointment.",
  announcement: "Admission enquiries open",
  announcementLinkLabel: "Apply for counselling",
  announcementHref: "/admission",
  heroEyebrow: "Indian defence · paramilitary · police · military schools",
  heroTitle: ["Discipline.", "Courage.", "Honour."],
  heroPromise: "Prepare Today. Lead Tomorrow. Serve the Nation.",
  heroIntro:
    "Academic preparation, ground conditioning and SSB interview training for officer entries, Agniveer and police recruitment, and defence boarding schools.",
  heroCoordinates: "30° 19′ N · 78° 02′ E",
};

export type NavItem = { label: string; href: string };

export const primaryNav: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "The Academy", href: "/about" },
  { label: "Examinations", href: "/exams" },
  { label: "Programs", href: "/programs" },
  { label: "Physical Training", href: "/physical-training" },
  { label: "Fees", href: "/fees" },
  { label: "Admission", href: "/admission" },
];

export const moreNav: NavItem[] = [
  { label: "Blog", href: "/blog" },
  { label: "News", href: "/news" },
  { label: "Results", href: "/results" },
  { label: "Gallery", href: "/gallery" },
  { label: "Our Team", href: "/team" },
  { label: "Cadet Handbook", href: "/handbook" },
  { label: "Eligibility Calculator", href: "/eligibility-calculator" },
];

export const contactNote =
  "Contact details shown here are placeholders for the academy administration to replace before launch.";
