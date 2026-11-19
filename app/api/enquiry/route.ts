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
  company?: string;
};

const attempts = new Map<string, { count: number; reset: number }>();
const WINDOW = 10 * 60 * 1000;
const LIMIT = 5;

const rateLimited = (key: string) => {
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
  typeof value === "string" ? value.trim().slice(0, max) : "";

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

  let payload: Payload;
  try {
    payload = (await request.json()) as Payload;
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
    });
    stored = true;
  } catch {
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
        source: "shaurya-defence-academy",
        receivedAt: new Date().toISOString(),
        studentName,
        email,
        mobile,
        dob,
        qualification,
        exam,
        program,
        message,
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
