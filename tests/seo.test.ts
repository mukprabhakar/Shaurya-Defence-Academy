import assert from "node:assert/strict";
import test from "node:test";
import { articleSchema, breadcrumbSchema, buildPageMetadata, jsonLd, siteSchema, twitterHandle } from "../lib/seo";

const settings = {
  name: "Aharada Defence Academy",
  shortName: "Aharada",
  description: "Defence preparation academy.",
  url: "https://aharadadefenceacademy.com/",
  email: "ada@aharadadefenceacademy.com",
  phone: "+91 89791 36222",
  addressLines: ["Meerut, Uttar Pradesh – 245206"],
  socialFacebook: "",
  socialLinkedin: "",
  socialInstagram: "",
  socialYoutube: "",
  socialTwitter: "",
};

const organization = (input: typeof settings) =>
  (siteSchema(input) as { "@graph": Array<Record<string, unknown>> })["@graph"][0];

test("jsonLd escapes characters that could break out of a script tag", () => {
  const serialised = jsonLd({ name: "</script><script>alert(1)</script>" });

  assert.equal(serialised.includes("</script>"), false);
  assert.equal(serialised.includes("<"), false);
  assert.equal(serialised.includes(">"), false);
});

test("siteSchema publishes published social profiles as sameAs", () => {
  const node = organization({
    ...settings,
    socialFacebook: "https://facebook.com/aharada",
    socialYoutube: "https://youtube.com/@aharada",
    // A non-URL value must never reach the structured data.
    socialTwitter: "javascript:alert(1)",
  });

  assert.deepEqual(node.sameAs, [
    "https://facebook.com/aharada",
    "https://youtube.com/@aharada",
  ]);
});

test("siteSchema omits sameAs when no profile is published", () => {
  const node = organization(settings);
  assert.equal("sameAs" in node, false);
});

test("twitterHandle derives an @handle from an X or Twitter profile URL", () => {
  assert.equal(twitterHandle("https://x.com/aharada"), "@aharada");
  assert.equal(twitterHandle("https://www.twitter.com/aharada_def/"), "@aharada_def");
  assert.equal(twitterHandle("https://facebook.com/aharada"), undefined);
  assert.equal(twitterHandle(""), undefined);
});

test("jsonLd round-trips to the same object", () => {
  const data = {
    "@context": "https://schema.org",
    name: "Aharada Defence Academy",
    offers: [{ price: "55000", currency: "INR" }],
  };

  assert.deepEqual(JSON.parse(jsonLd(data)), data);
});

test("siteSchema parses Meerut Uttar Pradesh PostalAddress and avoids stuffed alternateName", () => {
  const node = organization({
    ...settings,
    addressLines: ["Near Durga Mandir, Atrara", "Hapur-Kithore Marg", "Meerut, Uttar Pradesh – 245206"],
  });

  assert.deepEqual(node["@type"], ["EducationalOrganization", "LocalBusiness"]);
  assert.deepEqual(node.address, {
    "@type": "PostalAddress",
    streetAddress: "Near Durga Mandir, Atrara, Hapur-Kithore Marg, Meerut, Uttar Pradesh – 245206",
    addressLocality: "Meerut",
    addressRegion: "Uttar Pradesh",
    postalCode: "245206",
    addressCountry: "IN",
  });
  assert.equal((node.alternateName as string[]).includes("Best Defence Academy in Meerut"), false);
  assert.deepEqual(node.geo, {
    "@type": "GeoCoordinates",
    latitude: 28.8063194,
    longitude: 77.8043222,
  });
  assert.equal(node.hasMap, "https://www.google.com/maps/search/?api=1&query=28.8063194,77.8043222");
  assert.match(String(node.hasMap), /^https:\/\/www\.google\.com\/maps\/search\//);
});

test("articleSchema and breadcrumbSchema build valid JSON-LD", () => {
  const article = articleSchema({
    baseUrl: "https://aharadadefenceacademy.com/",
    path: "/blog/test-post",
    type: "BlogPosting",
    title: "Test Post",
    description: "Summary",
    datePublished: "2026-12-01",
    authorName: "Academy Editorial Desk",
    authorRole: "Admissions",
    wordCount: 450,
  });

  assert.equal(article["@type"], "BlogPosting");
  assert.equal(article.headline, "Test Post");
  assert.equal(article.image, "https://aharadadefenceacademy.com/images/brand/og.png");
  assert.deepEqual(article.publisher, { "@id": "https://aharadadefenceacademy.com/#organization" });

  const crumbs = breadcrumbSchema("https://aharadadefenceacademy.com/", [
    { name: "Home", path: "/" },
    { name: "Blog", path: "/blog" },
  ]);
  assert.equal(crumbs["@type"], "BreadcrumbList");
  assert.equal(crumbs.itemListElement.length, 2);
  assert.equal(crumbs.itemListElement[1].item, "https://aharadadefenceacademy.com/blog");
});

test("buildPageMetadata populates og:description, twitter card, and canonical url", () => {
  const meta = buildPageMetadata({
    title: "Fees, Batches & Scholarships",
    description: "Day-scholar and residential fee bands.",
    path: "/fees",
  });

  assert.equal(meta.title, "Fees, Batches & Scholarships");
  assert.equal(meta.description, "Day-scholar and residential fee bands.");
  assert.equal(meta.alternates?.canonical, "/fees");
  assert.equal(meta.openGraph?.title, "Fees, Batches & Scholarships | Aharada Defence Academy");
  assert.equal(meta.openGraph?.description, "Day-scholar and residential fee bands.");
  assert.equal(meta.twitter?.title, "Fees, Batches & Scholarships | Aharada Defence Academy");
  assert.equal(meta.twitter?.description, "Day-scholar and residential fee bands.");
});
