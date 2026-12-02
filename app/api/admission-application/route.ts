import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";
import { ADMISSION_FIELDS, REQUIRED_ADMISSION_FIELDS } from "@/lib/admission-form";
import { addAdmissionApplication } from "@/lib/content/store";
import { notifyNewAdmission, sendAdmissionConfirmationToStudent } from "@/lib/email/notify";
import { notifyWhatsAppLead } from "@/lib/whatsapp/notify";
import { admissionLimiter, getClientIp, getRateLimitHeaders } from "@/lib/rate-limit";
import {
  isValidAadhaar,
  isValidEmail,
  isValidPersonName,
  isValidPin,
  normalizeIndianMobile,
  sanitizeMultiline,
  sanitizeText,
  validateDob,
} from "@/lib/validation";

export const runtime = "nodejs";

const MAX_BODY_BYTES = 32 * 1024;

export async function POST(request: Request) {
  const ip = getClientIp(request.headers);
  const limitResult = admissionLimiter.limit(ip);
  const rateHeaders = getRateLimitHeaders(limitResult);

  if (!limitResult.success) {
    return NextResponse.json(
      { ok: false, error: "Too many submissions from this connection. Please try again later." },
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

  let payload: Record<string, unknown>;
  try {
    payload = JSON.parse(rawBody) as Record<string, unknown>;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request body." },
      { status: 400, headers: rateHeaders },
    );
  }

  // Honeypot: silently accept obvious bot submissions.
  if (sanitizeText(payload.company, 100)) {
    return NextResponse.json({ ok: true, stored: false }, { headers: rateHeaders });
  }

  const data: Record<string, string> = {};
  for (const field of ADMISSION_FIELDS) {
    const raw = payload[field.name];
    const max = field.maxLength ?? 300;
    const value = field.type === "textarea" ? sanitizeMultiline(raw, max) : sanitizeText(raw, max);

    // If select field has defined options, reject values not in the allowed options list
    if (value && field.options && !field.options.includes(value)) {
      continue;
    }

    if (value) data[field.name] = value;
  }

  const errors: string[] = [];
  for (const name of REQUIRED_ADMISSION_FIELDS) {
    if (!data[name]) errors.push(name);
  }

  if (data.fullName && !isValidPersonName(data.fullName, 2, 120)) {
    errors.push("fullName");
  }

  const email = (data.email ?? "").toLowerCase();
  if (email && !isValidEmail(email)) {
    errors.push("email");
  } else if (email) {
    data.email = email;
  }

  if (data.mobile) {
    const norm = normalizeIndianMobile(data.mobile);
    if (!norm) {
      errors.push("mobile");
    } else {
      data.mobile = norm;
    }
  }

  if (data.parentMobile) {
    const normParent = normalizeIndianMobile(data.parentMobile);
    if (!normParent) {
      errors.push("parentMobile");
    } else {
      data.parentMobile = normParent;
    }
  }

  if (data.pin && !isValidPin(data.pin)) {
    errors.push("pin");
  }

  if (data.aadhaar && !isValidAadhaar(data.aadhaar)) {
    errors.push("aadhaar");
  }

  if (data.dob) {
    const dobCheck = validateDob(data.dob, 5, 55);
    if (!dobCheck.valid) errors.push("dob");
  }

  if (payload.consent !== true) errors.push("consent");

  if (errors.length) {
    return NextResponse.json(
      {
        ok: false,
        error: "Some required details are missing or invalid.",
        fields: [...new Set(errors)],
      },
      { status: 422, headers: rateHeaders },
    );
  }

  try {
    const id = await addAdmissionApplication({
      fullName: data.fullName,
      email,
      mobile: data.mobile,
      targetForce: data.targetForce,
      targetEntry: data.targetEntry,
      programTrack: data.programTrack,
      data,
    });

    revalidatePath("/admin/admissions");
    revalidatePath("/admin");

    const reference = id.slice(0, 8).toUpperCase();

    // Best-effort notifications (academy SMTP + student confirmation + WhatsApp): the stored record is the source of truth.
    const [emailed, studentEmailed, whatsapp] = await Promise.all([
      notifyNewAdmission({
        fullName: data.fullName,
        email,
        mobile: data.mobile,
        targetForce: data.targetForce,
        targetEntry: data.targetEntry,
        programTrack: data.programTrack,
        reference,
        data,
      }),
      sendAdmissionConfirmationToStudent({
        fullName: data.fullName,
        email,
        mobile: data.mobile,
        targetForce: data.targetForce,
        targetEntry: data.targetEntry,
        programTrack: data.programTrack,
        reference,
      }),
      notifyWhatsAppLead({
        kind: "admission",
        reference,
        fullName: data.fullName,
        email,
        mobile: data.mobile,
        targetForce: data.targetForce,
        targetEntry: data.targetEntry,
        programTrack: data.programTrack,
      }),
    ]);

    return NextResponse.json(
      {
        ok: true,
        reference,
        emailed: emailed === "sent",
        studentEmailed: studentEmailed === "sent",
        whatsapp: whatsapp === "sent",
      },
      { headers: rateHeaders },
    );
  } catch (error) {
    console.error("Admission form could not be stored", error);
    return NextResponse.json(
      {
        ok: false,
        error:
          "The form could not be saved on this deployment. Please email the admissions office directly.",
      },
      { status: 503, headers: rateHeaders },
    );
  }
}
