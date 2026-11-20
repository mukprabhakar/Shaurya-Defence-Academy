"use client";

import { useState } from "react";
import Link from "next/link";
import { AlertCircle, CheckCircle2, Loader2, Send } from "lucide-react";
import { examsByCategory, type Exam, type ExamCategory } from "@/lib/exams";
import type { Program } from "@/lib/programs";

type FormState = {
  studentName: string;
  email: string;
  mobile: string;
  dob: string;
  qualification: string;
  exam: string;
  program: string;
  message: string;
  consent: boolean;
  company: string;
};

const initialState: FormState = {
  studentName: "",
  email: "",
  mobile: "",
  dob: "",
  qualification: "",
  exam: "",
  program: "",
  message: "",
  consent: false,
  company: "",
};

const qualifications = [
  "Class 5 – 8 (school level)",
  "Class 9",
  "Class 10 (appearing or passed)",
  "Class 11",
  "Class 12 (appearing or passed)",
  "Graduate",
  "Postgraduate",
  "Other",
];

type Errors = Partial<Record<keyof FormState, string>>;

const validate = (values: FormState): Errors => {
  const errors: Errors = {};

  if (values.studentName.trim().length < 2) {
    errors.studentName = "Enter the student's full name.";
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.email.trim())) {
    errors.email = "Enter a valid email address.";
  }
  const digits = values.mobile.replace(/[^\d]/g, "").replace(/^91(?=\d{10}$)/, "");
  if (digits.length !== 10 || !/^[6-9]/.test(digits)) {
    errors.mobile = "Enter a 10-digit Indian mobile number.";
  }
  if (!values.dob) {
    errors.dob = "Enter the date of birth.";
  } else {
    const dob = new Date(values.dob);
    if (Number.isNaN(dob.getTime()) || dob > new Date()) {
      errors.dob = "Enter a valid date of birth.";
    } else {
      const years = (Date.now() - dob.getTime()) / (365.25 * 24 * 60 * 60 * 1000);
      if (years < 5 || years > 50) {
        errors.dob = "The academy prepares candidates between 5 and 50 years of age.";
      }
    }
  }
  if (!values.qualification) errors.qualification = "Select the current qualification.";
  if (!values.exam) errors.exam = "Select the target examination.";
  if (!values.program) errors.program = "Select a preferred training program.";
  if (values.message.length > 600) {
    errors.message = "Keep the message under 600 characters.";
  }
  if (!values.consent) {
    errors.consent = "Consent is required before the enquiry can be submitted.";
  }

  return errors;
};

