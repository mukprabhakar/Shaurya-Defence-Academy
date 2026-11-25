/**
 * Shared SEO helpers: the keyword set, structured data and the JSON-LD
 * serialiser used by every page.
 */

import { site, type SiteSettings } from "@/lib/site";

export const SITE_NAME = site.name;

/**
 * Primary and supporting search terms. The list deliberately stays within
 * entries the academy actually prepares candidates for — no invented courses,
 * locations or results.
 */
export const KEYWORDS = [
  "Defence Academy in Meerut",
  "Best Defence Academy in Meerut",
  "NDA Coaching in Meerut",
  "Best NDA Coaching in Meerut",
  "Defence Coaching in Meerut",
  "Defence Academy Near Me",
  "Army Coaching in Meerut",
  "Agniveer Coaching in Meerut",
  "Sainik School Coaching in Meerut",
  "SSB Coaching in Meerut",
  "Defence Academy in Hapur",
  "NDA Coaching in Hapur",
  "CDS Coaching in Meerut",
  "AFCAT Coaching in Meerut",
  "Army Physical Training in Meerut",
  "Military Academy in Meerut",
  "Defence Academy in Uttar Pradesh",
  "Best Defence Coaching in UP",
  "Army Training Academy in Meerut",
  "RIMC Coaching in Meerut",
  "RMS Coaching in Meerut",
  "SSC GD Coaching in Meerut",
  "UP Police Coaching in Meerut",
  "CAPF Coaching in Meerut",
  "Aharada Defence Academy",
  "NDA coaching",
  "NDA entrance exam coaching",
  "NDA preparation after 12th",
  "NDA training academy",
  "CDS coaching centre",
  "CDS exam preparation",
  "CDS written exam coaching",
  "AFCAT coaching",
  "Air Force exam coaching",
  "AFCAT preparation",
  "SSB interview coaching",
  "SSB preparation centre",
  "GTO training",
  "SSB personality development",
  "Indian Army coaching",
  "Army recruitment coaching",
  "Army Bharti preparation",
  "Agniveer coaching centre",
  "Army Agniveer preparation",
  "Agniveer GD coaching",
  "Indian Navy coaching",
  "Navy SSR coaching",
  "Navy MR coaching",
  "Air Force coaching",
  "Agniveer Vayu coaching",
  "Air Force recruitment preparation",
  "Indian Coast Guard coaching",
  "Navik GD coaching",
  "Yantrik exam preparation",
  "CAPF coaching",
  "Assistant Commandant coaching",
  "Paramilitary coaching",
  "SSC GD coaching",
  "SSC CPO coaching",
  "SSC Constable preparation",
  "UP Police coaching",
  "Police Constable coaching",
  "UP Police SI coaching",
  "Sainik School entrance coaching",
  "AISSEE coaching",
  "Sainik School Class 6 coaching",
  "Rashtriya Military School coaching",
  "RMS CET coaching",
  "Military School entrance coaching",
  "RIMC entrance exam coaching",
  "RIMC preparation academy",
  "Army physical training",
  "Defence physical training",
  "Police physical test preparation",
  "Defence coaching in Hapur",
  "Defence academy in Kithore",
  "Defence academy in Atrara",
  "NDA coaching in Garhmukteshwar",
  "Defence coaching near Modinagar",
  "Defence academy near Ghaziabad",
  "NDA coaching near Bulandshahr",
  "Army coaching near Baghpat",
  "Defence coaching near Amroha",
  "NDA academy near Muzaffarnagar",
  "Best defence academy in Western UP",
  "Defence training academy in Uttar Pradesh",
  "Defence coaching academy near Delhi NCR",
  "Best NDA coaching after 12th in Meerut",
  "Defence academy with physical training in Meerut",
  "NDA coaching with SSB interview preparation",
  "Best Sainik School entrance coaching in Meerut",
  "Defence coaching for girls in Meerut",
  "Army Agniveer written and physical preparation",
  "Defence academy admission 2027",
  "Sainik School coaching for Class 6 and 9",
  "NDA coaching fees in Meerut",
  "Defence academy fees in Meerut",
  "Army Bharti physical training centre near me",
  "Defence coaching after 10th class",
  "How to join Indian Army after 12th",
  "How to prepare for Sainik School entrance exam",
  "RIMC entrance exam preparation after Class 7",
  "How to prepare for SSB interview",
  "Defence career after graduation",
  "मेरठ में बेस्ट डिफेंस एकेडमी",
  "मेरठ में एनडीए कोचिंग",
  "हापुड़ में डिफेंस एकेडमी",
  "आर्मी भर्ती की तैयारी",
  "अग्निवीर भर्ती की तैयारी",
  "सैनिक स्कूल प्रवेश परीक्षा की तैयारी",
  "सेना भर्ती ट्रेनिंग सेंटर",
  "पुलिस भर्ती की तैयारी",
  "मेरठ में फौज की तैयारी",
  "आर्मी फिजिकल ट्रेनिंग सेंटर",
  "12वीं के बाद आर्मी की तैयारी",
  "10वीं के बाद डिफेंस की तैयारी",
  "एनडीए की तैयारी कैसे करें",
  "सैनिक स्कूल कोचिंग मेरठ",
  "मेरे पास डिफेंस एकेडमी",
  "Defence Coaching Near Me",
  "CDS Coaching",
  "RIMC Coaching",
  "RMS Coaching",
  "Defence Academy Fees",
  "How to Join the Indian Army After 12th",
  "NDA Exam 2027: Eligibility, Syllabus and Preparation",
  "How to Choose a Defence Academy in Meerut",
  "Sainik School Admission 2027: Complete Guide",
  "NDA vs CDS: Which Examination Should You Choose?",
  "How to Prepare for the Agniveer Physical Test",
  "SSB Interview Preparation: Complete Guide",
  "RIMC vs RMS vs Sainik School",
  "Defence Career Opportunities After Class 10",
  "How to Join the Indian Air Force After 12th",
  "UP Police Recruitment Preparation Guide",
  "NDA Physical and Medical Eligibility Requirements",
  "How to Prepare for the Sainik School Entrance Exam",
  "Indian Navy SSR and MR Preparation Guide",
  "Defence Career Opportunities for Girls",
  "aharadadefenceacademy.com",
  "Aharada Defence Academy Meerut",
  "Aharada Defence Academy official website",
  "Aharada education",
  "defence academy",
  "defence coaching academy",
  "defence academy in India",
  "best defence academy",
  "defence entrance exam coaching",
  "NDA preparation",
  "NDA written exam coaching",
  "NDA foundation course",
  "NDA foundation after class 10",
  "CDS preparation",
  "CDS OTA preparation",
  "Agniveer training",
  "Army Agniveer coaching",
  "Agniveer general duty preparation",
  "Agniveer technical preparation",
  "Navy Agniveer SSR MR",
  "Air Force Agniveer Vayu",
  "SSB interview preparation",
  "SSB psychological test preparation",
  "SSB GTO tasks training",
  "SSB personal interview coaching",
  "CAPF Assistant Commandant coaching",
  "CAPF AC preparation",
  "SSC GD constable coaching",
  "SSC CPO preparation",
  "Indian Army preparation",
  "Indian Navy preparation",
  "Indian Air Force preparation",
  "Indian Coast Guard recruitment preparation",
  "Territorial Army preparation",
  "TES entry preparation",
  "officer entry preparation",
  "soldier entry preparation",
  "defence career guidance",
  "AISSEE preparation",
  "RIMC entrance coaching",
  "Rashtriya Military School entrance",
  "military school preparation",
  "state police recruitment coaching",
  "police constable written exam coaching",
  "defence physical fitness training",
  "running endurance training for defence",
  "medical fitness for defence selection",
  "written exam and SSB training",
  "defence academy admission",
  "defence academy eligibility",
];

