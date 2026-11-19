import type { CollectionId } from "@/lib/content/types";

export type FieldType =
  | "text"
  | "textarea"
  | "number"
  | "checkbox"
  | "select"
  | "lines"
  | "image";

export type Field = {
  name: string;
  label: string;
  type: FieldType;
  help?: string;
  placeholder?: string;
  options?: { value: string; label: string }[];
  required?: boolean;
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
  help: "Paste an image path from /images or an external https URL. Leave blank to show the appointment tile instead.",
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
        type: "textarea",
        required: true,
        help: "Separate paragraphs with a blank line.",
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
        help: "Optional. A path inside /public or an external https URL.",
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
        type: "textarea",
        required: true,
        help: "Separate paragraphs with a blank line.",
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
