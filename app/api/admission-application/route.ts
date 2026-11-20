import { revalidateTag } from "next/cache";
import { NextResponse } from "next/server";
import { ADMISSION_FIELDS, REQUIRED_ADMISSION_FIELDS } from "@/lib/admission-form";
import { addAdmissionApplication } from "@/lib/content/store";

export const runtime = "nodejs";

const MAX_BODY_BYTES = 32 * 1024;
const WINDOW = 10 * 60 * 1000;
const LIMIT = 5;

const attempts = new Map<string, { count: number; reset: number }>();

const prune = () => {
  const now = Date.now();
  attempts.forEach((record, key) => {
    if (now > record.reset) attempts.delete(key);
  });
  if (attempts.size > 10_000) attempts.clear();
};

const rateLimited = (key: string) => {
  prune();
  const now = Date.now();
  const record = attempts.get(key);
  if (!record || now > record.reset) {
    attempts.set(key, { count: 1, reset: now + WINDOW });
    return false;
  }
  record.count += 1;
  return record.count > LIMIT;
};

const clean = (value: unknown, max = 300) =>
  typeof value === "string"
    ? value
        .replace(/[\u0000-\u001f\u007f]/g, " ")
        .replace(/\s+/g, " ")
        .trim()
        .slice(0, max)
    : "";

export async function POST(request: Request) {
  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    request.headers.get("x-real-ip") ??
    "local";

  if (rateLimited(ip)) {
    return NextResponse.json(
      { ok: false, error: "Too many submissions from this connection. Please try again later." },
      { status: 429 },
    );
  }

  if (!(request.headers.get("content-type") ?? "").toLowerCase().startsWith("application/json")) {
    return NextResponse.json({ ok: false, error: "Expected a JSON request body." }, { status: 415 });
  }

  let rawBody: string;
  try {
    rawBody = await request.text();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request body." }, { status: 400 });
  }

  if (Buffer.byteLength(rawBody, "utf8") > MAX_BODY_BYTES) {
    return NextResponse.json({ ok: false, error: "Request body too large." }, { status: 413 });
  }

  let payload: Record<string, unknown>;
  try {
    payload = JSON.parse(rawBody) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request body." }, { status: 400 });
  }

  // Honeypot: silently accept obvious bot submissions.
  if (clean(payload.company, 100)) {
    return NextResponse.json({ ok: true, stored: false });
  }

  const data: Record<string, string> = {};
  for (const field of ADMISSION_FIELDS) {
    const value = clean(payload[field.name], field.maxLength ?? 300);
    if (value) data[field.name] = value;
  }

  const errors: string[] = [];
  for (const name of REQUIRED_ADMISSION_FIELDS) {
    if (!data[name]) errors.push(name);
  }

  const email = data.email ?? "";
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) errors.push("email");

  const mobileDigits = (data.mobile ?? "").replace(/[^\d]/g, "").replace(/^91(?=\d{10}$)/, "");
  if (mobileDigits.length === 10) {
    data.mobile = mobileDigits;
  } else if (data.mobile) {
    errors.push("mobile");
  }

  if (data.pin && !/^\d{4,8}$/.test(data.pin)) errors.push("pin");
  if (data.dob) {
    const dob = new Date(data.dob);
    if (Number.isNaN(dob.getTime()) || dob > new Date()) errors.push("dob");
  }
  if (payload.consent !== true) errors.push("consent");

  if (errors.length) {
    return NextResponse.json(
      {
        ok: false,
        error: "Some required details are missing or invalid.",
        fields: [...new Set(errors)],
      },
      { status: 422 },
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

    revalidateTag("content");

    return NextResponse.json({
      ok: true,
      reference: id.slice(0, 8).toUpperCase(),
    });
  } catch (error) {
    console.error("Admission form could not be stored", error);
    return NextResponse.json(
      {
        ok: false,
        error:
          "The form could not be saved on this deployment. Please email the admissions office directly.",
      },
      { status: 503 },
    );
  }
}