export function pageKeywords(...extra: string[]) {
  return [...extra, ...KEYWORDS];
}

/**
 * Open Graph defaults shared by every page.
 *
 * A page that sets `openGraph` replaces the parent object, so each page spreads
 * this first and then overrides only its own url, title and description.
 * Without it, child pages silently lost og:image, og:site_name and og:locale.
 */
export const openGraphBase = {
  type: "website" as const,
  locale: "en_IN",
  siteName: SITE_NAME,
  images: [
    {
      url: "/images/brand/og.png",
      width: 1200,
      height: 630,
      alt: `${SITE_NAME} — Discipline. Courage. Honour.`,
    },
  ],
};

type Settings = Pick<
  SiteSettings,
  | "name"
  | "shortName"
  | "description"
  | "url"
  | "email"
  | "phone"
  | "addressLines"
  | "socialFacebook"
  | "socialLinkedin"
  | "socialInstagram"
  | "socialYoutube"
  | "socialTwitter"
>;

const base = (settings: Settings) => settings.url.replace(/\/$/, "");

/**
 * `@handle` parsed from the X (Twitter) profile URL the academy published.
 *
 * Used for the twitter card's `site`/`creator` attribution, so the account is
 * credited when a link to the site is shared. Returns undefined for an empty or
 * non-X URL, in which case the tag is simply omitted.
 */
