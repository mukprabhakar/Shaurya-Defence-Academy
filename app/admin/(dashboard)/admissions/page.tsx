import { FileCheck2, Mail, MessageCircle, Phone, Trash2 } from "lucide-react";
import { deleteAdmissionAction, updateAdmissionStatusAction } from "@/app/admin/actions";
import { EmptyState, Flash, PageHeader, Panel, StatCard } from "@/components/admin/AdminUI";
import { requireEnquiryAccess } from "@/lib/admin/auth";
import { listAdmissionApplications } from "@/lib/content/store";
import { ADMISSION_FIELD_LABELS } from "@/lib/admission-form";
import { whatsappChatHref } from "@/lib/whatsapp/notify";

export const dynamic = "force-dynamic";

export const metadata = { title: "Admission forms" };

const statusTone: Record<string, string> = {
  NEW: "border-olive/30 bg-olive/[0.08] text-olive",
  CONTACTED: "border-ink/20 bg-paper text-ink/60",
  CLOSED: "border-ink/10 bg-paper text-ink/35",
};

const dateFormat = (value: Date | string) => {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return String(value);
  return date.toLocaleString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
};

/** Field order used when a submission is expanded in the admin panel. */
const detailOrder = [
  "session",
  "targetForce",
  "targetEntry",
  "programTrack",
  "enrollmentMode",
  "batchCode",
  "duration",
  "feePlan",
  "concessionCategory",
  "dob",
  "gender",
  "maritalStatus",
  "category",
  "domicileState",
  "aadhaar",
  "identificationMark",
  "fatherName",
  "fatherOccupation",
  "motherName",
  "annualIncome",
  "parentMobile",
  "localGuardian",
  "address",
  "district",
  "state",
  "pin",
  "class10Board",
  "class10Year",
  "class10Percent",
  "class12Board",
  "class12Year",
  "class12Stream",
  "class12Percent",
  "graduationCourse",
  "graduationYear",
  "graduationPercent",
  "ncc",
  "sports",
  "achievements",
];

