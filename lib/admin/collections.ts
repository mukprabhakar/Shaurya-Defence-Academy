import type { CollectionId } from "@/lib/content/types";

export type FieldType =
  | "text"
  | "textarea"
  | "richtext"
  | "number"
  | "checkbox"
  | "select"
  | "lines"
  | "image"
  | "json";

export type Field = {
  name: string;
  label: string;
  type: FieldType;
  help?: string;
  placeholder?: string;
  options?: { value: string; label: string }[];
  required?: boolean;
  templateKind?: "blog" | "notice";
};

export type CollectionConfig = {
  id: CollectionId;
  label: string;
  singular: string;
  description: string;
  titleField: string;
  metaFields: string[];
  publicHref: string;
  fields: Field[];
  /** Field that builds the public URL segment. Generated from the title when left blank. */
  slugField?: string;
};

const activeField: Field = {
  name: "active",
  label: "Published on the website",
  type: "checkbox",
  help: "Unpublished records stay in the admin panel and are hidden from the public page.",
};

const orderField: Field = {
  name: "order",
  label: "Display order",
  type: "number",
  help: "Lowest number appears first.",
};

const photoField: Field = {
  name: "photo",
  label: "Photograph URL",
  type: "image",
  help: "Upload an image (JPG, PNG, WebP, GIF, or AVIF up to 5 MB) or paste a /images/... path or https:// URL. Leave blank to show the appointment tile instead.",
};

