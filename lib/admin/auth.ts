import "server-only";
import { createHash, createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import type { AdminRole, AdminUser } from "./roles";
import { canManageCollection, canManageSettings, canViewEnquiries } from "./roles";
import type { CollectionId } from "@/lib/content/types";

/**
 * Admin session handling.
 *
 * Accounts are configured with environment variables and each carries a role:
 *
 *   ADMIN_EMAIL / ADMIN_PASSWORD                     → Super Admin
 *   MANAGING_LEAD_EMAIL / MANAGING_LEAD_PASSWORD     → Managing Lead
 *   BLOG_EDITOR_EMAIL / BLOG_EDITOR_PASSWORD         → Blog Editor
 *
 * The session is an HMAC-signed, httpOnly cookie with a 12-hour expiry — no
 * client-readable token, no credentials in the browser bundle. The role is
 * re-read from the account list on every request, so changing a variable takes
 * effect on the next page load.
 */

export type { AdminRole, AdminUser };

export const ADMIN_COOKIE = "shaurya_admin";
const MAX_AGE = 60 * 60 * 12;

type Account = {
  email: string;
  password: string;
  name: string;
  role: AdminRole;
};

const secret = () =>
  process.env.AUTH_SECRET ?? "shaurya-defence-development-secret-change-before-launch";

const sign = (value: string) => createHmac("sha256", secret()).update(value).digest("base64url");
const digest = (value: string) => createHash("sha256").update(value).digest();

/** Configured accounts. Defaults exist so the panel is usable before deployment. */
export function adminAccounts(): Account[] {
  return [
    {
      email: process.env.ADMIN_EMAIL ?? "admin@shaurya-defence.example",
      password: process.env.ADMIN_PASSWORD ?? "Shaurya@2026",
      name: "Academy Administrator",
      role: "SUPER_ADMIN",
    },
    {
      email: process.env.MANAGING_LEAD_EMAIL ?? "lead@shaurya-defence.example",
      password: process.env.MANAGING_LEAD_PASSWORD ?? "Shaurya@Lead2026",
      name: "Managing Lead",
      role: "MANAGING_LEAD",
    },
    {
      email: process.env.BLOG_EDITOR_EMAIL ?? "editor@shaurya-defence.example",
      password: process.env.BLOG_EDITOR_PASSWORD ?? "Shaurya@Blog2026",
      name: "Blog Editor",
      role: "BLOG_EDITOR",
    },
  ];
}

/** Returns the matching account when both fields are correct, otherwise null. */
export function authenticate(email: string, password: string): Account | null {
  const normalised = email.trim().toLowerCase();
  const account = adminAccounts().find(
    (item) => item.email.trim().toLowerCase() === normalised,
  );

  if (!account) {
    // Compare against a fixed value so a missing account costs the same work.
    timingSafeEqual(digest(password), digest("\u0000no-account"));
    return null;
  }

  const passwordMatch = timingSafeEqual(digest(password), digest(account.password));
  return passwordMatch ? account : null;
}

export function createSession(account: Account) {
  const payload = Buffer.from(
    JSON.stringify({
      email: account.email,
      role: account.role,
      exp: Date.now() + MAX_AGE * 1000,
    }),
  ).toString("base64url");

  cookies().set(ADMIN_COOKIE, `${payload}.${sign(payload)}`, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: MAX_AGE,
  });
}

export function getSession(): AdminUser | null {
  const token = cookies().get(ADMIN_COOKIE)?.value;
  if (!token) return null;

  const [payload, signature] = token.split(".");
  if (!payload || !signature) return null;

  const expected = sign(payload);
  const actual = Buffer.from(signature);
  const computed = Buffer.from(expected);
  if (actual.length !== computed.length || !timingSafeEqual(actual, computed)) return null;

  try {
    const data = JSON.parse(Buffer.from(payload, "base64url").toString("utf8")) as {
      email?: string;
      exp?: number;
    };
    if (!data.email || !data.exp || data.exp < Date.now()) return null;

    const account = adminAccounts().find(
      (item) => item.email.trim().toLowerCase() === data.email!.trim().toLowerCase(),
    );
    if (!account) return null;

    return { email: account.email, name: account.name, role: account.role };
  } catch {
    return null;
  }
}

export function requireAdmin(): AdminUser {
  const session = getSession();
  if (!session) redirect("/admin/login");
  return session;
}

/** Server-side guard for a content section. */
export function requireCollectionAccess(collection: CollectionId): AdminUser {
  const user = requireAdmin();
  if (!canManageCollection(user.role, collection)) redirect("/admin?error=forbidden");
  return user;
}

/** Server-side guard for the academy settings singleton. */
export function requireSettingsAccess(): AdminUser {
  const user = requireAdmin();
  if (!canManageSettings(user.role)) redirect("/admin?error=forbidden");
  return user;
}

/** Server-side guard for the candidate enquiry inbox. */
export function requireEnquiryAccess(): AdminUser {
  const user = requireAdmin();
  if (!canViewEnquiries(user.role)) redirect("/admin?error=forbidden");
  return user;
}

export function destroySession() {
  cookies().delete(ADMIN_COOKIE);
}
