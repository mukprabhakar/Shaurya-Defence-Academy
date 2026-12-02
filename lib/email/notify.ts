import "server-only";
import nodemailer from "nodemailer";
import { site } from "@/lib/site";
import { isValidEmail } from "@/lib/validation";

/**
 * Internal notification email.
 *
 * Two transports are supported and the first configured one wins:
 *
 *   SMTP_HOST / SMTP_PORT / SMTP_SECURE / SMTP_USER / SMTP_PASS
 *     Any mailbox — the academy's Hostinger or GoDaddy mail account works.
 *
 *   RESEND_API_KEY
 *     HTTPS API, no mailbox required.
 *
 * Recipients come from ENQUIRY_NOTIFY_EMAIL (comma separated) and fall back to
 * ADMIN_EMAIL. With no transport or no recipient the notification is skipped:
 * the enquiry is still stored in the admin inbox and the submission succeeds.
 */

export type NotificationResult = "sent" | "skipped" | "failed";

type Outgoing = {
  subject: string;
  text: string;
  html: string;
  replyTo?: string;
};

const MAX_LIST = 5;

const escapeHtml = (value: string) =>
  value.replace(
    /[&<>"']/g,
    (char) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char] ?? char,
  );

const clean = (value: string | undefined) => (value ?? "").trim();

export function notificationRecipients(): string[] {
  const configured = clean(process.env.ENQUIRY_NOTIFY_EMAIL) || clean(process.env.ADMIN_EMAIL);
  return configured
    .split(",")
    .map((item) => item.trim())
    .filter((item) => item.includes("@"))
    .slice(0, MAX_LIST);
}

export function notificationFrom(): string {
  const explicit = clean(process.env.MAIL_FROM);
  if (explicit) return explicit;

  const smtpUser = clean(process.env.SMTP_USER);
  if (smtpUser) return `Aharada Defence Academy <${smtpUser}>`;

  return "Aharada Defence Academy <onboarding@resend.dev>";
}

function transportConfigured() {
  return Boolean(clean(process.env.SMTP_HOST) || clean(process.env.RESEND_API_KEY));
}

let warned = false;

async function deliver(mail: Outgoing, explicitRecipients?: string[]): Promise<NotificationResult> {
  const to = explicitRecipients ?? notificationRecipients();
  if (!to.length || !transportConfigured()) {
    if (!explicitRecipients && !warned) {
      warned = true;
      console.info(
        "Enquiry email notifications are not configured. Set SMTP_HOST + SMTP_USER + SMTP_PASS (or RESEND_API_KEY) and ENQUIRY_NOTIFY_EMAIL to turn them on. Enquiries are still saved in the admin inbox.",
      );
    }
    return "skipped";
  }

  const from = notificationFrom();
  const smtpHost = clean(process.env.SMTP_HOST);

  try {
    if (smtpHost) {
      const port = Number(clean(process.env.SMTP_PORT) || "587");
      const transporter = nodemailer.createTransport({
        host: smtpHost,
        port: Number.isFinite(port) ? port : 587,
        secure: clean(process.env.SMTP_SECURE) === "true" || port === 465,
        auth: clean(process.env.SMTP_USER)
          ? { user: clean(process.env.SMTP_USER), pass: process.env.SMTP_PASS ?? "" }
          : undefined,
        connectionTimeout: 8_000,
        greetingTimeout: 8_000,
        socketTimeout: 12_000,
      });

      await transporter.sendMail({
        from,
        to: to.join(", "),
        subject: mail.subject,
        text: mail.text,
        html: mail.html,
        replyTo: mail.replyTo,
      });
      return "sent";
    }

    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${clean(process.env.RESEND_API_KEY)}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to,
        subject: mail.subject,
        text: mail.text,
        html: mail.html,
        reply_to: mail.replyTo,
      }),
      signal: AbortSignal.timeout(10_000),
    });

    if (!response.ok) {
      console.error("Enquiry notification email rejected by provider", response.status);
      return "failed";
    }
    return "sent";
  } catch (error) {
    console.error("Enquiry notification email could not be sent", error);
    return "failed";
  }
}

