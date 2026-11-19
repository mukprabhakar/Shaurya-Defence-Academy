import assert from "node:assert/strict";
import test from "node:test";
import { jsonLd } from "../lib/seo";

test("jsonLd escapes characters that could break out of a script tag", () => {
  const serialised = jsonLd({ name: "</script><script>alert(1)</script>" });

  assert.equal(serialised.includes("</script>"), false);
  assert.equal(serialised.includes("<"), false);
  assert.equal(serialised.includes(">"), false);
});

test("jsonLd round-trips to the same object", () => {
  const data = {
    "@context": "https://schema.org",
    name: "Shaurya Defence Academy",
    offers: [{ price: "55000", currency: "INR" }],
  };

  assert.deepEqual(JSON.parse(jsonLd(data)), data);
});
