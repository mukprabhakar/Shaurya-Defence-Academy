import { Inbox, Mail, MessageCircle, Phone, Trash2 } from "lucide-react";
import {
  deleteEnquiryAction,
  updateEnquiryAction,
} from "@/app/admin/actions";
import { EmptyState, Flash, PageHeader, Panel, StatCard } from "@/components/admin/AdminUI";
import { requireEnquiryAccess } from "@/lib/admin/auth";
import { listEnquiries } from "@/lib/content/store";
import type { Enquiry } from "@/lib/content/types";
import { whatsappChatHref } from "@/lib/whatsapp/notify";

export const dynamic = "force-dynamic";

export const metadata = { title: "Enquiries" };

const statusTone: Record<Enquiry["status"], string> = {
  NEW: "border-olive/30 bg-olive/[0.08] text-olive",
  CONTACTED: "border-ink/20 bg-paper text-ink/60",
  CLOSED: "border-ink/10 bg-paper text-ink/35",
};

const dateFormat = (value: string) => {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
};

export default async function EnquiriesPage({
  searchParams,
}: {
  searchParams: { saved?: string; deleted?: string };
}) {
  requireEnquiryAccess();

  const enquiries = await listEnquiries();

  const counts = {
    NEW: enquiries.filter((item) => item.status === "NEW").length,
    CONTACTED: enquiries.filter((item) => item.status === "CONTACTED").length,
    CLOSED: enquiries.filter((item) => item.status === "CLOSED").length,
  };

  return (
    <div className="space-y-5">
      <PageHeader
        eyebrow="Inbox"
        title="Admission enquiries"
        description="Every valid submission from the admission form is recorded here, newest first. Contact details are private to the academy."
      />

      <Flash saved={Boolean(searchParams.saved)} deleted={Boolean(searchParams.deleted)} />

      <div className="grid gap-3 sm:grid-cols-3">
        <StatCard label="New" value={counts.NEW} hint="Awaiting first contact" accent />
        <StatCard label="Contacted" value={counts.CONTACTED} hint="Follow-up in progress" />
        <StatCard label="Closed" value={counts.CLOSED} hint="Resolved or not proceeding" />
      </div>

      {enquiries.length === 0 ? (
        <Panel bodyClassName="p-6">
          <EmptyState
            icon={<Inbox className="h-6 w-6" aria-hidden="true" />}
            title="The inbox is empty"
            description="When a candidate submits the admission form, the enquiry lands here with their target examination and preferred program."
          />
        </Panel>
      ) : (
        <div className="space-y-3">
          {enquiries.map((enquiry) => (
            <Panel key={enquiry.id} bodyClassName="p-5">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <h2 className="font-display text-[16px] font-semibold uppercase tracking-wide text-ink">
                      {enquiry.studentName}
                    </h2>
                    <span
                      className={`rounded-full border px-2 py-0.5 font-mono text-[8.5px] uppercase tracking-[0.14em] ${statusTone[enquiry.status]}`}
                    >
                      {enquiry.status}
                    </span>
                  </div>
                  <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.14em] text-ink/35">
                    {dateFormat(enquiry.createdAt)}
                    {" · "}
                    {enquiry.consent
                      ? `Consent recorded${enquiry.consentAt ? ` ${dateFormat(enquiry.consentAt)}` : ""}`
                      : "Consent not recorded"}
                  </p>
                </div>

                <form action={updateEnquiryAction} className="flex items-center gap-2">
                  <input type="hidden" name="id" value={enquiry.id} />
                  <label className="sr-only" htmlFor={`status-${enquiry.id}`}>
                    Status for {enquiry.studentName}
                  </label>
                  <select
                    id={`status-${enquiry.id}`}
                    name="status"
                    defaultValue={enquiry.status}
                    className="h-8 rounded-full border border-ink/15 bg-white px-3 text-[11.5px] text-ink outline-none focus:border-olive"
                  >
                    <option value="NEW">New</option>
                    <option value="CONTACTED">Contacted</option>
                    <option value="CLOSED">Closed</option>
                  </select>
                  <button
                    type="submit"
                    className="h-8 rounded-full bg-ink px-3 text-[11px] font-semibold text-white transition hover:bg-olive"
                  >
                    Update
                  </button>
                </form>
              </div>

              <dl className="mt-4 grid gap-x-6 gap-y-3 border-t border-ink/[0.08] pt-4 sm:grid-cols-2 lg:grid-cols-4">
                {[
                  { label: "Examination", value: enquiry.exam },
                  { label: "Program", value: enquiry.program },
                  { label: "Qualification", value: enquiry.qualification },
                  { label: "Date of birth", value: enquiry.dob },
                ].map((item) => (
                  <div key={item.label}>
                    <dt className="font-mono text-[8.5px] uppercase tracking-[0.16em] text-ink/35">
                      {item.label}
                    </dt>
                    <dd className="mt-1 text-[12.5px] text-ink/70">{item.value || "—"}</dd>
                  </div>
                ))}
              </dl>

              <div className="mt-4 flex flex-wrap items-center gap-4">
                <a
                  href={`mailto:${enquiry.email}`}
                  className="inline-flex items-center gap-1.5 text-[12px] text-ink/60 transition hover:text-olive"
                >
                  <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                  {enquiry.email}
                </a>
                <a
                  href={`tel:${enquiry.mobile.replace(/[^+\d]/g, "")}`}
                  className="inline-flex items-center gap-1.5 text-[12px] text-ink/60 transition hover:text-olive"
                >
                  <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                  {enquiry.mobile}
                </a>
                {whatsappChatHref(enquiry.mobile, enquiry.studentName, enquiry.exam) ? (
                  <a
                    href={whatsappChatHref(enquiry.mobile, enquiry.studentName, enquiry.exam)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-olive/30 bg-olive/[0.08] px-3 py-1 text-[11.5px] font-semibold text-olive transition hover:bg-olive hover:text-white"
                  >
                    <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                    WhatsApp
                  </a>
                ) : null}
                <form
                  action={deleteEnquiryAction}
                  className="ml-auto flex items-center"
                >
                  <input type="hidden" name="id" value={enquiry.id} />
                  <button
                    type="submit"
                    className="inline-flex items-center gap-1.5 text-[11.5px] font-semibold text-ink/35 transition hover:text-red-900"
                  >
                    <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                    Delete
                  </button>
                </form>
              </div>

              {enquiry.message ? (
                <div className="mt-4 rounded-xl border border-ink/[0.08] bg-paper px-4 py-3">
                  <p className="font-mono text-[8.5px] uppercase tracking-[0.16em] text-ink/35">
                    Message
                  </p>
                  <p className="mt-1.5 whitespace-pre-line text-[12.5px] leading-relaxed text-ink/65">
                    {enquiry.message}
                  </p>
                </div>
              ) : null}
            </Panel>
          ))}
        </div>
      )}

      <Panel title="Where enquiries come from" description="Delivery is independent of the inbox.">
        <p className="text-[12.5px] leading-relaxed text-ink/55">
          Enquiries are written to this inbox before any outbound delivery is attempted. Setting{" "}
          <code className="rounded bg-paper px-1.5 py-0.5 font-mono text-[11px]">ENQUIRY_WEBHOOK_URL</code>{" "}
          additionally forwards each submission to an email service, CRM or automation. No candidate
          contact details are shown anywhere on the public website.
        </p>
      </Panel>
    </div>
  );
}
