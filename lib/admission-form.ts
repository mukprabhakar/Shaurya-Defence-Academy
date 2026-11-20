/**
 * Student Admission & Pre-Medical Screening Form.
 *
 * Field definitions are shared by the public form, the API validator and the
 * admin panel, so a label or option is never written twice. Section 4 of the
 * paper form (anthropometry and clinical screening) is recorded by the academy
 * medical cell at the screening appointment; this online part covers sections
 * 1–3 and the candidate/guardian undertaking.
 */

export type AdmissionFieldType = "text" | "date" | "email" | "tel" | "select" | "textarea";

export type AdmissionField = {
  name: string;
  label: string;
  type?: AdmissionFieldType;
  options?: readonly string[];
  required?: boolean;
  /** Full-width field in the two-column grid. */
  wide?: boolean;
  placeholder?: string;
  help?: string;
  maxLength?: number;
};

export type AdmissionSection = {
  id: string;
  number: string;
  title: string;
  intro: string;
  fields: AdmissionField[];
};

export const ADMISSION_SECTIONS: AdmissionSection[] = [
  {
    id: "target",
    number: "01",
    title: "Target force & program",
    intro:
      "What the candidate is preparing for and how they intend to attend. Fee plan and batch code can be confirmed with the office.",
    fields: [
      {
        name: "session",
        label: "Academic session",
        placeholder: "2026–27",
        maxLength: 20,
      },
      {
        name: "targetForce",
        label: "Target service / force",
        type: "select",
        required: true,
        options: [
          "Indian Army",
          "Indian Air Force",
          "Indian Navy",
          "CAPF (BSF / CISF / CRPF / ITBP / SSB)",
          "State Police",
          "Sainik School / Rashtriya Military School",
          "Not decided yet",
        ],
      },
      {
        name: "targetEntry",
        label: "Target entry level",
        type: "select",
        required: true,
        options: [
          "NDA / CDS / AFCAT / CAPF AC (officer)",
          "Agniveer (GD / Tech / Clerk)",
          "SSC CPO (SI) / State SI",
          "SSC GD / Police Constable",
          "School entry (Sainik / RMS / RIMC)",
          "Not decided yet",
        ],
      },
      {
        name: "programTrack",
        label: "Program track",
        type: "select",
        required: true,
        options: [
          "Foundation (1-year / 2-year)",
          "Target written batch",
          "SSB capsule",
          "Physical + CBT combo",
          "Ground physical only",
          "Test series",
        ],
      },
      {
        name: "enrollmentMode",
        label: "Enrolment mode",
        type: "select",
        options: ["Day scholar", "Residential (hostel + mess)"],
      },
      {
        name: "batchCode",
        label: "Batch code (if advised)",
        maxLength: 40,
      },
      {
        name: "duration",
        label: "Preferred duration",
        placeholder: "e.g. 6 months",
        maxLength: 40,
      },
      {
        name: "feePlan",
        label: "Fee plan",
        type: "select",
        options: ["One-time", "2 installments", "3 installments", "Not decided yet"],
      },
      {
        name: "concessionCategory",
        label: "Concession category",
        type: "select",
        options: ["General", "Serving / ex-serviceman ward", "Merit / written qualified"],
      },
    ],
  },
  {
    id: "personal",
    number: "02",
    title: "Candidate & guardian details",
    intro:
      "Name exactly as printed on the class 10 certificate. Fields marked * are required; the rest help the office prepare the admission record.",
    fields: [
      {
        name: "fullName",
        label: "Candidate full name (as per class 10 certificate)",
        required: true,
        wide: true,
        maxLength: 120,
      },
      { name: "dob", label: "Date of birth", type: "date", required: true },
      {
        name: "gender",
        label: "Gender",
        type: "select",
        options: ["Male", "Female", "Other"],
      },
      {
        name: "maritalStatus",
        label: "Marital status",
        type: "select",
        options: ["Unmarried", "Married"],
      },
      {
        name: "category",
        label: "Category",
        type: "select",
        options: ["General", "OBC", "SC", "ST", "EWS"],
      },
      { name: "domicileState", label: "Domicile state", maxLength: 60 },
      {
        name: "aadhaar",
        label: "Aadhaar number (optional)",
        maxLength: 14,
        help: "Optional. Used only for the academy's admission record; never published.",
      },
      { name: "identificationMark", label: "Identification mark", maxLength: 120 },
      { name: "fatherName", label: "Father's / guardian's name", maxLength: 120 },
      {
        name: "fatherOccupation",
        label: "Occupation & rank (if defence / police)",
        maxLength: 120,
      },
      { name: "motherName", label: "Mother's name", maxLength: 120 },
      {
        name: "annualIncome",
        label: "Annual family income",
        placeholder: "₹",
        maxLength: 30,
      },
      {
        name: "mobile",
        label: "Candidate mobile / WhatsApp",
        type: "tel",
        required: true,
        maxLength: 20,
        placeholder: "+91",
      },
      {
        name: "parentMobile",
        label: "Parent / emergency mobile",
        type: "tel",
        maxLength: 20,
        placeholder: "+91",
      },
      {
        name: "email",
        label: "Email address",
        type: "email",
        required: true,
        maxLength: 200,
      },
      {
        name: "localGuardian",
        label: "Local guardian (for hostel students)",
        maxLength: 160,
        placeholder: "Name and phone",
      },
      {
        name: "address",
        label: "Permanent address",
        type: "textarea",
        wide: true,
        maxLength: 300,
        placeholder: "House / village, post, tehsil",
      },
      { name: "district", label: "District", maxLength: 80 },
      { name: "state", label: "State", maxLength: 80 },
      { name: "pin", label: "PIN code", maxLength: 10 },
    ],
  },
  {
    id: "education",
    number: "03",
    title: "Education & achievements",
    intro:
      "Marks can be left blank where a result is awaited. Board, year and stream matter for the entry the candidate is targeting.",
    fields: [
      { name: "class10Board", label: "Class 10 board / school", maxLength: 120 },
      { name: "class10Year", label: "Class 10 passing year", maxLength: 10 },
      { name: "class10Percent", label: "Class 10 aggregate %", maxLength: 10 },
      { name: "class12Board", label: "Class 12 board / school", maxLength: 120 },
      { name: "class12Year", label: "Class 12 passing year", maxLength: 10 },
      {
        name: "class12Stream",
        label: "Class 12 stream / subjects",
        maxLength: 120,
        placeholder: "e.g. PCM",
      },
      { name: "class12Percent", label: "Class 12 aggregate %", maxLength: 10 },
      {
        name: "graduationCourse",
        label: "Graduation / diploma course",
        maxLength: 120,
      },
      { name: "graduationYear", label: "Graduation passing year", maxLength: 10 },
      { name: "graduationPercent", label: "Graduation aggregate %", maxLength: 10 },
      {
        name: "ncc",
        label: "NCC certificate",
        type: "select",
        options: ["None", "NCC A", "NCC B", "NCC C"],
      },
      {
        name: "sports",
        label: "Sports level",
        type: "select",
        options: ["None", "District", "State", "National"],
      },
      {
        name: "achievements",
        label: "Other achievements or notes",
        type: "textarea",
        wide: true,
        maxLength: 500,
      },
    ],
  },
];

export const ADMISSION_FIELDS: AdmissionField[] = ADMISSION_SECTIONS.flatMap(
  (section) => section.fields,
);

export const ADMISSION_FIELD_LABELS: Record<string, string> = Object.fromEntries(
  ADMISSION_FIELDS.map((field) => [field.name, field.label]),
);

export const REQUIRED_ADMISSION_FIELDS = ADMISSION_FIELDS.filter((field) => field.required).map(
  (field) => field.name,
);
