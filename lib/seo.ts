/**
 * Shared SEO, AEO, and GEO helpers: keyword set, structured data builders,
 * and the JSON-LD serialiser used across pages.
 */

import type { Metadata } from "next";
import { site, type SiteSettings } from "@/lib/site";

export const SITE_NAME = site.name;

/**
 * Primary and supporting search terms. Kept focused on real entries and
 * locations the academy serves.
 */
export const KEYWORDS = [
  "Aharada Defence Academy",
  "Aharada Defence Academy Meerut",
  "aharadadefenceacademy.com",
  "Defence Academy in Meerut",
  "NDA Coaching in Meerut",
  "CDS Coaching in Meerut",
  "AFCAT Coaching in Meerut",
  "SSB Interview Coaching in Meerut",
  "Agniveer Coaching in Meerut",
  "Sainik School Coaching in Meerut",
  "RIMC Coaching in Meerut",
  "RMS Coaching in Meerut",
  "CAPF Coaching in Meerut",
  "SSC GD Coaching in Meerut",
  "UP Police Coaching in Meerut",
  "Defence Academy in Hapur",
  "Defence Academy in Uttar Pradesh",
  "Army Physical Training in Meerut",
  "मेरठ में डिफेंस एकेडमी",
  "मेरठ में एनडीए कोचिंग",
  "अग्निवीर भर्ती की तैयारी",
  "सैनिक स्कूल प्रवेश परीक्षा की तैयारी",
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

/**
 * Builds consistent, complete metadata (title, description, canonical URL,
 * OpenGraph, and Twitter card) so child pages never inherit stale homepage
 * social tags or omit `og:description`.
 */
export function buildPageMetadata({
  title,
  description,
  path,
  ogTitle,
  ogDescription,
  locale = "en_IN",
  type = "website",
  image = "/images/brand/og.png",
  imageAlt,
  publishedTime,
  languages,
  keywords,
  absoluteTitle = false,
}: {
  title: string;
  description: string;
  path: string;
  ogTitle?: string;
  ogDescription?: string;
  locale?: string;
  type?: "website" | "article";
  image?: string;
  imageAlt?: string;
  publishedTime?: string;
  languages?: Record<string, string>;
  keywords?: string[];
  absoluteTitle?: boolean;
}): Metadata {
  const socialTitle = ogTitle ?? `${title} | ${SITE_NAME}`;
  const socialDescription = ogDescription ?? description;
  const resolvedImage = image || "/images/brand/og.png";
  const resolvedAlt = imageAlt ?? socialTitle;

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    ...(keywords && keywords.length > 0 ? { keywords } : {}),
    alternates: {
      canonical: path,
      ...(languages ? { languages } : {}),
    },
    openGraph: {
      ...openGraphBase,
      type,
      locale,
      url: path,
      title: socialTitle,
      description: socialDescription,
      ...(type === "article" && publishedTime ? { publishedTime } : {}),
      images: [
        {
          url: resolvedImage,
          width: 1200,
          height: 630,
          alt: resolvedAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description: socialDescription,
      images: [resolvedImage],
    },
  };
}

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

function parsePostalAddress(addressLines: string[]) {
  const joined = addressLines.filter(Boolean).join(", ");
  const pinMatch = joined.match(/\b(\d{6})\b/);
  const hasMeerut = /\bmeerut\b/i.test(joined);
  const hasUP = /\buttar\s+pradesh\b/i.test(joined);

  return {
    "@type": "PostalAddress",
    ...(joined ? { streetAddress: joined } : {}),
    ...(hasMeerut ? { addressLocality: "Meerut" } : {}),
    addressRegion: hasUP ? "Uttar Pradesh" : "India",
    ...(pinMatch ? { postalCode: pinMatch[1] } : {}),
    addressCountry: "IN",
  };
}

/** EducationalOrganization + LocalBusiness + WebSite nodes, rendered once in the root layout. */
export function siteSchema(settings: Settings) {
  const url = base(settings);
  const address = settings.addressLines.filter(Boolean);
  const fullAddress = address.join(", ");
  const sameAs = [
    settings.socialFacebook,
    settings.socialLinkedin,
    settings.socialInstagram,
    settings.socialYoutube,
    settings.socialTwitter,
  ]
    .map((value) => (value ?? "").trim())
    .filter((value) => /^https?:\/\/[^\s]+$/i.test(value));

  const alternateNames = Array.from(
    new Set(
      [settings.shortName, "Aharada Education", "अहाराडा डिफेंस अकादमी"].filter(Boolean),
    ),
  );

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["EducationalOrganization", "LocalBusiness"],
        "@id": `${url}/#organization`,
        name: settings.name,
        alternateName: alternateNames,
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
        address: parsePostalAddress(address),
        ...(fullAddress
          ? {
              hasMap: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                `${settings.name}, ${fullAddress}`,
              )}`,
            }
          : {}),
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
        inLanguage: ["en-IN", "hi-IN"],
        publisher: { "@id": `${url}/#organization` },
      },
    ],
  };
}

export function breadcrumbSchema(
  baseUrl: string,
  items: Array<{ name: string; path: string }>,
) {
  const cleanBase = baseUrl.replace(/\/$/, "");
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.path.startsWith("http") ? item.path : `${cleanBase}${item.path}`,
    })),
  };
}

export function articleSchema({
  baseUrl,
  path,
  type,
  title,
  description,
  datePublished,
  authorName,
  authorRole,
  image,
  section,
  wordCount,
}: {
  baseUrl: string;
  path: string;
  type: "BlogPosting" | "NewsArticle";
  title: string;
  description: string;
  datePublished?: string;
  authorName?: string;
  authorRole?: string;
  image?: string;
  section?: string;
  wordCount?: number;
}) {
  const cleanBase = baseUrl.replace(/\/$/, "");
  const pageUrl = `${cleanBase}${path}`;
  const imageUrl = image
    ? image.startsWith("http")
      ? image
      : `${cleanBase}${image}`
    : `${cleanBase}/images/brand/og.png`;

  return {
    "@context": "https://schema.org",
    "@type": type,
    "@id": `${pageUrl}#article`,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": pageUrl,
    },
    headline: title,
    description,
    image: imageUrl,
    ...(datePublished ? { datePublished, dateModified: datePublished } : {}),
    ...(section ? { articleSection: section } : {}),
    ...(wordCount && wordCount > 0 ? { wordCount } : {}),
    inLanguage: "en-IN",
    author: authorName
      ? {
          "@type": authorName.toLowerCase().includes("desk") ? "Organization" : "Person",
          name: authorName,
          ...(authorRole ? { jobTitle: authorRole } : {}),
        }
      : { "@id": `${cleanBase}/#organization` },
    publisher: { "@id": `${cleanBase}/#organization` },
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
