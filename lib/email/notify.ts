import "server-only";
import nodemailer from "nodemailer";
import { site } from "@/lib/site";
import { isValidEmail } from "@/lib/validation";
import {
  mailtoLink,
  renderEmailHtml,
  renderEmailText,
  telLink,
  type EmailRow,
} from "./templates";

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
  const baseUrl = site.url.replace(/\/$/, "");
  const rows: EmailRow[] = [
    { label: "Candidate", value: input.studentName },
    { label: "Email", value: input.email, href: mailtoLink(input.email) },
    { label: "Mobile", value: input.mobile, href: telLink(input.mobile) },
    { label: "Date of birth", value: input.dob },
    { label: "Qualification", value: input.qualification },
    { label: "Target examination", value: input.exam },
    { label: "Preferred program", value: input.program },
    { label: "Candidate message", value: input.message },
  ];

  const intro =
    "A prospective candidate has submitted an admission enquiry on the website. Review their target examination and contact them promptly for counselling.";
  const footnote =
    "Saved automatically in the Admin Enquiries Inbox. Replying to this email will respond directly to the candidate's address.";
  const actions = [
    { label: "Open Enquiries Inbox", href: `${baseUrl}/admin/enquiries`, primary: true },
  ];

  return deliver({
    subject: `New enquiry — ${input.studentName} · ${input.exam}`,
    replyTo: input.email,
    text: renderEmailText({
      eyebrow: "Admin Lead Alert",
      title: `New Admission Enquiry · ${input.studentName}`,
      intro,
      rows,
      footnote,
    }),
    html: renderEmailHtml({
      preheader: `New admission enquiry from ${input.studentName} for ${input.exam}`,
      eyebrow: "Admin Lead Alert",
      title: `New Admission Enquiry`,
      referenceBadge: input.exam,
      intro,
      rows,
      actions,
      footnote,
    }),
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
  const baseUrl = site.url.replace(/\/$/, "");
  const aadhaar = input.data.aadhaar ?? "";
  const maskedAadhaar = aadhaar ? `XXXX XXXX ${aadhaar.replace(/\s/g, "").slice(-4)}` : "";

  const rows: EmailRow[] = [
    { label: "Reference ID", value: input.reference },
    { label: "Candidate", value: input.fullName },
    { label: "Email", value: input.email, href: mailtoLink(input.email) },
    { label: "Mobile", value: input.mobile, href: telLink(input.mobile) },
    { label: "Target force", value: input.targetForce },
    { label: "Entry level", value: input.targetEntry },
    { label: "Program track", value: input.programTrack },
    { label: "Date of birth", value: input.data.dob ?? "" },
    { label: "Gender", value: input.data.gender ?? "" },
    { label: "Category", value: input.data.category ?? "" },
    { label: "State", value: input.data.state ?? input.data.domicileState ?? "" },
    {
      label: "Class 12",
      value: [input.data.class12Board, input.data.class12Percent].filter(Boolean).join(" · "),
    },
    { label: "Aadhaar", value: maskedAadhaar },
  ];

  const intro =
    "A candidate has submitted the complete Student Admission & Pre-Medical Application form. Verify eligibility documents and schedule preliminary ground & medical screening.";
  const footnote =
    "The full dossier (including guardian contact, address, academic marksheets, and medical screening notes) is stored in Admin → Admission Forms.";
  const actions = [
    { label: "Open Admission Forms", href: `${baseUrl}/admin/admissions`, primary: true },
  ];

  return deliver({
    subject: `New admission form — ${input.fullName} (${input.reference})`,
    replyTo: input.email,
    text: renderEmailText({
      eyebrow: "Admin Lead Alert",
      title: `New Admission Application · ${input.fullName}`,
      referenceBadge: `REF #${input.reference}`,
      intro,
      rows,
      footnote,
    }),
    html: renderEmailHtml({
      preheader: `New admission application #${input.reference} from ${input.fullName} (${input.targetForce})`,
      eyebrow: "Admin Lead Alert",
      title: "New Admission Application",
      referenceBadge: `REF #${input.reference}`,
      intro,
      rows,
      actions,
      footnote,
    }),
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

  const baseUrl = site.url.replace(/\/$/, "");
  const rows: EmailRow[] = [
    { label: "Candidate name", value: input.studentName },
    { label: "Registered mobile", value: input.mobile, href: telLink(input.mobile) },
    { label: "Qualification", value: input.qualification },
    { label: "Target examination", value: input.exam },
    { label: "Preferred program", value: input.program },
    {
      label: "Admissions helpline",
      value: `${site.phone}${site.landline ? ` / ${site.landline}` : ""}`,
      href: site.phoneHref,
    },
    { label: "Admissions email", value: site.email, href: mailtoLink(site.email) },
  ];

  const intro = `Dear ${input.studentName}, thank you for contacting ${site.name}. Your admission enquiry has been received by our admissions office. We verify every candidate's age window, educational stream, and service physical standards before recommending a batch.`;
  const nextSteps = [
    "Counsellor review: Our admissions team will verify eligibility for your target examination and call you shortly.",
    "Counselling & screening: Visit the Meerut campus with academic records for preliminary height, vision, and fitness assessment.",
    "Batch confirmation: Syllabus plan, daily timetable, and fee structure are finalised transparently before enrolment.",
  ];
  const actions = [
    { label: "Check Eligibility", href: `${baseUrl}/eligibility-calculator`, primary: true },
    { label: "Campus Location (Map)", href: `${baseUrl}/admission#campus-map` },
  ];
  const footnote =
    "Note: Submitting an enquiry is not an offer of admission. Eligibility, physical standards, and vacancies are governed by the latest official recruitment notification.";

  return deliver(
    {
      subject: `Enquiry received — ${site.name} (${input.exam})`,
      replyTo: site.email,
      text: renderEmailText({
        eyebrow: "Enquiry Confirmation",
        title: `Thank you, ${input.studentName}`,
        referenceBadge: input.exam,
        intro,
        rows,
        nextStepsTitle: "What happens next",
        nextSteps,
        footnote,
      }),
      html: renderEmailHtml({
        preheader: `Thank you ${input.studentName} — your admission enquiry for ${input.exam} at ${site.name} has been received.`,
        eyebrow: "Enquiry Confirmation",
        title: "Admission Enquiry Received",
        referenceBadge: input.exam,
        intro,
        rows,
        nextStepsTitle: "What happens next",
        nextSteps,
        actions,
        footnote,
      }),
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

  const baseUrl = site.url.replace(/\/$/, "");
  const rows: EmailRow[] = [
    { label: "Application reference", value: `#${input.reference}` },
    { label: "Candidate name", value: input.fullName },
    { label: "Registered mobile", value: input.mobile, href: telLink(input.mobile) },
    { label: "Target force", value: input.targetForce },
    { label: "Entry level", value: input.targetEntry },
    { label: "Program track", value: input.programTrack },
    {
      label: "Admissions helpline",
      value: `${site.phone}${site.landline ? ` / ${site.landline}` : ""}`,
      href: site.phoneHref,
    },
    { label: "Admissions email", value: site.email, href: mailtoLink(site.email) },
  ];

  const intro = `Dear ${input.fullName}, your Student Admission & Pre-Medical Application has been officially recorded with ${site.name}. Please preserve your Reference ID (#${input.reference}) for document verification and baseline screening at the campus.`;
  const nextSteps = [
    "Keep originals ready: Class 10 & 12 marksheets, Aadhaar / photo ID, and 2 passport-size photographs.",
    "Reporting & screening: Complete preliminary physical and visual screening with our academy staff before batch allocation.",
    "Need assistance? Reply to this email or call our Meerut admissions desk directly.",
  ];
  const actions = [
    { label: "View Fee & Batch Schedule", href: `${baseUrl}/fees`, primary: true },
    { label: "Campus Location (Map)", href: `${baseUrl}/admission#campus-map` },
  ];
  const footnote =
    "Pre-admission screening at the academy is preliminary guidance only and does not constitute an official military/medical fitness certification.";

  return deliver(
    {
      subject: `Application received (#${input.reference}) — ${site.name}`,
      replyTo: site.email,
      text: renderEmailText({
        eyebrow: "Application Confirmation",
        title: `Application Recorded`,
        referenceBadge: `REF #${input.reference}`,
        intro,
        rows,
        nextStepsTitle: "Reporting checklist",
        nextSteps,
        footnote,
      }),
      html: renderEmailHtml({
        preheader: `Application #${input.reference} recorded with ${site.name}. Keep this reference for campus reporting.`,
        eyebrow: "Application Confirmation",
        title: "Admission Application Recorded",
        referenceBadge: `REF #${input.reference}`,
        intro,
        rows,
        nextStepsTitle: "Reporting checklist",
        nextSteps,
        actions,
        footnote,
      }),
    },
    [input.email.trim()],
  );
}
