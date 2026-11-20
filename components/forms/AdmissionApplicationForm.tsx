"use client";

import { useState } from "react";
import { AlertCircle, CheckCircle2, Loader2, Send, ShieldCheck } from "lucide-react";
import {
  ADMISSION_FIELDS,
  ADMISSION_SECTIONS,
  REQUIRED_ADMISSION_FIELDS,
} from "@/lib/admission-form";

type Values = Record<string, string>;
type Errors = Record<string, string>;

const initialValues: Values = Object.fromEntries(
  ADMISSION_FIELDS.map((field) => [field.name, ""]),
);

const validate = (values: Values, consent: boolean): Errors => {
  const errors: Errors = {};

  for (const name of REQUIRED_ADMISSION_FIELDS) {
    if (!values[name]?.trim()) errors[name] = "This field is required.";
  }

  if (values.fullName && values.fullName.trim().length < 2) {
    errors.fullName = "Enter the candidate's full name (at least 2 characters).";
  }

  if (values.email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.email.trim())) {
    errors.email = "Enter a valid email address.";
  }

  const digits = (values.mobile ?? "").replace(/[^\d]/g, "").replace(/^91(?=\d{10}$)/, "");
  if (values.mobile && (digits.length !== 10 || !/^[6-9]/.test(digits))) {
    errors.mobile = "Enter a valid 10-digit Indian mobile number.";
  } else if (values.mobile) {
    values.mobile = digits;
  }

  if (values.parentMobile) {
    const parentDigits = values.parentMobile.replace(/[^\d]/g, "").replace(/^91(?=\d{10}$)/, "");
    if (parentDigits.length !== 10 || !/^[6-9]/.test(parentDigits)) {
      errors.parentMobile = "Enter a valid 10-digit emergency mobile number.";
    }
  }

  if (values.pin && !/^[1-9][0-9]{5}$/.test(values.pin.trim())) {
    errors.pin = "Enter a valid 6-digit Indian PIN code.";
  }

  if (values.aadhaar) {
    const aadhaarDigits = values.aadhaar.replace(/[\s-]/g, "");
    if (!/^[2-9]\d{11}$/.test(aadhaarDigits)) {
      errors.aadhaar = "Enter a valid 12-digit Aadhaar number.";
    }
  }

  if (values.dob) {
    const dob = new Date(values.dob);
    if (Number.isNaN(dob.getTime()) || dob > new Date()) {
      errors.dob = "Enter a valid date of birth.";
    } else {
      const now = new Date();
      let age = now.getFullYear() - dob.getFullYear();
      const m = now.getMonth() - dob.getMonth();
      if (m < 0 || (m === 0 && now.getDate() < dob.getDate())) {
        age -= 1;
      }
      if (age < 5 || age > 55) {
        errors.dob = "Candidate must be between 5 and 55 years of age.";
      }
    }
  }

  if (!consent) errors.consent = "The undertaking must be accepted before submitting.";

  return errors;
};