/** A labelled table for the HTML part of the notification. */
function rows(entries: Array<[string, string]>) {
  return entries
    .filter(([, value]) => Boolean(value))
    .map(
      ([label, value]) =>
        `<tr><td style="padding:6px 12px 6px 0;color:#737B70;font:12px Arial,sans-serif;vertical-align:top;white-space:nowrap">${escapeHtml(
          label,
        )}</td><td style="padding:6px 0;color:#142B1E;font:13px Arial,sans-serif">${escapeHtml(
          value,
        )}</td></tr>`,
    )
    .join("");
}

function layout(heading: string, intro: string, table: string, footnote: string) {
  return `<!doctype html><html><body style="margin:0;background:#F4F6F2;padding:24px">
  <div style="max-width:600px;margin:0 auto;background:#ffffff;border:1px solid #e2e6dd;border-radius:12px;overflow:hidden">
    <div style="background:#142B1E;padding:18px 22px">
      <p style="margin:0;color:#ffffff;font:600 14px Arial,sans-serif;letter-spacing:0.12em;text-transform:uppercase">Aharada Defence Academy</p>
      <p style="margin:6px 0 0;color:#ffffff99;font:11px Arial,sans-serif;letter-spacing:0.18em;text-transform:uppercase">${escapeHtml(
        heading,
      )}</p>
    </div>
    <div style="padding:22px">
      <p style="margin:0 0 16px;color:#142B1E;font:14px Arial,sans-serif;line-height:1.5">${escapeHtml(
        intro,
      )}</p>
      <table style="border-collapse:collapse;width:100%">${table}</table>
      <p style="margin:18px 0 0;color:#737B70;font:11.5px Arial,sans-serif;line-height:1.6">${escapeHtml(
        footnote,
      )}</p>
    </div>
  </div>
</body></html>`;
}

function plainText(entries: Array<[string, string]>, footnote: string) {
  return [
    ...entries.filter(([, value]) => Boolean(value)).map(([label, value]) => `${label}: ${value}`),
    "",
    footnote,
  ].join("\n");
}

/** Notification for the short admission enquiry form. */
export async function notifyNewEnquiry(input: {
  studentName: string;
  email: string;
  mobile: string;
  dob: string;
  qualification: string;
  exam: string;
  program: string;
  message: string;
}): Promise<NotificationResult> {
  const entries: Array<[string, string]> = [
    ["Candidate", input.studentName],
    ["Email", input.email],
    ["Mobile", input.mobile],
    ["Date of birth", input.dob],
    ["Qualification", input.qualification],
    ["Target examination", input.exam],
    ["Program", input.program],
    ["Message", input.message],
  ];

  const footnote =
    "The full enquiry is saved in the admin panel: /admin/enquiries. Reply to this email to answer the candidate directly.";

  return deliver({
    subject: `New enquiry — ${input.studentName} · ${input.exam}`,
    replyTo: input.email,
    text: plainText(entries, footnote),
    html: layout("New admission enquiry", "A candidate submitted the admission enquiry form.", rows(entries), footnote),
  });
}