export function twitterHandle(url: string): string | undefined {
  const match = (url ?? "")
    .trim()
    .match(/^https?:\/\/(?:www\.)?(?:twitter\.com|x\.com)\/@?([A-Za-z0-9_]{1,15})\/?(?:[?#].*)?$/i);
  return match ? `@${match[1]}` : undefined;
}

/** EducationalOrganization + WebSite nodes, rendered once in the root layout. */
export function siteSchema(settings: Settings) {
  const url = base(settings);
  const address = settings.addressLines.filter(Boolean);
  const sameAs = [
    settings.socialFacebook,
    settings.socialLinkedin,
    settings.socialInstagram,
    settings.socialYoutube,
    settings.socialTwitter,
  ]
    .map((value) => (value ?? "").trim())
    .filter((value) => /^https?:\/\/[^\s]+$/i.test(value));

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "EducationalOrganization",
        "@id": `${url}/#organization`,
        name: settings.name,
        alternateName: [
          settings.shortName,
          "Aharada Education",
          "aharadadefenceacademy.com",
          "Defence Academy in Meerut",
          "Best Defence Academy in Meerut",
          "Best NDA Coaching in Meerut",
          "NDA Coaching in Meerut",
          "Defence Academy in Uttar Pradesh",
          "Defence Academy in Hapur",
          "Aharada Defence Academy Atrara Kithore",
          "अहाराडा डिफेंस अकादमी",
          "मेरठ में बेस्ट डिफेंस एकेडमी",
        ],
        url,
        logo: {
          "@type": "ImageObject",
          url: `${url}/images/brand/logo.png`,
          width: 2125,
          height: 941,
        },
        image: `${url}/images/brand/og.png`,
        description: settings.description,
        email: settings.email,
        telephone: settings.phone,
        ...(sameAs.length > 0 ? { sameAs } : {}),
        address: {
          "@type": "PostalAddress",
          ...(address.length > 1 ? { streetAddress: address.join(", ") } : {}),
          ...(address.length === 1 ? { addressLocality: address[0] } : {}),
          addressRegion: "India",
          addressCountry: "IN",
        },
        areaServed: [
          { "@type": "City", name: "Meerut" },
          { "@type": "City", name: "Hapur" },
          { "@type": "City", name: "Ghaziabad" },
          { "@type": "City", name: "Modinagar" },
          { "@type": "City", name: "Garhmukteshwar" },
          { "@type": "City", name: "Bulandshahr" },
          { "@type": "City", name: "Baghpat" },
          { "@type": "City", name: "Amroha" },
          { "@type": "City", name: "Muzaffarnagar" },
          { "@type": "AdministrativeArea", name: "Western Uttar Pradesh" },
          { "@type": "AdministrativeArea", name: "Delhi NCR" },
          { "@type": "AdministrativeArea", name: "Uttar Pradesh" },
          { "@type": "Country", name: "India" },
        ],
        contactPoint: [
          {
            "@type": "ContactPoint",
            contactType: "admissions",
            email: settings.email,
            telephone: settings.phone,
            availableLanguage: ["en", "hi"],
          },
        ],
        knowsAbout: [
          "NDA",
          "CDS",
          "AFCAT",
          "Agniveer",
          "SSB interview",
          "CAPF Assistant Commandant",
          "SSC GD",
          "Sainik School AISSEE",
          "RIMC",
          "Rashtriya Military School",
          "Indian Army",
          "Indian Navy",
          "Indian Air Force",
          "Indian Coast Guard",
          "state police recruitment",
          "physical training",
        ],
      },
      {
        "@type": "WebSite",
        "@id": `${url}/#website`,
        url,
        name: settings.name,
        description: settings.description,
        inLanguage: "en-IN",
        publisher: { "@id": `${url}/#organization` },
      },
    ],
  };
}

/**
 * Serialises JSON-LD for a `<script>` block.
 *
 * `<`, `>`, `&` and the line separators are escaped so editor-authored content
 * containing `</script>` can never break out of the tag.
 */
export function jsonLd(data: unknown): string {
  return JSON.stringify(data)
    .replace(/</g, "\\u003c")
    .replace(/>/g, "\\u003e")
    .replace(/&/g, "\\u0026")
    .replace(/\u2028/g, "\\u2028")
    .replace(/\u2029/g, "\\u2029");
}
