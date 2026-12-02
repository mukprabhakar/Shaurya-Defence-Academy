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
  /** Office landline; the footer shows it under the mobile number. */
  landline: string;
  landlineHref: string;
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
  /** DPDP Act 2023 grievance redressal contact shown on /grievance. */
  grievanceOfficer: string;
  grievanceEmail: string;
  grievancePhone: string;
  grievanceResponseDays: string;
  /** Social profile URLs shown as icons in the footer. Empty hides the icon. */
  socialFacebook: string;
  socialLinkedin: string;
  socialInstagram: string;
  socialYoutube: string;
  socialTwitter: string;
};

/** Verified campus GPS coordinates (Near Durga Mandir, Atrara, Hapur-Kithore Marg, Meerut). */
export const campusLocation = {
  dms: `28°48'22.75"N 77°48'15.56"E`,
  formatted: "28° 48′ 22.75″ N · 77° 48′ 15.56″ E",
  latitude: 28.8063194,
  longitude: 77.8043222,
  mapSearchUrl: "https://www.google.com/maps/search/?api=1&query=28.8063194,77.8043222",
  directionsUrl: "https://www.google.com/maps/dir/?api=1&destination=28.8063194,77.8043222",
  embedUrl:
    "https://www.google.com/maps/embed?origin=mfe&pb=!1m4!2m1!1s28.8063194,77.8043222!5e0!6i16",
} as const;

export const site: SiteSettings = {
  name: "Aharada Defence Academy",
  shortName: "Aharada",
  tagline: "Discipline. Courage. Honour.",
  promise: "Prepare Today. Lead Tomorrow. Serve the Nation.",
  description:
    "Aharada Defence Academy in Meerut (Western UP) — premier coaching for NDA, CDS, AFCAT, SSB interview, Army Agniveer, Sainik School, RIMC and police recruitment with dedicated academic curriculum and physical training ground.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://aharadadefenceacademy.com",
  email: "ada@aharadadefenceacademy.com",
  phone: "+91 89791 36222",
  phoneHref: "tel:+918979136222",
  landline: "0121-2992399",
  landlineHref: "tel:+911212992399",
  addressLines: [
    "Near Durga Mandir, Atrara",
    "Hapur-Kithore Marg",
    "Meerut, Uttar Pradesh – 245206",
  ],
  contactIsPlaceholder: false,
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
  heroCoordinates: campusLocation.formatted,
  grievanceOfficer: "Data Protection & Grievance Officer",
  grievanceEmail: "grievance@aharadadefenceacademy.com",
  grievancePhone: "0121-2992399",
  grievanceResponseDays: "30",
  socialFacebook: "",
  socialLinkedin: "",
  socialInstagram: "",
  socialYoutube: "",
  socialTwitter: "",
};

/**
 * Only http(s) profile links are rendered, so a mistyped or hostile value in
 * the admin panel cannot become a `javascript:` link in the footer.
 */
export function socialHref(value: string): string {
  const href = (value ?? "").trim();
  return /^https?:\/\/[^\s]+$/i.test(href) ? href : "";
}

/**
 * Validates a link that an editor typed into the admin panel.
 *
 * Only same-site absolute paths and http(s) URLs are allowed, so a value such
 * as `javascript:alert(1)` can never reach an anchor's href.
 */
export function safeHref(value: string, fallback = "#"): string {
  const href = (value ?? "").trim();
  if (!href) return fallback;
  if (href.startsWith("/") && !href.startsWith("//")) return href;
  return socialHref(href) || fallback;
}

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
  { label: "Admission Form", href: "/admission-form" },
  { label: "Blog", href: "/blog" },
  { label: "News", href: "/news" },
  { label: "Results", href: "/results" },
  { label: "Gallery", href: "/gallery" },
  { label: "Our Team", href: "/team" },
  { label: "Advisory Committee", href: "/advisory-committee" },
  { label: "Cadet Handbook", href: "/handbook" },
  { label: "Eligibility Calculator", href: "/eligibility-calculator" },
  { label: "Privacy Notice", href: "/privacy" },
  { label: "Policies", href: "/policies" },
  { label: "Grievance Redressal", href: "/grievance" },
];

export const contactNote =
  "Contact details shown here are placeholders for the academy administration to replace before launch.";
