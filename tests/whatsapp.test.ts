import assert from "node:assert/strict";
import test from "node:test";
import {
  buildWhatsAppWebhookPayload,
  formatWhatsAppLeadText,
  normalizeWhatsAppNumber,
  notifyWhatsAppLead,
  whatsappChatHref,
} from "../lib/whatsapp/notify";

test("normalizeWhatsAppNumber prefixes 91 to 10-digit Indian numbers", () => {
  assert.equal(normalizeWhatsAppNumber("9876543210"), "919876543210");
  assert.equal(normalizeWhatsAppNumber("+91 98765-43210"), "919876543210");
  assert.equal(normalizeWhatsAppNumber(""), "");
});

test("whatsappChatHref builds a safe wa.me link with prefilled message", () => {
  const href = whatsappChatHref("9876543210", "Aarav", "UPSC NDA");
  assert.match(href, /^https:\/\/wa\.me\/919876543210\?text=/);
  assert.match(decodeURIComponent(href), /Aarav/);
  assert.match(decodeURIComponent(href), /UPSC NDA/);
  assert.equal(whatsappChatHref("", "Aarav"), "");
});

test("formatWhatsAppLeadText formats enquiry and admission alerts", () => {
  const enquiryText = formatWhatsAppLeadText({
    kind: "enquiry",
    studentName: "Rohan Verma",
    mobile: "9876543210",
    email: "rohan@example.com",
    dob: "2008-05-10",
    qualification: "10+2",
    exam: "UPSC NDA",
    program: "Officer Entry",
    message: "Looking for residential batch",
  });
  assert.match(enquiryText, /Rohan Verma/);
  assert.match(enquiryText, /UPSC NDA/);

  const admissionText = formatWhatsAppLeadText({
    kind: "admission",
    reference: "AB12CD34",
    fullName: "Priya Sharma",
    mobile: "9876500000",
    email: "priya@example.com",
    targetForce: "Air Force",
    targetEntry: "AFCAT",
    programTrack: "Officer Target",
  });
  assert.match(admissionText, /#AB12CD34/);
  assert.match(admissionText, /Priya Sharma/);
  assert.match(admissionText, /AFCAT/);
});

test("buildWhatsAppWebhookPayload includes flat Formspree-compatible fields and WhatsApp text", () => {
  const payload = buildWhatsAppWebhookPayload({
    kind: "enquiry",
    studentName: "Mukesh Pal",
    mobile: "8416982676",
    email: "mukesh@example.com",
    dob: "2004-09-20",
    qualification: "Graduate",
    exam: "SSC CPO",
    program: "Officer Entry Batch",
    message: "Want morning batch details",
  });

  assert.equal(payload.name, "Mukesh Pal");
  assert.equal(payload.mobile, "8416982676");
  assert.equal("exam" in payload ? payload.exam : undefined, "SSC CPO");
  assert.match(payload.whatsappLink, /^https:\/\/wa\.me\/918416982676\?text=/);
  assert.match(payload.text, /New Admission Enquiry/);
});

test("notifyWhatsAppLead returns skipped when no WhatsApp env is configured", async () => {
  const prevPhone = process.env.WHATSAPP_CALLMEBOT_PHONE;
  const prevKey = process.env.WHATSAPP_CALLMEBOT_APIKEY;
  const prevHook = process.env.WHATSAPP_WEBHOOK_URL;
  delete process.env.WHATSAPP_CALLMEBOT_PHONE;
  delete process.env.WHATSAPP_CALLMEBOT_APIKEY;
  delete process.env.WHATSAPP_WEBHOOK_URL;

  try {
    const result = await notifyWhatsAppLead({
      kind: "enquiry",
      studentName: "Rohan",
      mobile: "9876543210",
      email: "rohan@example.com",
      dob: "2008-01-01",
      qualification: "10+2",
      exam: "NDA",
      program: "Officer Entry",
    });
    assert.equal(result, "skipped");
  } finally {
    if (prevPhone !== undefined) process.env.WHATSAPP_CALLMEBOT_PHONE = prevPhone;
    if (prevKey !== undefined) process.env.WHATSAPP_CALLMEBOT_APIKEY = prevKey;
    if (prevHook !== undefined) process.env.WHATSAPP_WEBHOOK_URL = prevHook;
  }
});