export default async function AdmissionsPage({
  searchParams,
}: {
  searchParams: { saved?: string; deleted?: string };
}) {
  requireEnquiryAccess();

  const applications = await listAdmissionApplications();

  const counts = {
    NEW: applications.filter((item) => item.status === "NEW").length,
    CONTACTED: applications.filter((item) => item.status === "CONTACTED").length,
    CLOSED: applications.filter((item) => item.status === "CLOSED").length,
  };

  return (
    <div className="space-y-5">
      <PageHeader
        eyebrow="Inbox"
        title="Admission forms"
        description="Full student admission and pre-medical forms submitted from /admission-form, newest first. Section 4 screening results are recorded by the medical cell at the appointment."
      />

      <Flash saved={Boolean(searchParams.saved)} deleted={Boolean(searchParams.deleted)} />

      <div className="grid gap-3 sm:grid-cols-3">
        <StatCard label="New" value={counts.NEW} hint="Not yet contacted" accent />
        <StatCard label="Contacted" value={counts.CONTACTED} hint="Follow-up in progress" />
        <StatCard label="Closed" value={counts.CLOSED} hint="Enrolled or not proceeding" />
      </div>

      {applications.length === 0 ? (
        <Panel bodyClassName="p-6">
          <EmptyState
            icon={<FileCheck2 className="h-6 w-6" aria-hidden="true" />}
            title="No admission forms yet"
            description="When a candidate submits the admission form, the full record appears here with their target force, program track and contact details."
          />
        </Panel>
      ) : (
        <div className="space-y-3">
          {applications.map((application) => {
            const details = (application.data ?? {}) as unknown as Record<string, string>;
            const submitted = detailOrder.filter((name) => details[name]);

            return (
              <Panel key={application.id} bodyClassName="p-5">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <h2 className="font-display text-[16px] font-semibold uppercase tracking-wide text-ink">
                        {application.fullName}
                      </h2>
                      <span
                        className={`rounded-full border px-2 py-0.5 font-mono text-[8.5px] uppercase tracking-[0.14em] ${
                          statusTone[application.status] ?? statusTone.NEW
                        }`}
                      >
                        {application.status}
                      </span>
                    </div>
                    <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.14em] text-ink/35">
                      {dateFormat(application.createdAt)} · {application.targetForce} ·{" "}
                      {application.targetEntry}
                    </p>
                    <p className="mt-1 text-[12px] text-ink/50">
                      {application.programTrack}
                      {details.session ? ` · Session ${details.session}` : ""}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <form action={updateAdmissionStatusAction} className="flex items-center gap-2">
                      <input type="hidden" name="id" value={application.id} />
                      <label className="sr-only" htmlFor={`status-${application.id}`}>
                        Status for {application.fullName}
                      </label>
                      <select
                        id={`status-${application.id}`}
                        name="status"
                        defaultValue={application.status}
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
                    <form action={deleteAdmissionAction}>
                      <input type="hidden" name="id" value={application.id} />
                      <button
                        type="submit"
                        className="inline-flex h-8 items-center gap-1.5 rounded-full border border-ink/10 px-3 text-[11px] font-semibold text-ink/40 transition hover:border-red-900/30 hover:text-red-900"
                      >
                        <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                        Delete
                      </button>
                    </form>
                  </div>
                </div>

                <dl className="mt-4 grid gap-x-6 gap-y-3 border-t border-ink/[0.08] pt-4 sm:grid-cols-2 lg:grid-cols-4">
                  {[
                    { label: "Mobile", value: application.mobile },
                    { label: "Email", value: application.email },
                    { label: "Consent", value: application.consent ? "Recorded" : "Not recorded" },
                    {
                      label: "Consent at",
                      value: application.consentAt ? dateFormat(application.consentAt) : "—",
                    },
                  ].map((item) => (
                    <div key={item.label}>
                      <dt className="font-mono text-[8.5px] uppercase tracking-[0.16em] text-ink/35">
                        {item.label}
                      </dt>
                      <dd className="mt-1 break-words text-[12.5px] text-ink/70">{item.value || "—"}</dd>
                    </div>
                  ))}
                </dl>

                <div className="mt-4 flex flex-wrap items-center gap-4">
                  <a
                    href={`mailto:${application.email}`}
                    className="inline-flex items-center gap-1.5 text-[12px] text-ink/60 transition hover:text-olive"
                  >
                    <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                    Email candidate
                  </a>
                  <a
                    href={`tel:${application.mobile.replace(/[^+\d]/g, "")}`}
                    className="inline-flex items-center gap-1.5 text-[12px] text-ink/60 transition hover:text-olive"
                  >
                    <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                    Call candidate
                  </a>
                  {whatsappChatHref(application.mobile, application.fullName, application.targetEntry) ? (
                    <a
                      href={whatsappChatHref(
                        application.mobile,
                        application.fullName,
                        application.targetEntry,
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full border border-olive/30 bg-olive/[0.08] px-3 py-1 text-[11.5px] font-semibold text-olive transition hover:bg-olive hover:text-white"
                    >
                      <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                      WhatsApp candidate
                    </a>
                  ) : null}
                </div>

                {submitted.length ? (
                  <details className="group mt-4 rounded-xl border border-ink/[0.08] bg-paper px-4 py-3">
                    <summary className="cursor-pointer font-mono text-[9.5px] uppercase tracking-[0.16em] text-ink/45">
                      Form details ({submitted.length} answers)
                    </summary>
                    <dl className="mt-4 grid gap-x-6 gap-y-3 sm:grid-cols-2 lg:grid-cols-3">
                      {submitted.map((name) => (
                        <div key={name}>
                          <dt className="font-mono text-[8.5px] uppercase tracking-[0.14em] text-ink/35">
                            {ADMISSION_FIELD_LABELS[name] ?? name}
                          </dt>
                          <dd className="mt-1 whitespace-pre-line break-words text-[12.5px] leading-relaxed text-ink/70">
                            {name === "aadhaar"
                              ? `${"•".repeat(Math.max(0, details[name].length - 4))}${details[name].slice(-4)}`
                              : details[name]}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  </details>
                ) : null}
              </Panel>
            );
          })}
        </div>
      )}

      <Panel title="How this inbox works" description="Private to the academy administration.">
        <p className="text-[12.5px] leading-relaxed text-ink/55">
          Submissions are written straight to MySQL and are not emailed by default. The pre-medical
          column of the paper form (section 4) is completed by the screening officer at the
          appointment; a candidate never submits medical findings online. Aadhaar numbers are shown
          masked here and stored only for the admission record.
        </p>
      </Panel>
    </div>
  );
}