export const collections: CollectionConfig[] = [
  {
    id: "leadership",
    label: "Leadership desks",
    singular: "Desk",
    description:
      "Messages from the Chairman, Managing Director and directors. These appear in the leadership section of the About page.",
    titleField: "role",
    metaFields: ["name", "appointment"],
    publicHref: "/about#leadership",
    fields: [
      {
        name: "role",
        label: "Role / desk",
        type: "text",
        required: true,
        placeholder: "Managing Director",
      },
      {
        name: "name",
        label: "Name",
        type: "text",
        help: "Optional. Published only when the academy confirms the appointment.",
      },
      {
        name: "appointment",
        label: "Responsibility line",
        type: "text",
        placeholder: "Academy operations, admissions and standards",
      },
      {
        name: "message",
        label: "Desk message",
        type: "textarea",
        required: true,
        help: "Separate paragraphs with a blank line.",
      },
      photoField,
      orderField,
      activeField,
    ],
  },
  {
    id: "team",
    label: "Team profiles",
    singular: "Profile",
    description:
      "Appointments, responsibilities and contact details published on the Team page, grouped by department.",
    titleField: "role",
    metaFields: ["department", "name"],
    publicHref: "/team",
    fields: [
      { name: "role", label: "Appointment / role", type: "text", required: true },
      {
        name: "name",
        label: "Name",
        type: "text",
        help: "Optional. A role-only profile is published without a name.",
      },
      {
        name: "department",
        label: "Department",
        type: "select",
        required: true,
        options: [
          { value: "LEADERSHIP", label: "Academy leadership" },
          { value: "ACADEMICS", label: "Academic faculty" },
          { value: "TRAINING", label: "Training & ground staff" },
          { value: "ADMINISTRATION", label: "Admissions & administration" },
        ],
      },
      { name: "focus", label: "One-line focus", type: "text", required: true },
      { name: "bio", label: "Responsibility detail", type: "textarea", required: true },
      photoField,
      { name: "email", label: "Email", type: "text" },
      { name: "phone", label: "Phone", type: "text" },
      orderField,
      activeField,
    ],
  },
  {
    id: "advisoryCommittee",
    label: "Advisory committee",
    singular: "Advisor",
    description:
      "Serving Indian Armed Forces, defence and government dignitaries guiding the academy. Published advisors appear in exact order on both /advisory-committee and the Homepage.",
    titleField: "name",
    metaFields: ["position", "service"],
    publicHref: "/advisory-committee",
    fields: [
      {
        name: "name",
        label: "Full name & rank",
        type: "text",
        required: true,
        placeholder: "Maj Gen (Dr.) R. K. Verma / Shri A. K. Sharma",
      },
      {
        name: "position",
        label: "Position in Indian Army / Government",
        type: "text",
        required: true,
        placeholder: "Serving Senior Officer, Indian Army / Defence Advisor, Govt. of India",
      },
      {
        name: "service",
        label: "Wing / Service branch",
        type: "text",
        placeholder: "Indian Army · Ministry of Defence · CAPF · Civil Services",
        help: "Optional badge shown alongside their appointment (e.g., Indian Army, Indian Air Force, Ministry of Defence).",
      },
      {
        name: "description",
        label: "Profile description",
        type: "textarea",
        required: true,
        help: "Service profile, domain expertise, and advisory role at the academy. Separate paragraphs with a blank line.",
      },
      photoField,
      orderField,
      activeField,
    ],
  },
  {
    id: "gallery",
    label: "Gallery",
    singular: "Image",
    description:
      "Photographs and plates shown on the Gallery page. Images of cadets are published only with consent.",
    titleField: "title",
    metaFields: ["category", "year"],
    publicHref: "/gallery",
    fields: [
      { name: "title", label: "Title", type: "text", required: true },
      {
        name: "category",
        label: "Category",
        type: "select",
        required: true,
        options: [
          { value: "Training", label: "Training" },
          { value: "Campus", label: "Campus" },
          { value: "Academics", label: "Academics" },
          { value: "Ceremony", label: "Ceremony" },
        ],
      },
      {
        name: "image",
        label: "Image URL",
        type: "image",
        required: true,
        help: "A path inside /public (for example /images/gallery/track.jpg) or an external https URL.",
      },
      { name: "caption", label: "Caption", type: "textarea", required: true },
      {
        name: "aspect",
        label: "Tile shape",
        type: "select",
        options: [
          { value: "landscape", label: "Landscape" },
          { value: "portrait", label: "Portrait" },
          { value: "square", label: "Square" },
        ],
      },
      {
        name: "year",
        label: "Label / cycle",
        type: "text",
        help: "Shown beside the category, for example 2026 or Training estate.",
      },
      orderField,
      activeField,
    ],
  },
  {
    id: "results",
    label: "Results",
    singular: "Result",
    description:
      "Verified selection records for the Results page. Publish only where a recommendation letter, merit-list entry or joining letter is held.",
    titleField: "studentName",
    metaFields: ["exam", "year", "achievement"],
    publicHref: "/results",
    fields: [
      {
        name: "studentName",
        label: "Candidate name",
        type: "text",
        help: "Leave blank to publish the record with the name withheld.",
      },
      { name: "exam", label: "Examination", type: "text", required: true },
      { name: "year", label: "Cycle / year", type: "text", required: true },
      { name: "achievement", label: "Outcome", type: "text", required: true },
      {
        name: "note",
        label: "Note",
        type: "textarea",
        help: "Academy, branch or service allotted. Do not include personal contact details.",
      },
      photoField,
      { name: "order", label: "Display order", type: "number", help: "Lowest number appears first." },
      activeField,
    ],
  },
  {
    id: "facilities",
    label: "Training estate",
    singular: "Facility",
    description:
      "Grounds, track, obstacle area, strength equipment and screening rooms shown on the Physical Training page.",
    titleField: "title",
    metaFields: ["category"],
    publicHref: "/physical-training#training-estate",
    fields: [
      { name: "title", label: "Facility name", type: "text", required: true },
      {
        name: "category",
        label: "Category",
        type: "text",
        required: true,
        placeholder: "Endurance, Strength, Screening…",
      },
      { name: "detail", label: "Description", type: "textarea", required: true },
      {
        name: "specs",
        label: "Equipment & markings",
        type: "lines",
        help: "One item per line.",
      },
      { name: "image", label: "Image or plate URL", type: "image", required: true },
      orderField,
      activeField,
    ],
  },
  {
    id: "blog",
    label: "Blog",
    singular: "Article",
    description:
      "Guidance articles published on the Blog page. Every article carries an author role line, so accountability is visible on the public page.",
    titleField: "title",
    metaFields: ["category", "author", "date"],
    publicHref: "/blog",
    slugField: "slug",
    fields: [
      { name: "title", label: "Title", type: "text", required: true },
      {
        name: "slug",
        label: "URL slug",
        type: "text",
        help: "Lowercase words joined by hyphens. Left blank, it is generated from the title.",
        placeholder: "reading-a-physical-efficiency-test",
      },
      {
        name: "category",
        label: "Category",
        type: "select",
        required: true,
        options: [
          { value: "Guidance", label: "Guidance" },
          { value: "Training", label: "Training" },
          { value: "Interview", label: "Interview" },
          { value: "Academy", label: "Academy" },
        ],
      },
      {
        name: "excerpt",
        label: "Standfirst / excerpt",
        type: "textarea",
        required: true,
        help: "One or two sentences shown on the Blog page.",
      },
      {
        name: "body",
        label: "Article body",
        type: "richtext",
        required: true,
        help: "Use the formatting toolbar, paste clean HTML (<h2>, <p>, <ul>, <table>, <blockquote>), or write Markdown. Use Split view or Live preview to check the layout before saving.",
      },
      {
        name: "author",
        label: "Author",
        type: "text",
        help: "A person or desk, for example Academy Editorial Desk.",
      },
      {
        name: "authorRole",
        label: "Author role",
        type: "text",
        help: "Shown beside the author, for example Admissions & standards.",
      },
      {
        name: "date",
        label: "Publication date",
        type: "text",
        required: true,
        placeholder: "2026-03-04",
        help: "YYYY-MM-DD. Used for ordering and the date line.",
      },
      {
        name: "image",
        label: "Header image URL",
        type: "image",
        help: "Optional. Upload an image directly (JPG, PNG, WebP, GIF, AVIF up to 5 MB), or paste a /images path or https:// URL.",
      },
      {
        name: "featured",
        label: "Feature at the top of the Blog page",
        type: "checkbox",
        help: "Only the newest featured article is highlighted.",
      },
      orderField,
      activeField,
    ],
  },
  {
    id: "news",
    label: "News",
    singular: "Notice",
    description:
      "Short academy notices published on the News page — admission updates, examination notices and administrative announcements.",
    titleField: "title",
    metaFields: ["category", "date"],
    publicHref: "/news",
    slugField: "slug",
    fields: [
      { name: "title", label: "Notice title", type: "text", required: true },
      {
        name: "slug",
        label: "URL slug",
        type: "text",
        help: "Lowercase words joined by hyphens. Left blank, it is generated from the title.",
      },
      {
        name: "category",
        label: "Category",
        type: "select",
        required: true,
        options: [
          { value: "Notice", label: "Notice" },
          { value: "Admission", label: "Admission" },
          { value: "Examination", label: "Examination" },
          { value: "Academy", label: "Academy" },
        ],
      },
      { name: "summary", label: "Summary", type: "textarea", required: true },
      {
        name: "body",
        label: "Notice detail",
        type: "richtext",
        templateKind: "notice",
        required: true,
        help: "Use the formatting toolbar, paste clean HTML (<h2>, <p>, <ul>, <table>, <blockquote>), upload inline images, or write Markdown. Use Split view or Live preview to check the layout before saving.",
      },
      {
        name: "date",
        label: "Publication date",
        type: "text",
        required: true,
        placeholder: "2026-03-04",
        help: "YYYY-MM-DD. Used for ordering and the date line.",
      },
      {
        name: "pinned",
        label: "Pin to the top of the News page",
        type: "checkbox",
        help: "Pinned notices stay above newer items until unpinned.",
      },
      orderField,
      activeField,
    ],
  },
  {
    id: "legal",
    label: "Legal & policies",
    singular: "Document",
    description:
      "Privacy notice, grievance redressal, terms of use and cookie notice, published at /policies. Revising a document here updates the public page immediately — no redeploy. Keep the wording aligned with the Digital Personal Data Protection Act, 2023 and the Information Technology Act, 2000.",
    titleField: "title",
    metaFields: ["slug", "updated"],
    publicHref: "/policies",
    slugField: "slug",
    fields: [
      { name: "title", label: "Document title", type: "text", required: true },
      {
        name: "slug",
        label: "URL slug",
        type: "text",
        required: true,
        help: "/privacy, /grievance and /terms read these slugs: privacy-policy, grievance-redressal, terms-of-use. Changing a slug changes the /policies address.",
      },
      {
        name: "summary",
        label: "Summary",
        type: "textarea",
        required: true,
        help: "One or two sentences shown on the Policies index and beside search results.",
      },
      {
        name: "body",
        label: "Document body",
        type: "textarea",
        required: true,
        help: "Separate paragraphs with a blank line. Start a section heading with ## and a bullet with - at the start of a line.",
      },
      {
        name: "updated",
        label: "Last updated",
        type: "text",
        required: true,
        placeholder: "2026-11-20",
        help: "YYYY-MM-DD. Shown at the top and bottom of the published document.",
      },
      orderField,
      activeField,
    ],
  },
  {
    id: "categories",
    label: "Examination families",
    singular: "Family",
    description:
      "The five families used to group the examination directory, the mega menu and the footer.",
    titleField: "label",
    metaFields: ["code", "title"],
    publicHref: "/exams",
    fields: [
      {
        name: "id",
        label: "Family id",
        type: "select",
        required: true,
        help: "Referenced by examination records and the ?category= filter.",
        options: [
          { value: "officer", label: "officer" },
          { value: "soldier", label: "soldier" },
          { value: "capf", label: "capf" },
          { value: "police", label: "police" },
          { value: "school", label: "school" },
        ],
      },
      { name: "code", label: "Index code", type: "text", required: true, placeholder: "A" },
      { name: "label", label: "Short label", type: "text", required: true },
      { name: "title", label: "Full title", type: "text", required: true },
      { name: "blurb", label: "One-line summary", type: "textarea", required: true },
      { name: "detail", label: "Family detail", type: "textarea", required: true },
      orderField,
      activeField,
    ],
  },
  {
    id: "exams",
    label: "Examinations",
    singular: "Examination",
    description:
      "Every entry in the examination directory. These records drive the directory, detail pages, admission form, header mega menu and sitemap.",
    titleField: "name",
    metaFields: ["category", "age"],
    publicHref: "/exams",
    slugField: "slug",
    fields: [
      { name: "name", label: "Examination name", type: "text", required: true },
      {
        name: "slug",
        label: "URL slug",
        type: "text",
        help: "Left blank, it is generated from the name.",
      },
      { name: "short", label: "Full / short name", type: "text", required: true },
      {
        name: "category",
        label: "Family id",
        type: "text",
        required: true,
        placeholder: "officer",
        help: "Must match a family id: officer, soldier, capf, police or school.",
      },
      {
        name: "forces",
        label: "Forces",
        type: "json",
        help: 'JSON array, for example ["Army", "Navy"].',
      },
      { name: "body", label: "Conducting authority", type: "text", required: true },
      { name: "posts", label: "Posts / branches", type: "text", required: true },
      { name: "age", label: "Age eligibility", type: "text", required: true },
      {
        name: "ageBands",
        label: "Age bands",
        type: "json",
        help: 'JSON array of: school, 17-21, 20-25, 25+.',
      },
      { name: "qualification", label: "Qualification", type: "text", required: true },
      {
        name: "levels",
        label: "Qualification levels",
        type: "json",
        help: 'JSON array of: school, class10, class12, graduate.',
      },
      {
        name: "written",
        label: "Written papers",
        type: "json",
        help: 'JSON array, for example [{"paper":"Paper I","detail":"300 marks"}].',
      },
      {
        name: "selection",
        label: "Selection stages",
        type: "json",
        help: "JSON array of stage descriptions, in order.",
      },
      { name: "interview", label: "Interview requirements", type: "textarea", required: true },
      {
        name: "physical",
        label: "Physical standards",
        type: "json",
        help: 'JSON array, for example [{"label":"Height","value":"157.5 cm"}].',
      },
      { name: "medical", label: "Medical requirements", type: "textarea", required: true },
      {
        name: "program",
        label: "Academy program slug",
        type: "text",
        required: true,
        placeholder: "officer-entry",
      },
      { name: "summary", label: "Summary", type: "textarea", required: true },
      {
        name: "notes",
        label: "Notes",
        type: "json",
        help: "Optional JSON array of short notes.",
      },
      { name: "verify", label: "Verification note", type: "text" },
      orderField,
      activeField,
    ],
  },
  {
    id: "programs",
    label: "Training programs",
    singular: "Program",
    description:
      "The training tracks published on the Programs page and the homepage. Phases and outcomes are structured JSON.",
    titleField: "title",
    metaFields: ["subtitle", "entry"],
    publicHref: "/programs",
    slugField: "slug",
    fields: [
      { name: "title", label: "Program title", type: "text", required: true },
      {
        name: "slug",
        label: "URL slug",
        type: "text",
        help: "Left blank, it is generated from the title. Used as the page anchor.",
      },
      { name: "index", label: "Index number", type: "text", required: true, placeholder: "01" },
      { name: "subtitle", label: "Examinations line", type: "text", required: true },
      { name: "entry", label: "Entry level", type: "text", required: true },
      {
        name: "exams",
        label: "Examinations covered",
        type: "lines",
        help: "One examination per line.",
      },
      { name: "summary", label: "Summary", type: "textarea", required: true },
      {
        name: "phases",
        label: "Program phases",
        type: "json",
        help: 'JSON array, for example [{"label":"Academic core","focus":["Maths","English"]}].',
      },
      {
        name: "outcomes",
        label: "Outcomes",
        type: "lines",
        help: "One outcome per line.",
      },
      orderField,
      activeField,
    ],
  },
  {
    id: "trainingModules",
    label: "Training modules",
    singular: "Module",
    description:
      "The ground disciplines published on the Physical Training page, with their session emphasis.",
    titleField: "title",
    metaFields: ["eyebrow", "emphasis"],
    publicHref: "/physical-training",
    slugField: "slug",
    fields: [
      { name: "title", label: "Module title", type: "text", required: true },
      {
        name: "slug",
        label: "Slug",
        type: "text",
        help: "Left blank, it is generated from the title.",
      },
      { name: "eyebrow", label: "Eyebrow label", type: "text", required: true },
      { name: "body", label: "Description", type: "textarea", required: true },
      {
        name: "emphasis",
        label: "Session emphasis (%)",
        type: "number",
        help: "0–100. Describes how the academy weights the discipline; not a fitness measure.",
      },
      { name: "detail", label: "Detail items", type: "lines", help: "One item per line." },
      orderField,
      activeField,
    ],
  },
  {
    id: "fitnessProtocols",
    label: "Fitness protocols",
    singular: "Protocol",
    description:
      "What each service tests, as published in the Physical Training table. Nothing is shown that the guide does not state.",
    titleField: "force",
    metaFields: ["test"],
    publicHref: "/physical-training",
    fields: [
      { name: "force", label: "Force / entry", type: "text", required: true },
      { name: "test", label: "Test stage", type: "text", required: true },
      {
        name: "detail",
        label: "Components",
        type: "lines",
        help: "One component per line.",
      },
      orderField,
      activeField,
    ],
  },
  {
    id: "screeningChecks",
    label: "Screening checks",
    singular: "Check",
    description:
      "The preliminary measurements recorded at admission, shown on the Physical Training page.",
    titleField: "title",
    metaFields: ["detail"],
    publicHref: "/physical-training",
    fields: [
      { name: "title", label: "Check", type: "text", required: true },
      { name: "detail", label: "What is recorded", type: "textarea", required: true },
      orderField,
      activeField,
    ],
  },
  {
    id: "schedule",
    label: "Daily schedule",
    singular: "Slot",
    description:
      "The indicative training day published on the Physical Training page, in time order.",
    titleField: "block",
    metaFields: ["slot"],
    publicHref: "/physical-training",
    fields: [
      { name: "slot", label: "Time", type: "text", required: true, placeholder: "05:45" },
      { name: "block", label: "Block", type: "text", required: true },
      { name: "detail", label: "What happens", type: "textarea", required: true },
      orderField,
      activeField,
    ],
  },
  {
    id: "faqs",
    label: "FAQs",
    singular: "Question",
    description:
      "Questions published on the homepage and structured as FAQ data for search engines.",
    titleField: "question",
    metaFields: ["group"],
    publicHref: "/",
    fields: [
      { name: "question", label: "Question", type: "text", required: true },
      { name: "answer", label: "Answer", type: "textarea", required: true },
      {
        name: "group",
        label: "Group",
        type: "select",
        required: true,
        options: [
          { value: "admission", label: "Admission" },
          { value: "exams", label: "Examinations" },
          { value: "training", label: "Training" },
        ],
      },
      orderField,
      activeField,
    ],
  },
  {
    id: "stats",
    label: "Programme facts",
    singular: "Fact",
    description:
      "The counters on the homepage hero and the programme-at-a-glance panel. These describe coverage, not performance claims.",
    titleField: "label",
    metaFields: ["value", "suffix"],
    publicHref: "/",
    fields: [
      { name: "label", label: "Label", type: "text", required: true },
      { name: "value", label: "Value", type: "number", required: true },
      { name: "suffix", label: "Suffix", type: "text", placeholder: " days" },
      { name: "detail", label: "Detail line", type: "textarea" },
      orderField,
      activeField,
    ],
  },
  {
    id: "batches",
    label: "Upcoming batches",
    singular: "Batch",
    description:
      "The batch cards on the homepage. Dates and seat availability are issued by the admissions office, not invented here.",
    titleField: "title",
    metaFields: ["entry", "status"],
    publicHref: "/",
    fields: [
      { name: "title", label: "Batch title", type: "text", required: true },
      { name: "entry", label: "Entry level", type: "text", required: true },
      { name: "status", label: "Status", type: "text", required: true },
      { name: "note", label: "Note", type: "textarea", required: true },
      orderField,
      activeField,
    ],
  },
  {
    id: "testimonials",
    label: "Testimonials",
    singular: "Testimonial",
    description:
      "Student accounts. Publish one only where written consent is held — the homepage shows an empty state until then.",
    titleField: "name",
    metaFields: ["entry", "year"],
    publicHref: "/",
    fields: [
      { name: "quote", label: "Quote", type: "textarea", required: true },
      { name: "name", label: "Student name", type: "text", required: true },
      { name: "entry", label: "Entry", type: "text", required: true },
      { name: "year", label: "Year / cycle", type: "text", required: true },
      orderField,
      activeField,
    ],
  },
  {
    id: "fees",
    label: "Fees & add-ons",
    singular: "Fee line",
    description:
      "Track fees, durations and standalone add-on modules published on the Fees page.",
    titleField: "title",
    metaFields: ["group", "duration"],
    publicHref: "/fees",
    fields: [
      { name: "title", label: "Track / module name", type: "text", required: true },
      {
        name: "group",
        label: "Type",
        type: "select",
        required: true,
        options: [
          { value: "Track", label: "Training track" },
          { value: "Add-on", label: "Add-on module" },
        ],
      },
      {
        name: "exams",
        label: "Examinations covered",
        type: "textarea",
        help: "Entries this track prepares a candidate for.",
      },
      { name: "duration", label: "Duration & intake", type: "textarea" },
      {
        name: "delivery",
        label: "Daily schedule & delivery",
        type: "textarea",
        help: "Hours per day, drill times and mock-test rhythm.",
      },
      {
        name: "scholarFee",
        label: "Day-scholar fee",
        type: "text",
        required: true,
        help: "Tuition and PT. Quote the band, for example ₹55,000–₹75,000.",
      },
      {
        name: "residentialFee",
        label: "Residential fee",
        type: "text",
        required: true,
        help: "Tuition, hostel and mess. Say \"Not offered\" for day modules.",
      },
      orderField,
      activeField,
    ],
  },
  {
    id: "feeTerms",
    label: "Fee terms",
    singular: "Fee term",
    description:
      "Installment options, registration and hostel charges, and the refund and transfer rules published on the Fees page.",
    titleField: "title",
    metaFields: ["group"],
    publicHref: "/fees#policies",
    fields: [
      { name: "title", label: "Clause", type: "text", required: true },
      {
        name: "group",
        label: "Section",
        type: "select",
        required: true,
        options: [
          { value: "Instalments", label: "Installment options" },
          { value: "Kit & hostel", label: "Kit & hostel charges" },
          { value: "Refund & transfer", label: "Refund & transfer" },
        ],
      },
      { name: "detail", label: "Detail", type: "textarea", required: true },
      orderField,
      activeField,
    ],
  },
  {
    id: "scholarships",
    label: "Scholarships",
    singular: "Concession",
    description: "Fee concession and scholarship matrix published on the Fees page.",
    titleField: "category",
    metaFields: ["concession"],
    publicHref: "/fees#scholarships",
    fields: [
      { name: "category", label: "Eligibility category", type: "text", required: true },
      {
        name: "document",
        label: "Document required",
        type: "textarea",
        required: true,
      },
      { name: "concession", label: "Concession", type: "text", required: true },
      orderField,
      activeField,
    ],
  },
  {
    id: "rules",
    label: "Handbook rules",
    singular: "Rule",
    description:
      "Code of conduct and weekly routine published in the Cadet Handbook.",
    titleField: "title",
    metaFields: ["group"],
    publicHref: "/handbook#conduct",
    fields: [
      { name: "title", label: "Rule", type: "text", required: true },
      {
        name: "group",
        label: "Section",
        type: "select",
        required: true,
        options: [
          { value: "Attendance", label: "Attendance & leave" },
          { value: "Turnout & grooming", label: "Turnout & grooming" },
          { value: "Academics", label: "Academics & integrity" },
          { value: "Phones & devices", label: "Phones & devices" },
          { value: "Hostel & mess", label: "Hostel & mess" },
          { value: "Zero tolerance", label: "Zero-tolerance offences" },
          { value: "Weekly routine", label: "Weekly routine" },
        ],
      },
      { name: "detail", label: "Detail", type: "textarea", required: true },
      orderField,
      activeField,
    ],
  },
  {
    id: "messMenu",
    label: "Mess menu",
    singular: "Mess day",
    description: "Seven-day nutrition plan published in the Cadet Handbook.",
    titleField: "day",
    metaFields: ["breakfast"],
    publicHref: "/handbook#mess",
    fields: [
      { name: "day", label: "Day", type: "text", required: true },
      { name: "prePT", label: "Pre-PT (04:45)", type: "text" },
      { name: "breakfast", label: "Breakfast", type: "textarea" },
      { name: "lunch", label: "Lunch", type: "textarea" },
      { name: "dinner", label: "Dinner", type: "textarea" },
      orderField,
      activeField,
    ],
  },
  {
    id: "kitItems",
    label: "Kit checklist",
    singular: "Kit item",
    description: "Hostel and training kit checklist published in the Cadet Handbook.",
    titleField: "item",
    metaFields: ["group"],
    publicHref: "/handbook#kit",
    fields: [
      { name: "item", label: "Item", type: "textarea", required: true },
      {
        name: "group",
        label: "List",
        type: "select",
        required: true,
        options: [
          { value: "Training & academic", label: "Training & academic kit" },
          { value: "Personal & hostel", label: "Personal & hostel essentials" },
        ],
      },
      orderField,
      activeField,
    ],
  },
  {
    id: "pages",
    label: "Page copy",
    singular: "Page",
    description:
      "Eyebrow, headline, intro and section headings for every public page. Text saved here replaces the wording built into the page.",
    titleField: "label",
    metaFields: ["key"],
    publicHref: "/",
    fields: [
      {
        name: "key",
        label: "Page key",
        type: "text",
        required: true,
        help: "Route key the page looks up: fees, handbook, programs, exams, admission, physical-training, about, results, gallery, blog, news, team, eligibility-calculator.",
      },
      { name: "label", label: "Admin label", type: "text", required: true },
      { name: "eyebrow", label: "Eyebrow", type: "text" },
      {
        name: "headline",
        label: "Headline",
        type: "lines",
        help: "One line per row; each row renders on its own line.",
      },
      { name: "intro", label: "Intro paragraph", type: "textarea" },
      {
        name: "sections",
        label: "Section headings (JSON)",
        type: "json",
        help: 'Array of { "key", "eyebrow", "heading", "note" }. Fees keys: tracks, addons, policies, scholarships. Handbook keys: conduct, routine, mess, kit.',
      },
      orderField,
      activeField,
    ],
  },
];