/** Notification for the long student admission & pre-medical form. */
export async function notifyNewAdmission(input: {
  fullName: string;
  email: string;
  mobile: string;
  targetForce: string;
  targetEntry: string;
  programTrack: string;
  reference: string;
  data: Record<string, string>;
}): Promise<NotificationResult> {
  const aadhaar = input.data.aadhaar ?? "";
  const maskedAadhaar = aadhaar ? `XXXX XXXX ${aadhaar.replace(/\s/g, "").slice(-4)}` : "";

  const entries: Array<[string, string]> = [
    ["Reference", input.reference],
    ["Candidate", input.fullName],
    ["Email", input.email],
    ["Mobile", input.mobile],
    ["Target force", input.targetForce],
    ["Entry level", input.targetEntry],
    ["Program track", input.programTrack],
    ["Date of birth", input.data.dob ?? ""],
    ["Gender", input.data.gender ?? ""],
    ["Category", input.data.category ?? ""],
    ["State", input.data.state ?? input.data.domicileState ?? ""],
    ["Class 12", [input.data.class12Board, input.data.class12Percent].filter(Boolean).join(" · ")],
    ["Aadhaar", maskedAadhaar],
  ];

  const footnote =
    "The full form, including the address, guardian and education sections, is saved in the admin panel: /admin/admissions. Section 4 (medical screening) stays with the academy medical cell.";

  return deliver({
    subject: `New admission form — ${input.fullName} (${input.reference})`,
    replyTo: input.email,
    text: plainText(entries, footnote),
    html: layout("New admission form", "A candidate submitted the student admission & pre-medical form.", rows(entries), footnote),
  });
}

/** Acknowledgement email sent directly to the student after submitting /admission enquiry. */
export async function sendEnquiryConfirmationToStudent(input: {
  studentName: string;
  email: string;
  mobile: string;
  qualification: string;
  exam: string;
  program: string;
}): Promise<NotificationResult> {
  if (!isValidEmail(input.email)) return "skipped";

  const replyAddress = notificationRecipients()[0] || site.email;
  const entries: Array<[string, string]> = [
    ["Student", input.studentName],
    ["Mobile", input.mobile],
    ["Qualification", input.qualification],
    ["Target examination", input.exam],
    ["Preferred program", input.program],
    ["Admissions phone", `${site.phone} / ${site.landline}`],
    ["Admissions email", site.email],
  ];

  const intro = `Dear ${input.studentName}, thank you for contacting ${site.name}. We have received your admission enquiry. Our admissions office will review your target entry and reach out with batch timings, preliminary screening details, and required documents.`;
  const footnote =
    "Note: Submitting an enquiry is not an offer of admission. Always verify age, qualification, and physical standards against the latest official recruitment notification.";

  return deliver(
    {
      subject: `Enquiry received — ${site.name} (${input.exam})`,
      replyTo: replyAddress,
      text: `${intro}\n\n${plainText(entries, footnote)}`,
      html: layout("Enquiry confirmation", intro, rows(entries), footnote),
    },
    [input.email.trim()],
  );
}

/** Acknowledgement email sent directly to the student after submitting /admission-form. */
export async function sendAdmissionConfirmationToStudent(input: {
  fullName: string;
  email: string;
  mobile: string;
  targetForce: string;
  targetEntry: string;
  programTrack: string;
  reference: string;
}): Promise<NotificationResult> {
  if (!isValidEmail(input.email)) return "skipped";

  const replyAddress = notificationRecipients()[0] || site.email;
  const entries: Array<[string, string]> = [
    ["Reference ID", input.reference],
    ["Candidate", input.fullName],
    ["Mobile", input.mobile],
    ["Target force", input.targetForce],
    ["Entry level", input.targetEntry],
    ["Program track", input.programTrack],
    ["Admissions phone", `${site.phone} / ${site.landline}`],
    ["Admissions email", site.email],
  ];

  const intro = `Dear ${input.fullName}, your student admission and pre-medical application (${input.reference}) has been recorded with ${site.name}. Please keep this reference number for document verification and preliminary physical screening at the academy.`;
  const footnote =
    "Please carry original academic marksheets, photo ID, and photographs at reporting. Preliminary screening at the academy is guidance only and not an official medical certification.";

  return deliver(
    {
      subject: `Application received (${input.reference}) — ${site.name}`,
      replyTo: replyAddress,
      text: `${intro}\n\n${plainText(entries, footnote)}`,
      html: layout("Application confirmation", intro, rows(entries), footnote),
    },
    [input.email.trim()],
  );
}
