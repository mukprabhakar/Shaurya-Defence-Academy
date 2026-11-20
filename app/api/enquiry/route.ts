import { revalidateTag } from "next/cache";
import { NextResponse } from "next/server";
import { addEnquiry } from "@/lib/content/store";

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

const attempts = new Map<string, { count: number; reset: number }>();
const WINDOW = 10 * 60 * 1000;
const LIMIT = 5;
const MAX_BODY_BYTES = 16 * 1024;

const pruneAttempts = () => {
  const now = Date.now();
  attempts.forEach((record, key) => {
    if (now > record.reset) attempts.delete(key);
  });
  if (attempts.size > 10_000) attempts.clear();
};

const rateLimited = (key: string) => {
  pruneAttempts();
  const now = Date.now();
  const record = attempts.get(key);
  if (!record || now > record.reset) {
    attempts.set(key, { count: 1, reset: now + WINDOW });
    return false;
  }
  record.count += 1;
  return record.count > LIMIT;
};

  const clean = (value: unknown, max = 600) =>
  typeof value === "string"
    ? // Strip control characters, collapse whitespace, then cap the length.
      value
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
      { ok: false, error: "Too many enquiries from this connection. Please try again later." },
      { status: 429 },
    );
  }

  if (!(request.headers.get("content-type") ?? "").toLowerCase().startsWith("application/json")) {
    return NextResponse.json(
      { ok: false, error: "Expected a JSON request body." },
      { status: 415 },
    );
  }

  const declaredLength = Number(request.headers.get("content-length") ?? "0");
  if (Number.isFinite(declaredLength) && declaredLength > MAX_BODY_BYTES) {
    return NextResponse.json({ ok: false, error: "Request body too large." }, { status: 413 });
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

  let payload: Payload;
  try {
    payload = JSON.parse(rawBody) as Payload;
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request body." }, { status: 400 });
  }

  // Honeypot: silently accept obvious bot submissions.
  if (clean(payload.company)) {
    return NextResponse.json({ ok: true, delivered: false });
  }

  const studentName = clean(payload.studentName, 120);
  const email = clean(payload.email, 160);
  const mobile = clean(payload.mobile, 20);
  const dob = clean(payload.dob, 20);
  const qualification = clean(payload.qualification, 80);
  const exam = clean(payload.exam, 120);
  const program = clean(payload.program, 120);
  const message = clean(payload.message, 600);

  const errors: string[] = [];
  if (studentName.length < 2) errors.push("studentName");
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) errors.push("email");
  if (mobile.replace(/[^\d]/g, "").length < 10) errors.push("mobile");
  if (!dob) errors.push("dob");
  if (!qualification) errors.push("qualification");
  if (!exam) errors.push("exam");
  if (!program) errors.push("program");
  if (payload.consent !== true) errors.push("consent");

  if (errors.length) {
    return NextResponse.json(
      { ok: false, error: "Some required details are missing or invalid.", fields: errors },
      { status: 422 },
    );
  }

  // Every valid enquiry is written to the academy inbox first, so it survives
  // even when no delivery webhook is configured.
  let stored = false;
  try {
    await addEnquiry({
      studentName,
      email,
      mobile,
      dob,
      qualification,
      exam,
      program,
      message,
      consent: true,
    });
    stored = true;
    revalidateTag("content");
  } catch (error) {
    console.error("Enquiry could not be stored", error);
    stored = false;
  }

  const webhook = process.env.ENQUIRY_WEBHOOK_URL;

  if (!webhook) {
    if (!stored) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "The enquiry inbox could not be written on this deployment. Please email the admissions office directly.",
        },
        { status: 503 },
      );
    }
    return NextResponse.json({ ok: true, delivered: false, stored: true });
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
        mobile,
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
        { status: 502 },
      );
    }

    return NextResponse.json({ ok: true, delivered: true, stored });
  } catch {
    return NextResponse.json(
      { ok: false, error: "The enquiry service is unreachable. Please try again." },
      { status: 502 },
    );
  }
}
