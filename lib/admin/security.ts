/**
 * Password hashing and login throttling.
 *
 * Deliberately free of server-only imports so it can be unit tested and reused
 * by the admin auth module. Nothing here reads request state; the caller passes
 * the throttle key.
 */

import { createHash, randomBytes, scryptSync, timingSafeEqual } from "node:crypto";

/** scrypt parameters. Kept in the hash string prefix so they can be rotated. */
const SCRYPT = { N: 16384, r: 8, p: 1, keyLength: 32 } as const;

const digest = (value: string) => createHash("sha256").update(value).digest();

/** `scrypt:<saltHex>:<hashHex>` — produced by `npm run hash:password`. */
export function hashPassword(password: string): string {
  const salt = randomBytes(16);
  const derived = scryptSync(password, salt, SCRYPT.keyLength, {
    N: SCRYPT.N,
    r: SCRYPT.r,
    p: SCRYPT.p,
  });
  return `scrypt:${salt.toString("hex")}:${derived.toString("hex")}`;
}

/**
 * Constant-time comparison of a password against a stored scrypt hash.
 *
 * A plain value is also accepted so a development environment can use
 * `*_PASSWORD`; production should always hold a hash.
 */
export function verifyPassword(password: string, stored: string): boolean {
  if (!stored.startsWith("scrypt:")) {
    return timingSafeEqual(digest(password), digest(stored));
  }

  const [, saltHex, hashHex] = stored.split(":");
  if (!saltHex || !hashHex) return false;

  try {
    const salt = Buffer.from(saltHex, "hex");
    const expected = Buffer.from(hashHex, "hex");

    // Reject empty or truncated hashes: two zero-length buffers compare equal.
    if (salt.length !== 16 || expected.length !== 32) return false;

    const derived = scryptSync(password, salt, expected.length, {
      N: SCRYPT.N,
      r: SCRYPT.r,
      p: SCRYPT.p,
    });
    return expected.length === derived.length && timingSafeEqual(expected, derived);
  } catch {
    return false;
  }
}

/**
 * Verifies a password against a hash that matches no account.
 *
 * Used when the email is unknown so a missing account costs the same time as a
 * wrong password.
 */
export function burnPasswordCheck(password: string) {
  verifyPassword(password, `scrypt:${"00".repeat(16)}:${"00".repeat(32)}`);
}

export const LOGIN_WINDOW_MS = 15 * 60 * 1000;
export const LOGIN_LIMIT = 5;

const attempts = new Map<string, { count: number; reset: number }>();

function prune(now: number) {
  attempts.forEach((record, key) => {
    if (now > record.reset) attempts.delete(key);
  });
  // Hard cap so spoofed keys cannot grow the map without bound.
  if (attempts.size > 5000) attempts.clear();
}

export function isLoginThrottled(key: string, now = Date.now()): boolean {
  prune(now);
  const record = attempts.get(key);
  return Boolean(record && record.count >= LOGIN_LIMIT && now <= record.reset);
}

export function recordLoginFailure(key: string, now = Date.now()) {
  prune(now);
  const record = attempts.get(key);
  if (!record || now > record.reset) {
    attempts.set(key, { count: 1, reset: now + LOGIN_WINDOW_MS });
    return;
  }
  record.count += 1;
}

export function clearLoginFailures(key: string) {
  attempts.delete(key);
}

/** Test helper: drops every recorded attempt. */
export function resetLoginFailures() {
  attempts.clear();
}
