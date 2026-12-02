import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";
import { addEnquiry } from "@/lib/content/store";
import { notifyNewEnquiry, sendEnquiryConfirmationToStudent } from "@/lib/email/notify";
import { notifyWhatsAppLead } from "@/lib/whatsapp/notify";
import { enquiryLimiter, getClientIp, getRateLimitHeaders } from "@/lib/rate-limit";
import {
  isValidEmail,
  isValidPersonName,
  normalizeIndianMobile,
  sanitizeMultiline,
  sanitizeText,
  validateDob,
} from "@/lib/validation";

export const runtime = "nodejs";

type Payload = {
  studentName?: string;
  email?: string;
  mobile?: string;
  dob?: string;
  qualification?: string;
  exam?: string;
  program?: string;
  message?: string;
  /** DPDP Act 2023 consent, given by the affirmative checkbox on the form. */
  consent?: boolean;
  company?: string;
};

const MAX_BODY_BYTES = 16 * 1024;

export async function POST(request: Request) {
  const ip = getClientIp(request.headers);
  const limitResult = enquiryLimiter.limit(ip);
  const rateHeaders = getRateLimitHeaders(limitResult);

  if (!limitResult.success) {
    return NextResponse.json(
      { ok: false, error: "Too many enquiries from this connection. Please try again later." },
      { status: 429, headers: rateHeaders },
    );
  }

  if (!(request.headers.get("content-type") ?? "").toLowerCase().startsWith("application/json")) {
    return NextResponse.json(
      { ok: false, error: "Expected a JSON request body." },
      { status: 415, headers: rateHeaders },
    );
  }

  const declaredLength = Number(request.headers.get("content-length") ?? "0");
  if (Number.isFinite(declaredLength) && declaredLength > MAX_BODY_BYTES) {
    return NextResponse.json(
      { ok: false, error: "Request body too large." },
      { status: 413, headers: rateHeaders },
    );
  }

  let rawBody: string;
  try {
    rawBody = await request.text();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request body." },
      { status: 400, headers: rateHeaders },
    );
  }

  if (Buffer.byteLength(rawBody, "utf8") > MAX_BODY_BYTES) {
    return NextResponse.json(
      { ok: false, error: "Request body too large." },
      { status: 413, headers: rateHeaders },
    );
  }

  let payload: Payload;
  try {
    payload = JSON.parse(rawBody) as Payload;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request body." },
      { status: 400, headers: rateHeaders },
    );
  }

  // Honeypot: silently accept obvious bot submissions.
  if (sanitizeText(payload.company, 100)) {
    return NextResponse.json({ ok: true, delivered: false }, { headers: rateHeaders });
  }

  const studentName = sanitizeText(payload.studentName, 120);
  const email = sanitizeText(payload.email, 160).toLowerCase();
  const rawMobile = sanitizeText(payload.mobile, 25);
  const normalizedMobile = normalizeIndianMobile(rawMobile);
  const dob = sanitizeText(payload.dob, 25);
  const qualification = sanitizeText(payload.qualification, 80);
  const exam = sanitizeText(payload.exam, 120);
  const program = sanitizeText(payload.program, 120);
  const message = sanitizeMultiline(payload.message, 600);

  const errors: string[] = [];
  if (!isValidPersonName(studentName, 2, 120)) errors.push("studentName");
  if (!isValidEmail(email)) errors.push("email");
  if (!normalizedMobile) errors.push("mobile");
  
  const dobCheck = validateDob(dob, 5, 55);
  if (!dobCheck.valid) errors.push("dob");
  
  if (!qualification) errors.push("qualification");
  if (!exam) errors.push("exam");
  if (!program) errors.push("program");
  if (payload.consent !== true) errors.push("consent");

  if (errors.length) {
    return NextResponse.json(
      { ok: false, error: "Some required details are missing or invalid.", fields: errors },
      { status: 422, headers: rateHeaders },
    );
  }

  // Every valid enquiry is written to the academy inbox first, so it survives
  // even when no delivery webhook is configured.
  let stored = false;
  try {
    await addEnquiry({
      studentName,
      email,
      mobile: normalizedMobile!,
      dob,
      qualification,
      exam,
      program,
      message,
      consent: true,
    });
    stored = true;
    revalidatePath("/admin/enquiries");
    revalidatePath("/admin");
  } catch (error) {
    console.error("Enquiry could not be stored", error);
    stored = false;
  }

  // The academy and student are emailed (via SMTP) and academy WhatsApp is notified
  // in parallel. A delivery failure never blocks the stored inbox record.
  const [emailed, studentEmailed, whatsapp] = stored
    ? await Promise.all([
        notifyNewEnquiry({
          studentName,
          email,
          mobile: normalizedMobile!,
          dob,
          qualification,
          exam,
          program,
          message,
        }),
        sendEnquiryConfirmationToStudent({
          studentName,
          email,
          mobile: normalizedMobile!,
          qualification,
          exam,
          program,
        }),
        notifyWhatsAppLead({
          kind: "enquiry",
          studentName,
          email,
          mobile: normalizedMobile!,
          dob,
          qualification,
          exam,
          program,
          message,
        }),
      ])
    : (["skipped", "skipped", "skipped"] as const);

  const webhook = process.env.ENQUIRY_WEBHOOK_URL;

  if (!webhook) {
    if (!stored) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "The enquiry inbox could not be written on this deployment. Please email the admissions office directly.",
        },
        { status: 503, headers: rateHeaders },
      );
    }
    return NextResponse.json(
      {
        ok: true,
        delivered: false,
        stored: true,
        emailed: emailed === "sent",
        studentEmailed: studentEmailed === "sent",
        whatsapp: whatsapp === "sent",
      },
      { headers: rateHeaders },
    );
  }

  try {
    const response = await fetch(webhook, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        source: "aharada-defence-academy",
        receivedAt: new Date().toISOString(),
        studentName,
        email,
        mobile: normalizedMobile!,
        dob,
        qualification,
        exam,
        program,
        message,
        consent: true,
        consentAt: new Date().toISOString(),
      }),
    });

    if (!response.ok) {
      return NextResponse.json(
        { ok: false, error: "The enquiry service rejected the submission. Please try again." },
        { status: 502, headers: rateHeaders },
      );
    }

    return NextResponse.json(
      { ok: true, delivered: true, stored, emailed: emailed === "sent" },
      { headers: rateHeaders },
    );
  } catch {
    return NextResponse.json(
      { ok: false, error: "The enquiry service is unreachable. Please try again." },
      { status: 502, headers: rateHeaders },
    );
  }
}