export function AdmissionApplicationForm() {
  const [values, setValues] = useState<Values>(initialValues);
  const [consent, setConsent] = useState(false);
  const [company, setCompany] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [message, setMessage] = useState("");
  const [reference, setReference] = useState("");

  const update = (name: string) => (event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const next = event.target.value;
    setValues((current) => ({ ...current, [name]: next }));
    setErrors((current) => {
      if (!current[name]) return current;
      const copy = { ...current };
      delete copy[name];
      return copy;
    });
  };

  const submit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const found = validate({ ...values }, consent);
    setErrors(found);
    if (Object.keys(found).length) {
      setStatus("error");
      setMessage("Please correct the highlighted fields and submit again.");
      return;
    }

    setStatus("sending");
    setMessage("");

    try {
      const response = await fetch("/api/admission-application", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, consent, company }),
      });
      const payload = (await response.json()) as {
        ok?: boolean;
        error?: string;
        fields?: string[];
        reference?: string;
      };

      if (!response.ok || !payload.ok) {
        if (payload.fields?.length) {
          setErrors(
            Object.fromEntries(
              payload.fields.map((name) => [name, "Please check this value."]),
            ),
          );
        }
        setStatus("error");
        setMessage(payload.error ?? "The form could not be submitted. Please try again.");
        return;
      }

      setReference(payload.reference ?? "");
      setStatus("done");
      setValues(initialValues);
      setConsent(false);
    } catch {
      setStatus("error");
      setMessage("The admissions office could not be reached. Please try again.");
    }
  };

  if (status === "done") {
    return (
      <div className="border border-olive/30 bg-white p-8">
        <span className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-olive/40 text-olive">
          <CheckCircle2 size={22} aria-hidden="true" />
        </span>
        <h2 className="mt-5 font-display text-2xl uppercase tracking-wide text-forest">
          Form received
        </h2>
        <p className="mt-3 max-w-xl text-[14px] leading-relaxed text-steel">
          The admission form has been recorded in the academy office. The counselling team will
          verify the details and contact the candidate on the mobile number provided.
        </p>
        {reference ? (
          <p className="mt-5 inline-flex items-center gap-2 border border-forest/15 bg-paper px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.16em] text-forest">
            Reference <span className="text-olive">{reference}</span>
          </p>
        ) : null}
        <button
          type="button"
          onClick={() => {
            setStatus("idle");
            setReference("");
          }}
          className="btn-primary mt-7"
        >
          Submit another form
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={submit} noValidate className="space-y-6">
      {ADMISSION_SECTIONS.map((section) => (
        <section key={section.id} className="border border-forest/12 bg-white">
          <div className="flex items-start gap-4 border-b border-forest/10 p-6">
            <span className="mt-0.5 font-mono text-[11px] tracking-[0.2em] text-olive">
              {section.number}
            </span>
            <div>
              <h2 className="font-display text-lg uppercase tracking-wide text-forest">
                {section.title}
              </h2>
              <p className="mt-1.5 max-w-2xl text-[12.5px] leading-relaxed text-steel">
                {section.intro}
              </p>
            </div>
          </div>

          <div className="grid gap-5 p-6 sm:grid-cols-2">
            {section.fields.map((field) => {
              const id = `af-${field.name}`;
              const error = errors[field.name];
              const shared = {
                id,
                name: field.name,
                value: values[field.name] ?? "",
                onChange: update(field.name),
                "aria-invalid": Boolean(error),
                "aria-describedby": error ? `${id}-error` : field.help ? `${id}-help` : undefined,
                className: `field ${error ? "border-red-700/60" : ""}`,
                required: field.required,
              };

              return (
                <div key={field.name} className={field.wide ? "sm:col-span-2" : undefined}>
                  <label htmlFor={id} className="field-label">
                    {field.label}
                    {field.required ? " *" : ""}
                  </label>

                  {field.type === "select" ? (
                    <select {...shared}>
                      <option value="">Select</option>
                      {field.options?.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  ) : field.type === "textarea" ? (
                    <textarea
                      {...shared}
                      rows={3}
                      maxLength={field.maxLength}
                      placeholder={field.placeholder}
                    />
                  ) : (
                    <input
                      {...shared}
                      type={field.type ?? "text"}
                      maxLength={field.maxLength}
                      inputMode={
                        field.type === "tel" ? "tel" : field.name === "pin" ? "numeric" : undefined
                      }
                      placeholder={field.placeholder}
                    />
                  )}

                  {error ? (
                    <p id={`${id}-error`} className="mt-1.5 text-[12px] text-red-800">
                      {error}
                    </p>
                  ) : field.help ? (
                    <p id={`${id}-help`} className="mt-1.5 text-[11.5px] text-steel">
                      {field.help}
                    </p>
                  ) : null}
                </div>
              );
            })}
          </div>
        </section>
      ))}

      <section className="border border-forest/12 bg-white">
        <div className="flex items-start gap-4 border-b border-forest/10 p-6">
          <span className="mt-0.5 font-mono text-[11px] tracking-[0.2em] text-olive">04</span>
          <div>
            <h2 className="font-display text-lg uppercase tracking-wide text-forest">
              Undertaking
            </h2>
            <p className="mt-1.5 max-w-2xl text-[12.5px] leading-relaxed text-steel">
              Read the declaration, then accept it to send the form to the academy office.
            </p>
          </div>
        </div>

        <div className="p-6">
          <ol className="list-decimal space-y-2 pl-5 text-[12.5px] leading-relaxed text-steel">
            <li>
              All personal, academic and medical history details given above are true to the best of
              the candidate&apos;s and guardian&apos;s knowledge.
            </li>
            <li>
              The academy&apos;s pre-medical screening is an advisory assessment only. Final medical
              fitness rests with the official service medical boards.
            </li>
            <li>
              The candidate will follow the academy&apos;s discipline, attendance, hostel rules and
              the fee / refund policy stated in the prospectus.
            </li>
            <li>
              Outdoor physical training is undertaken voluntarily, and every prior injury or medical
              condition has been disclosed.
            </li>
          </ol>

          <label className="mt-6 flex items-start gap-3 border border-forest/12 bg-paper p-4 text-[12.5px] leading-relaxed text-steel">
            <input
              type="checkbox"
              name="consent"
              checked={consent}
              onChange={(event) => {
                setConsent(event.target.checked);
                setErrors((current) => {
                  if (!current.consent) return current;
                  const copy = { ...current };
                  delete copy.consent;
                  return copy;
                });
              }}
              aria-invalid={Boolean(errors.consent)}
              aria-describedby={errors.consent ? "consent-error" : undefined}
              className="mt-0.5 h-4 w-4 shrink-0 accent-[#556B2F]"
            />
            <span>
              I am the candidate or the parent / guardian, and I accept the undertaking above. I
              consent to the academy storing these details for admission processing under the{" "}
              <a href="/privacy" className="text-olive underline underline-offset-2">
                privacy notice
              </a>
              .
            </span>
          </label>
          {errors.consent ? (
            <p id="consent-error" className="mt-2 text-[12px] text-red-800">
              {errors.consent}
            </p>
          ) : null}

          <div aria-hidden="true" className="absolute left-[-9999px] top-auto h-px w-px overflow-hidden">
            <label htmlFor="af-company">Company</label>
            <input
              id="af-company"
              name="company"
              tabIndex={-1}
              autoComplete="off"
              value={company}
              onChange={(event) => setCompany(event.target.value)}
            />
          </div>

          <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="flex items-center gap-2 text-[11.5px] text-steel">
              <ShieldCheck size={14} className="text-olive" aria-hidden="true" />
              Details are visible only to the academy administration.
            </p>
            <button type="submit" disabled={status === "sending"} className="btn-primary disabled:opacity-60">
              {status === "sending" ? (
                <Loader2 size={14} className="animate-spin" aria-hidden="true" />
              ) : (
                <Send size={14} aria-hidden="true" />
              )}
              {status === "sending" ? "Submitting" : "Submit admission form"}
            </button>
          </div>

          {message ? (
            <p
              role="alert"
              className="mt-4 flex items-start gap-2 border border-red-900/20 bg-red-50 px-4 py-3 text-[12.5px] text-red-900"
            >
              <AlertCircle size={15} className="mt-0.5 shrink-0" aria-hidden="true" />
              {message}
            </p>
          ) : null}
        </div>
      </section>
    </form>
  );
}
