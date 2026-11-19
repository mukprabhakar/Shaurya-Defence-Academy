import assert from "node:assert/strict";
import test from "node:test";
import { ageInYears, criteria, evaluate } from "../lib/eligibility";
import { defaults } from "../lib/content/defaults";

const on = new Date("2025-05-10T00:00:00Z");

const near = (value: number | null, expected: number) =>
  assert.ok(value !== null && Math.abs(value - expected) < 0.01, `${value} ≈ ${expected}`);

test("ageInYears counts completed years, not calendar year difference", () => {
  near(ageInYears("2008-05-10", on), 17);

  const dayBefore = ageInYears("2008-05-11", on);
  assert.ok(dayBefore !== null && dayBefore > 16.9 && dayBefore < 17);

  assert.equal(ageInYears("not-a-date", on), null);
  assert.equal(ageInYears("2030-01-01", on), null);
});

test("every eligibility criterion points at a published examination", () => {
  const slugs = new Set(defaults.exams.map((exam) => exam.slug));

  for (const criterion of criteria) {
    assert.ok(slugs.has(criterion.slug), `missing examination: ${criterion.slug}`);
    assert.ok(criterion.minAge <= criterion.maxAge);
  }
});

test("evaluate returns a verdict for each criterion", () => {
  const results = evaluate(
    { dob: "2007-01-01", level: "class12", stream: "pcm", gender: "male", height: 170 },
    defaults.exams,
    on,
  );

  assert.equal(results.length, criteria.length);
  for (const result of results) {
    assert.ok(["eligible", "verify", "ineligible"].includes(result.status));
    assert.ok(result.checks.length > 0);
  }

  // An 18-year-old, 170 cm, PCM candidate with Class 12 must at least be
  // eligible or pending verification for NDA.
  const nda = results.find((result) => result.exam.slug === "upsc-nda");
  assert.ok(nda, "NDA result missing");
  assert.notEqual(nda.status, "ineligible");
});

test("a candidate below every minimum age is not marked eligible", () => {
  const results = evaluate(
    { dob: "2020-01-01", level: "school", stream: "not-sure", gender: "male", height: 120 },
    defaults.exams,
    on,
  );

  assert.equal(results.every((result) => result.status !== "eligible"), true);
});
