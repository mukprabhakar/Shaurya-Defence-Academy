import { isValidHttpUrl } from "@/lib/validation";

/**
 * Free WhatsApp lead notification helpers.
 *
 * Supports two free, zero-WhatsApp-Business-API delivery options:
 *   1. CallMeBot Free WhatsApp API (WHATSAPP_CALLMEBOT_PHONE + WHATSAPP_CALLMEBOT_APIKEY)
 *      — sends instant WhatsApp alerts directly to your academy phone number.
 *   2. Generic WhatsApp / Automation Webhook (WHATSAPP_WEBHOOK_URL)
 *      — forwards structured JSON + formatted text to Make.com, n8n, Pabbly,
 *        Formspree, or any free WhatsApp relay webhook.
 *
 * Notifications run best-effort with a short timeout so a third-party outage
 * never blocks saving a lead to the dashboard or sending the SMTP email.
 */

export type WhatsAppLeadInput =
  | {
      kind: "enquiry";
      studentName: string;
      mobile: string;
      email: string;
      dob: string;
      qualification: string;
      exam: string;
      program: string;
      message?: string;
    }
  | {
      kind: "admission";
      reference: string;
      fullName: string;
      mobile: string;
      email: string;
      targetForce: string;
      targetEntry: string;
      programTrack: string;
    };

export type WhatsAppResult = "sent" | "skipped" | "failed";

const clean = (value: string | undefined) => (value ?? "").trim();

/** Formats a 10-digit Indian mobile or international digits into `91...` for wa.me links. */
export function normalizeWhatsAppNumber(mobile: string): string {
  const digits = (mobile ?? "").replace(/[^\d]/g, "");
  if (digits.length === 10 && /^[6-9]\d{9}$/.test(digits)) return `91${digits}`;
  return digits;
}

/** Builds a 1-click `https://wa.me/...` link with a pre-filled greeting for admin follow-up. */
export function whatsappChatHref(mobile: string, candidateName: string, subject?: string): string {
  const number = normalizeWhatsAppNumber(mobile);
  if (!number) return "";
  const topic = subject ? ` regarding ${subject}` : "";
  const text = `Jai Hind ${candidateName}, this is Aharada Defence Academy admissions desk${topic}. How can we assist you?`;
  return `https://wa.me/${number}?text=${encodeURIComponent(text)}`;
}

/** Formats a concise, readable WhatsApp alert message for a new lead. */
export function formatWhatsAppLeadText(lead: WhatsAppLeadInput): string {
  if (lead.kind === "enquiry") {
    return [
      "*New Admission Enquiry — Aharada Defence Academy*",
      `Name: ${lead.studentName}`,
      `Mobile: ${lead.mobile}`,
      `Email: ${lead.email}`,
      `Exam: ${lead.exam}`,
      `Program: ${lead.program}`,
      `Qualification: ${lead.qualification}`,
      `DOB: ${lead.dob}`,
      ...(lead.message ? [`Note: ${lead.message.slice(0, 240)}`] : []),
    ].join("\n");
  }

  return [
    `*New Admission Form (#${lead.reference}) — Aharada Defence Academy*`,
    `Candidate: ${lead.fullName}`,
    `Mobile: ${lead.mobile}`,
    `Email: ${lead.email}`,
    `Force: ${lead.targetForce}`,
    `Entry: ${lead.targetEntry}`,
    `Track: ${lead.programTrack}`,
  ].join("\n");
}

/** Builds a clean JSON payload compatible with Formspree, Make, n8n, and Pabbly webhooks. */
export function buildWhatsAppWebhookPayload(lead: WhatsAppLeadInput) {
  const text = formatWhatsAppLeadText(lead);
  const base = {
    source: "aharada-defence-academy",
    receivedAt: new Date().toISOString(),
    leadType: lead.kind,
    _subject:
      lead.kind === "enquiry"
        ? `WhatsApp Alert: New Enquiry — ${lead.studentName} (${lead.exam})`
        : `WhatsApp Alert: Admission Form (#${lead.reference}) — ${lead.fullName}`,
    whatsappLink: whatsappChatHref(
      lead.mobile,
      lead.kind === "enquiry" ? lead.studentName : lead.fullName,
      lead.kind === "enquiry" ? lead.exam : lead.targetEntry,
    ),
    text,
    message: text,
  };

  if (lead.kind === "enquiry") {
    return {
      ...base,
      name: lead.studentName,
      mobile: lead.mobile,
      email: lead.email,
      dob: lead.dob,
      qualification: lead.qualification,
      exam: lead.exam,
      program: lead.program,
      candidateNote: lead.message ?? "",
      lead,
    };
  }

  return {
    ...base,
    reference: lead.reference,
    name: lead.fullName,
    mobile: lead.mobile,
    email: lead.email,
    targetForce: lead.targetForce,
    targetEntry: lead.targetEntry,
    programTrack: lead.programTrack,
    lead,
  };
}

export async function notifyWhatsAppLead(lead: WhatsAppLeadInput): Promise<WhatsAppResult> {
  const phone = clean(process.env.WHATSAPP_CALLMEBOT_PHONE).replace(/[^\d]/g, "");
  const apiKey = clean(process.env.WHATSAPP_CALLMEBOT_APIKEY);
  const webhookUrl = clean(process.env.WHATSAPP_WEBHOOK_URL);

  if ((!phone || !apiKey) && !webhookUrl) {
    return "skipped";
  }

  const text = formatWhatsAppLeadText(lead);
  const attempts: Promise<boolean>[] = [];

  if (phone && apiKey) {
    const url = new URL("https://api.callmebot.com/whatsapp.php");
    url.searchParams.set("phone", phone);
    url.searchParams.set("text", text);
    url.searchParams.set("apikey", apiKey);

    attempts.push(
      fetch(url.toString(), {
        method: "GET",
        signal: AbortSignal.timeout(8_000),
      })
        .then((res) => res.ok)
        .catch(() => false),
    );
  }

  if (webhookUrl && isValidHttpUrl(webhookUrl)) {
    attempts.push(
      fetch(webhookUrl, {
        method: "POST",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
        },
        body: JSON.stringify(buildWhatsAppWebhookPayload(lead)),
        signal: AbortSignal.timeout(8_000),
      })
        .then((res) => res.ok)
        .catch(() => false),
    );
  }

  if (!attempts.length) return "skipped";
  const results = await Promise.all(attempts);
  return results.some(Boolean) ? "sent" : "failed";
}
