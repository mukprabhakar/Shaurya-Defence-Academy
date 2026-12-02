import assert from "node:assert/strict";
import test from "node:test";
import { mailtoLink, renderEmailHtml, renderEmailText, telLink } from "../lib/email/templates";

test("renderEmailHtml includes branded logo, escaped inputs, actions, and campus footer", () => {
  const html = renderEmailHtml({
    preheader: "Enquiry received",
    eyebrow: "Enquiry Confirmation",
    title: "Admission Enquiry Received",
    referenceBadge: "SSC CPO",
    intro: "Hello <script>alert(1)</script> Candidate",
    rows: [
      { label: "Candidate", value: "Mukesh Pal" },
      { label: "Mobile", value: "8416982676", href: telLink("8416982676") },
      { label: "Email", value: "mukesh@example.com", href: mailtoLink("mukesh@example.com") },
      { label: "Unsafe", value: "Test", href: "javascript:alert(1)" },
    ],
    nextStepsTitle: "What happens next",
    nextSteps: ["Counsellor call", "Document review"],
    actions: [
      { label: "Check Eligibility", href: "https://aharadadefenceacademy.com/eligibility-calculator", primary: true },
    ],
    footnote: "Note text",
  });

  assert.match(html, /https:\/\/aharadadefenceacademy\.com\/images\/brand\/navbar-logo\.png/);
  assert.match(html, /Mukesh Pal/);
  assert.match(html, /tel:8416982676/);
  assert.match(html, /mailto:mukesh%40example\.com/);
  assert.equal(html.includes("<script>"), false);
  assert.equal(html.includes("javascript:alert"), false);
  assert.match(html, /28\.8063194,77\.8043222/);
});

test("renderEmailText formats clean plain text email", () => {
  const text = renderEmailText({
    eyebrow: "Admin Lead Alert",
    title: "New Admission Enquiry",
    referenceBadge: "REF #AB12CD34",
    intro: "A candidate submitted an enquiry.",
    rows: [
      { label: "Candidate", value: "Mukesh Pal" },
      { label: "Empty", value: "" },
    ],
    nextSteps: ["Call candidate"],
    footnote: "Stored in Admin.",
  });

  assert.match(text, /AHARADA DEFENCE ACADEMY — ADMIN LEAD ALERT/);
  assert.match(text, /REF #AB12CD34/);
  assert.match(text, /Candidate: Mukesh Pal/);
  assert.equal(text.includes("Empty:"), false);
  assert.match(text, /- Call candidate/);
});
