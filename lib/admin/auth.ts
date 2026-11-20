import "server-only";
import { createHash, createHmac, timingSafeEqual } from "node:crypto";
import {
  burnPasswordCheck,
  clearDualLoginFailures,
  clearLoginFailures,
  hashPassword,
  isDualLoginThrottled,
  isLoginThrottled,
  recordDualLoginFailure,
  recordLoginFailure,
  verifyPassword,
  type DualLoginTarget,
} from "./security";
import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import { getClientIp } from "@/lib/rate-limit";
import type { AdminRole, AdminUser } from "./roles";
import { canManageCollection, canManageSettings, canViewEnquiries } from "./roles";
import type { CollectionId } from "@/lib/content/types";

/**
 * Admin session handling.
 *
 * Accounts are configured with environment variables and each carries a role:
 *
 *   ADMIN_EMAIL / ADMIN_PASSWORD_HASH                  → Super Admin
 *   MANAGING_LEAD_EMAIL / MANAGING_LEAD_PASSWORD_HASH  → Managing Lead
 *   BLOG_EDITOR_EMAIL / BLOG_EDITOR_PASSWORD_HASH      → Blog Editor
 *
 * Passwords are stored as scrypt hashes (`npm run hash:password`). The plain
 * `*_PASSWORD` variables still work in development, but production refuses to
 * start without a real AUTH_SECRET and no longer ships default credentials.
 *
 * The session is an HMAC-signed, httpOnly cookie. The role is re-read from the
 * account list on every request, so changing a variable takes effect on the
 * next page load.
 */

export type { AdminRole, AdminUser };

export const ADMIN_COOKIE = "aharada_admin";
const MAX_AGE = 60 * 60 * 8;
const MIN_SECRET_LENGTH = 32;

const production = () => process.env.NODE_ENV === "production";

const secret = () => {
  const value = process.env.AUTH_SECRET?.trim();
  if (value && value.length >= MIN_SECRET_LENGTH) return value;

  if (production()) {
    throw new Error(
      `AUTH_SECRET must be at least ${MIN_SECRET_LENGTH} characters in production. Generate one with: npm run secret`,
    );
  }
  return "development-only-secret-change-before-launch";
};

const sign = (value: string) => createHmac("sha256", secret()).update(value).digest("base64url");
const digest = (value: string) => createHash("sha256").update(value).digest();

export {
  hashPassword,
  isLoginThrottled,
  recordLoginFailure,
  clearLoginFailures,
  isDualLoginThrottled,
  recordDualLoginFailure,
  clearDualLoginFailures,
};

type Account = {
  email: string;
  password: string;
  name: string;
  role: AdminRole;
};

const DEFAULT_ACCOUNTS: Array<{ prefix: string; email: string; password: string; name: string; role: AdminRole }> = [
  {
    prefix: "ADMIN",
    email: "admin@aharadadefenceacademy.com",
    password: "Aharada@2026",
    name: "Academy Administrator",
    role: "SUPER_ADMIN",
  },
  {
    prefix: "MANAGING_LEAD",
    email: "lead@aharadadefenceacademy.com",
    password: "Aharada@Lead2026",
    name: "Managing Lead",
    role: "MANAGING_LEAD",
  },
  {
    prefix: "BLOG_EDITOR",
    email: "editor@aharadadefenceacademy.com",
    password: "Aharada@Blog2026",
    name: "Blog Editor",
    role: "BLOG_EDITOR",
  },
];

/**
 * Configured accounts. Defaults exist only outside production, so a live
 * deployment can never be signed into with a password that is published in the
 * repository.
 */
export function adminAccounts(): Account[] {
  const accounts: Account[] = [];

  for (const account of DEFAULT_ACCOUNTS) {
    const email = process.env[`${account.prefix}_EMAIL`] ?? (production() ? "" : account.email);
    const password =
      process.env[`${account.prefix}_PASSWORD_HASH`] ??
      process.env[`${account.prefix}_PASSWORD`] ??
      (production() ? "" : account.password);

    if (!email || !password) continue;

    accounts.push({ email, password, name: account.name, role: account.role });
  }

  return accounts;
}

/** Returns the matching account when both fields are correct, otherwise null. */
export function authenticate(email: string, password: string): Account | null {
  const normalised = email.trim().toLowerCase();
  const account = adminAccounts().find(
    (item) => item.email.trim().toLowerCase() === normalised,
  );

  if (!account) {
    // Compare against fixed values so a missing account costs the same work.
    timingSafeEqual(digest(password), digest("\u0000no-account"));
    burnPasswordCheck(password);
    return null;
  }

  return verifyPassword(password, account.password) ? account : null;
}

// ---------------------------------------------------------------- login limits

/** Target information for multi-tier login rate limiting (IP + email). */
export function loginTarget(email: string): DualLoginTarget {
  const ip = getClientIp(headers());
  return { ip, email: email.trim().toLowerCase() };
}

/** Legacy key for the login limiter: validated address plus email. */
export function loginKey(email: string) {
  const ip = getClientIp(headers());
  return `${ip}|${email.trim().toLowerCase()}`;
}

// -------------------------------------------------------------------- session

export function createSession(account: Account) {
  const payload = Buffer.from(
    JSON.stringify({
      email: account.email,
      role: account.role,
      iat: Date.now(),
      exp: Date.now() + MAX_AGE * 1000,
    }),
  ).toString("base64url");

  cookies().set(ADMIN_COOKIE, `${payload}.${sign(payload)}`, {
    httpOnly: true,
    sameSite: "lax",
    secure: production(),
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
