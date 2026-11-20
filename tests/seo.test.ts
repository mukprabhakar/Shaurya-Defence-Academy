import assert from "node:assert/strict";
import test from "node:test";
import { jsonLd, siteSchema, twitterHandle } from "../lib/seo";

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