export function AdmissionForm({
  categories,
  exams,
  programs,
  email,
  academyName,
}: {
  categories: ExamCategory[];
  exams: Exam[];
  programs: Program[];
  email: string;
  /** Comes from site settings so the consent statement follows a rename. */
  academyName: string;
}) {
  const [values, setValues] = useState<FormState>(initialState);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [delivered, setDelivered] = useState(true);
  const [stored, setStored] = useState(false);
  const [serverError, setServerError] = useState("");

  const update = (field: keyof FormState) => (
    event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>,
  ) => {
    setValues((current) => ({ ...current, [field]: event.target.value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length > 0) {
      const first = document.querySelector<HTMLElement>("[aria-invalid='true']");
      first?.focus();
      return;
    }

    setStatus("submitting");
    setServerError("");
    try {
      const response = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, consent: values.consent }),
      });
      const payload = (await response.json()) as {
        ok?: boolean;
        delivered?: boolean;
        stored?: boolean;
        error?: string;
      };
      if (!response.ok || !payload.ok) {
        setServerError(payload.error ?? "The enquiry could not be submitted. Please try again.");
        setStatus("error");
        return;
      }
      setDelivered(payload.delivered ?? false);
      setStored(payload.stored ?? false);
      setStatus("success");
    } catch {
      setServerError("Network error. Check your connection and try again.");
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <div className="border border-olive/40 bg-white p-8" role="status" aria-live="polite">
        <CheckCircle2 size={30} className="text-olive" aria-hidden="true" />
        <h2 className="mt-5 font-display text-2xl uppercase tracking-wide text-forest">
          Enquiry received.
        </h2>
        <p className="mt-3 max-w-lg text-[14px] leading-relaxed text-steel">
          Thank you, {values.studentName.split(" ")[0]}. The details for{" "}
          <strong className="font-medium text-forest">{values.exam}</strong> and the{" "}
          <strong className="font-medium text-forest">{values.program}</strong> track have been
          validated against the admission checklist.
        </p>

        {delivered ? (
          <p className="mt-4 max-w-lg text-[13.5px] leading-relaxed text-steel">
            The admissions office will respond on {values.email} or {values.mobile} with the next
            available batch and screening slot.
          </p>
        ) : stored ? (
          <div className="mt-5 border border-forest/20 bg-paper p-5">
            <p className="font-display text-sm uppercase tracking-wide text-forest">
              Recorded in the academy inbox
            </p>
            <p className="mt-2 text-[13px] leading-relaxed text-steel">
              Your enquiry is now in the academy&apos;s enquiry register for the admissions office to
              review. Outbound email notifications are not configured on this deployment, so if the
              matter is urgent, also call or email{" "}
              <a href={`mailto:${email}`} className="text-olive underline">
                {email}
              </a>
              .
            </p>
          </div>
        ) : (
          <div className="mt-5 border border-forest/20 bg-paper p-5">
            <p className="font-display text-sm uppercase tracking-wide text-forest">
              Delivery is not configured on this deployment
            </p>
            <p className="mt-2 text-[13px] leading-relaxed text-steel">
              The form validated your details, but no enquiry inbox is connected in this
              environment, so nothing was sent. To reach admissions, email the same details to{" "}
              <a href={`mailto:${email}`} className="text-olive underline">
                {email}
              </a>
              . The academy administrator can connect delivery by setting{" "}
              <code className="bg-white px-1.5 py-0.5 font-mono text-[11px]">ENQUIRY_WEBHOOK_URL</code>.
            </p>
          </div>
        )}

        <dl className="mt-6 grid gap-3 border-t border-forest/10 pt-5 text-[13px] sm:grid-cols-2">
          <div>
            <dt className="font-mono text-[9.5px] uppercase tracking-[0.18em] text-steel">Student</dt>
            <dd className="mt-1 text-forest">{values.studentName}</dd>
          </div>
          <div>
            <dt className="font-mono text-[9.5px] uppercase tracking-[0.18em] text-steel">
              Qualification
            </dt>
            <dd className="mt-1 text-forest">{values.qualification}</dd>
          </div>
          <div>
            <dt className="font-mono text-[9.5px] uppercase tracking-[0.18em] text-steel">
              Examination
            </dt>
            <dd className="mt-1 text-forest">{values.exam}</dd>
          </div>
          <div>
            <dt className="font-mono text-[9.5px] uppercase tracking-[0.18em] text-steel">Program</dt>
            <dd className="mt-1 text-forest">{values.program}</dd>
          </div>
        </dl>

        <button
          type="button"
          onClick={() => {
            setValues(initialState);
            setStatus("idle");
          }}
          className="btn-ghost-dark mt-7"
        >
          Submit another enquiry
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="border border-forest/12 bg-white p-6 sm:p-8">
      <div className="border-b border-forest/10 pb-5">
        <p className="eyebrow">Admission enquiry</p>
        <h2 className="mt-3 font-display text-2xl uppercase tracking-wide text-forest">
          Tell us the target entry.
        </h2>
        <p className="mt-2 text-[13px] leading-relaxed text-steel">
          Fields marked with an asterisk are required. Details are used only to respond to this
          enquiry.
        </p>
      </div>

      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label htmlFor="studentName" className="field-label">
            Student name *
          </label>
          <input
            id="studentName"
            name="studentName"
            type="text"
            autoComplete="name"
            value={values.studentName}
            onChange={update("studentName")}
            aria-invalid={Boolean(errors.studentName)}
            aria-describedby={errors.studentName ? "error-studentName" : undefined}
            placeholder="Full name as per documents"
            className={`field ${errors.studentName ? "border-red-700/60" : ""}`}
          />
          {errors.studentName ? (
            <p id="error-studentName" className="mt-1.5 text-[12px] text-red-800">
              {errors.studentName}
            </p>
          ) : null}
        </div>

        <div>
          <label htmlFor="email" className="field-label">
            Email *
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            value={values.email}
            onChange={update("email")}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "error-email" : undefined}
            placeholder="name@example.com"
            className={`field ${errors.email ? "border-red-700/60" : ""}`}
          />
          {errors.email ? (
            <p id="error-email" className="mt-1.5 text-[12px] text-red-800">
              {errors.email}
            </p>
          ) : null}
        </div>

        <div>
          <label htmlFor="mobile" className="field-label">
            Mobile number *
          </label>
          <input
            id="mobile"
            name="mobile"
            type="tel"
            inputMode="numeric"
            autoComplete="tel-national"
            value={values.mobile}
            onChange={update("mobile")}
            aria-invalid={Boolean(errors.mobile)}
            aria-describedby={errors.mobile ? "error-mobile" : undefined}
            placeholder="10-digit mobile number"
            className={`field ${errors.mobile ? "border-red-700/60" : ""}`}
          />
          {errors.mobile ? (
            <p id="error-mobile" className="mt-1.5 text-[12px] text-red-800">
              {errors.mobile}
            </p>
          ) : null}
        </div>

        <div>
          <label htmlFor="dob" className="field-label">
            Date of birth *
          </label>
          <input
            id="dob"
            name="dob"
            type="date"
            value={values.dob}
            onChange={update("dob")}
            aria-invalid={Boolean(errors.dob)}
            aria-describedby={errors.dob ? "error-dob" : undefined}
            className={`field ${errors.dob ? "border-red-700/60" : ""}`}
          />
          {errors.dob ? (
            <p id="error-dob" className="mt-1.5 text-[12px] text-red-800">
              {errors.dob}
            </p>
          ) : null}
        </div>

        <div>
          <label htmlFor="qualification" className="field-label">
            Educational qualification *
          </label>
          <select
            id="qualification"
            name="qualification"
            value={values.qualification}
            onChange={update("qualification")}
            aria-invalid={Boolean(errors.qualification)}
            aria-describedby={errors.qualification ? "error-qualification" : undefined}
            className={`field ${errors.qualification ? "border-red-700/60" : ""}`}
          >
            <option value="">Select qualification</option>
            {qualifications.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
          {errors.qualification ? (
            <p id="error-qualification" className="mt-1.5 text-[12px] text-red-800">
              {errors.qualification}
            </p>
          ) : null}
        </div>

        <div>
          <label htmlFor="exam" className="field-label">
            Interested examination *
          </label>
          <select
            id="exam"
            name="exam"
            value={values.exam}
            onChange={update("exam")}
            aria-invalid={Boolean(errors.exam)}
            aria-describedby={errors.exam ? "error-exam" : undefined}
            className={`field ${errors.exam ? "border-red-700/60" : ""}`}
          >
            <option value="">Select examination</option>
            {categories.map((category) => (
              <optgroup key={category.id} label={category.label}>
                {examsByCategory(exams, category.id).map((exam) => (
                  <option key={exam.slug} value={exam.name}>
                    {exam.name}
                  </option>
                ))}
              </optgroup>
            ))}
          </select>
          {errors.exam ? (
            <p id="error-exam" className="mt-1.5 text-[12px] text-red-800">
              {errors.exam}
            </p>
          ) : null}
        </div>

        <div>
          <label htmlFor="program" className="field-label">
            Preferred training program *
          </label>
          <select
            id="program"
            name="program"
            value={values.program}
            onChange={update("program")}
            aria-invalid={Boolean(errors.program)}
            aria-describedby={errors.program ? "error-program" : undefined}
            className={`field ${errors.program ? "border-red-700/60" : ""}`}
          >
            <option value="">Select program</option>
            {programs.map((program) => (
              <option key={program.slug} value={program.title}>
                {program.title}
              </option>
            ))}
            <option value="Not sure yet">Not sure yet — advise me</option>
          </select>
          {errors.program ? (
            <p id="error-program" className="mt-1.5 text-[12px] text-red-800">
              {errors.program}
            </p>
          ) : null}
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="message" className="field-label">
            Message
          </label>
          <textarea
            id="message"
            name="message"
            rows={4}
            value={values.message}
            onChange={update("message")}
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? "error-message" : "message-hint"}
            placeholder="Current school or college, preferred batch timing, or anything the admissions office should know."
            className={`w-full border border-steel/35 bg-white px-4 py-3 text-[15px] text-ink outline-none transition-colors placeholder:text-steel/70 focus:border-olive ${
              errors.message ? "border-red-700/60" : ""
            }`}
          />
          <p id="message-hint" className="mt-1.5 text-[11.5px] text-steel">
            {values.message.length}/600 characters
          </p>
          {errors.message ? (
            <p id="error-message" className="mt-1 text-[12px] text-red-800">
              {errors.message}
            </p>
          ) : null}
        </div>

        <div className="hidden" aria-hidden="true">
          <label htmlFor="company">Company</label>
          <input
            id="company"
            name="company"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={values.company}
            onChange={update("company")}
          />
        </div>
      </div>

      <div className="mt-6 border border-forest/15 bg-paper p-4">
        <label htmlFor="consent" className="flex items-start gap-3 text-[12.5px] leading-relaxed text-steel">
          <input
            id="consent"
            name="consent"
            type="checkbox"
            checked={values.consent}
            onChange={(event) => {
              setValues((current) => ({ ...current, consent: event.target.checked }));
              setErrors((current) => ({ ...current, consent: undefined }));
            }}
            aria-invalid={Boolean(errors.consent)}
            aria-describedby={errors.consent ? "error-consent" : "consent-hint"}
            className="mt-0.5 h-4 w-4 shrink-0 accent-olive"
          />
          <span>
            I have read the{" "}
            <Link href="/privacy" className="text-olive underline">
              Privacy &amp; Data Protection Notice
            </Link>{" "}
            and I consent to {academyName} processing the details in this form to
            respond to this admission enquiry. I am 18 or older, or I am the parent or lawful
            guardian of the candidate and give consent on their behalf. I understand that consent
            may be withdrawn, and that I can raise a grievance with the{" "}
            <Link href="/grievance" className="text-olive underline">
              Grievance Officer
            </Link>
            .
          </span>
        </label>
        <p id="consent-hint" className="mt-2 pl-7 text-[11px] leading-relaxed text-steel/80">
          Details are used only to answer this enquiry. They are not sold or used for advertising.
        </p>
        {errors.consent ? (
          <p id="error-consent" className="mt-2 pl-7 text-[12px] text-red-800">
            {errors.consent}
          </p>
        ) : null}
      </div>

      <div aria-live="polite" className="mt-5">
        {status === "error" ? (
          <p className="flex items-start gap-2 border border-red-800/30 bg-red-50 p-3 text-[12.5px] leading-relaxed text-red-900">
            <AlertCircle size={15} className="mt-0.5 shrink-0" aria-hidden="true" />
            {serverError}
          </p>
        ) : null}
      </div>

      <div className="mt-6 flex flex-col gap-4 border-t border-forest/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-xs text-[11.5px] leading-relaxed text-steel">
          Submitting an enquiry does not confirm admission, eligibility or selection.
        </p>
        <button
          type="submit"
          disabled={status === "submitting"}
          className="btn-primary group disabled:cursor-not-allowed disabled:opacity-60"
        >
          {status === "submitting" ? (
            <>
              <Loader2 size={14} className="animate-spin" aria-hidden="true" />
              Submitting
            </>
          ) : (
            <>
              Submit enquiry
              <Send
                size={14}
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </>
          )}
        </button>
      </div>
    </form>
  );
}