/** Fields for the academy-wide settings singleton (Admin → Site settings). */
export const settingFields: Field[] = [
  { name: "name", label: "Academy name", type: "text", required: true },
  { name: "shortName", label: "Short name", type: "text", required: true },
  { name: "tagline", label: "Tagline", type: "text", required: true },
  {
    name: "description",
    label: "Site description",
    type: "textarea",
    required: true,
    help: "Used in metadata, social previews and structured data.",
  },
  {
    name: "url",
    label: "Canonical site URL",
    type: "text",
    required: true,
    placeholder: "https://aharadadefenceacademy.com",
    help: "Used for metadata, sitemap, robots and structured data. No trailing slash.",
  },
  { name: "email", label: "Admissions email", type: "text", required: true },
  { name: "phone", label: "Phone (display)", type: "text", required: true },
  {
    name: "phoneHref",
    label: "Phone (tel: link)",
    type: "text",
    required: true,
    placeholder: "tel:+919876543210",
  },
  { name: "landline", label: "Landline (display)", type: "text" },
  {
    name: "landlineHref",
    label: "Landline (tel: link)",
    type: "text",
    placeholder: "tel:+911212992399",
  },
  {
    name: "addressLines",
    label: "Address lines",
    type: "lines",
    help: "One line per row in the footer and admission page.",
  },
  {
    name: "contactIsPlaceholder",
    label: "Show the placeholder contact note",
    type: "checkbox",
    help: "Turn this off once the real contact details are published.",
  },
  {
    name: "announcement",
    label: "Top-bar announcement",
    type: "text",
    help: "Shown in the thin bar above the header.",
  },
  { name: "announcementLinkLabel", label: "Announcement link label", type: "text" },
  { name: "announcementHref", label: "Announcement link", type: "text" },
  { name: "heroEyebrow", label: "Hero eyebrow", type: "text" },
  {
    name: "heroTitle",
    label: "Hero headline",
    type: "lines",
    help: "One line per row, for example Discipline. / Courage. / Honour.",
  },
  { name: "heroPromise", label: "Hero promise line", type: "text" },
  { name: "heroIntro", label: "Hero introduction", type: "textarea" },
  { name: "heroCoordinates", label: "Hero coordinates", type: "text" },
  { name: "disclaimer", label: "Verification disclaimer", type: "textarea", required: true },
  {
    name: "screeningDisclaimer",
    label: "Screening disclaimer",
    type: "textarea",
    required: true,
  },
  {
    name: "grievanceOfficer",
    label: "Grievance officer (name / designation)",
    type: "text",
    help: "Published on /grievance as the officer appointed for data protection grievances under the DPDP Act, 2023. Use the appointed person's name and designation once confirmed.",
  },
  {
    name: "grievanceEmail",
    label: "Grievance officer email",
    type: "text",
    placeholder: "grievance@aharadadefenceacademy.com",
  },
  {
    name: "grievancePhone",
    label: "Grievance officer phone",
    type: "text",
  },
  {
    name: "grievanceResponseDays",
    label: "Grievance response target (days)",
    type: "text",
    placeholder: "30",
    help: "Shown to complainants. The statutory time limits under the DPDP Act and its rules always prevail.",
  },
  {
    name: "socialFacebook",
    label: "Facebook page URL",
    type: "text",
    placeholder: "https://facebook.com/your-page",
    help: "Shown as an icon in the footer. Leave blank to hide it. Must start with http:// or https://.",
  },
  {
    name: "socialLinkedin",
    label: "LinkedIn page URL",
    type: "text",
    placeholder: "https://linkedin.com/company/your-page",
    help: "Footer icon. Leave blank to hide it.",
  },
  {
    name: "socialInstagram",
    label: "Instagram profile URL",
    type: "text",
    placeholder: "https://instagram.com/your-handle",
    help: "Footer icon. Leave blank to hide it.",
  },
  {
    name: "socialYoutube",
    label: "YouTube channel URL",
    type: "text",
    placeholder: "https://youtube.com/@your-channel",
    help: "Footer icon. Leave blank to hide it.",
  },
  {
    name: "socialTwitter",
    label: "X (Twitter) profile URL",
    type: "text",
    placeholder: "https://x.com/your-handle",
    help: "Footer icon. Leave blank to hide it.",
  },
];

export const collectionById = (id: string) => collections.find((item) => item.id === id);

export const defaultValues = (config: CollectionConfig): Record<string, unknown> => {
  const values: Record<string, unknown> = {};
  for (const field of config.fields) {
    if (field.type === "checkbox") values[field.name] = field.name === "active";
    else if (field.type === "number") values[field.name] = 0;
    else if (field.type === "lines") values[field.name] = [];
    else if (field.type === "select") values[field.name] = field.options?.[0]?.value ?? "";
    else values[field.name] = "";
  }
  return values;
};
