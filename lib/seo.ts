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
  "aharadadefenceacademy.com",
  "Aharada Defence Academy",
  "Aharada Defence Academy Meerut",
  "Aharada Defence Academy official website",
  "Aharada education",
  "defence academy",
  "defence coaching academy",
  "defence academy in India",
  "best defence academy",
  "defence entrance exam coaching",
  "NDA coaching",
  "NDA preparation",
  "NDA written exam coaching",
  "NDA foundation course",
  "NDA foundation after class 10",
  "CDS coaching",
  "CDS preparation",
  "CDS OTA preparation",
  "AFCAT coaching",
  "AFCAT preparation",
  "Agniveer training",
  "Army Agniveer coaching",
  "Agniveer general duty preparation",
  "Agniveer technical preparation",
  "Navy Agniveer SSR MR",
  "Air Force Agniveer Vayu",
  "SSB interview preparation",
  "SSB coaching",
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
  "Sainik School entrance coaching",
  "AISSEE preparation",
  "RIMC entrance coaching",
  "Rashtriya Military School entrance",
  "military school preparation",
  "state police recruitment coaching",
  "police constable written exam coaching",
  "police physical test preparation",
  "defence physical training",
  "defence physical fitness training",
  "running endurance training for defence",
  "medical fitness for defence selection",
  "written exam and SSB training",
  "defence academy admission",
  "defence academy fees",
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
        alternateName: [settings.shortName, "Aharada Education", "aharadadefenceacademy.com"],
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
        areaServed: { "@type": "Country", name: "India" },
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
