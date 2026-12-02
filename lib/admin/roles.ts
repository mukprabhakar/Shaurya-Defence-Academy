import type { CollectionId } from "@/lib/content/types";

/**
 * Administration roles.
 *
 * Kept free of server-only imports so the admin shell (a client component) can
 * filter its navigation with the same rules the server enforces.
 */

export type AdminRole = "SUPER_ADMIN" | "MANAGING_LEAD" | "BLOG_EDITOR";

export type AdminUser = {
  email: string;
  name: string;
  role: AdminRole;
};

export const allCollections: CollectionId[] = [
  "leadership",
  "team",
  "advisoryCommittee",
  "gallery",
  "results",
  "facilities",
  "blog",
  "news",
  "categories",
  "exams",
  "programs",
  "trainingModules",
  "fitnessProtocols",
  "screeningChecks",
  "schedule",
  "faqs",
  "stats",
  "batches",
  "testimonials",
  "fees",
  "feeTerms",
  "scholarships",
  "rules",
  "messMenu",
  "kitItems",
  "pages",
  "legal",
];

export const roleLabels: Record<AdminRole, string> = {
  SUPER_ADMIN: "Super Admin",
  MANAGING_LEAD: "Managing Lead",
  BLOG_EDITOR: "Blog Editor",
};

export const roleDescriptions: Record<AdminRole, string> = {
  SUPER_ADMIN:
    "Every section, including leadership desks, academy settings and the enquiry inbox.",
  MANAGING_LEAD:
    "Academy content, directory and enquiry inbox. Leadership desks and site settings stay with the Super Admin.",
  BLOG_EDITOR: "Blog posts and news notices only.",
};

/**
 * Collections each role may edit. The server checks this on every save and
 * delete, and the navigation is filtered from the same map.
 */
const roleCollections: Record<AdminRole, CollectionId[]> = {
  SUPER_ADMIN: allCollections,
  MANAGING_LEAD: [
    "team",
    "advisoryCommittee",
    "gallery",
    "results",
    "facilities",
    "blog",
    "news",
    "categories",
    "exams",
    "programs",
    "trainingModules",
    "fitnessProtocols",
    "screeningChecks",
    "schedule",
    "faqs",
    "stats",
    "batches",
    "testimonials",
    "fees",
    "feeTerms",
    "scholarships",
    "rules",
    "messMenu",
    "kitItems",
    "pages",
    "legal",
  ],
  BLOG_EDITOR: ["blog", "news"],
};

export function canManageCollection(role: AdminRole, collection: CollectionId): boolean {
  return roleCollections[role]?.includes(collection) ?? false;
}

export function manageableCollections(role: AdminRole): CollectionId[] {
  return roleCollections[role] ?? [];
}

/** @deprecated Typo alias preserved for backward compatibility */
export const managebleCollections = manageableCollections;

/** Only the Super Admin and Managing Lead see candidate contact details. */
export function canViewEnquiries(role: AdminRole): boolean {
  return role !== "BLOG_EDITOR";
}

/** Academy identity and contact details are Super-Admin only. */
export function canManageSettings(role: AdminRole): boolean {
  return role === "SUPER_ADMIN";
}
