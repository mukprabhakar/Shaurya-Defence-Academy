/**
 * Password hashing and multi-tier login throttling.
 *
 * Implements scrypt password hashing with constant-time verification,
 * along with dual-layer brute force protection:
 * 1. Account-level lockout: Throttles after 5 failed attempts per target email across all IPs.
 * 2. IP-level lockout: Throttles after 10 failed attempts per IP address across any account.
 */

import { createHash, randomBytes, scryptSync, timingSafeEqual } from "node:crypto";
import { isValidIp } from "../rate-limit";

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
  if (!stored || typeof stored !== "string") return false;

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
export const IP_LOGIN_LIMIT = 10;

const attempts = new Map<string, { count: number; reset: number }>();

function prune(now: number) {
  attempts.forEach((record, key) => {
    if (now > record.reset) attempts.delete(key);
  });
  // Hard cap so spoofed keys cannot grow the map without bound.
  if (attempts.size > 10_000) attempts.clear();
}

/** Standard single-key throttle check (used by tests and baseline limiter). */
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

// ---------------------------------------------------- Dual-Layer IP + Account Lockout

export type DualLoginTarget = {
  ip: string;
  email: string;
};

/**
 * Checks both account-level lockout (5 failures) and IP-level lockout (10 failures).
 * Prevents both targeted credential stuffing and distributed password spraying.
 */
export function isDualLoginThrottled(target: DualLoginTarget, now = Date.now()): boolean {
  prune(now);

  // 1. Check account key
  const emailKey = `acc:${target.email.trim().toLowerCase()}`;
  const accountRecord = attempts.get(emailKey);
  if (accountRecord && accountRecord.count >= LOGIN_LIMIT && now <= accountRecord.reset) {
    return true;
  }

  // 2. Check IP key
  const safeIp = isValidIp(target.ip) ? target.ip : "127.0.0.1";
  const ipKey = `ip:${safeIp}`;
  const ipRecord = attempts.get(ipKey);
  if (ipRecord && ipRecord.count >= IP_LOGIN_LIMIT && now <= ipRecord.reset) {
    return true;
  }

  // 3. Check combined key for backward compatibility
  const combinedKey = `${safeIp}|${target.email.trim().toLowerCase()}`;
  const combinedRecord = attempts.get(combinedKey);
  if (combinedRecord && combinedRecord.count >= LOGIN_LIMIT && now <= combinedRecord.reset) {
    return true;
  }

  return false;
}

/** Records a login failure across both account and IP counters. */
export function recordDualLoginFailure(target: DualLoginTarget, now = Date.now()) {
  prune(now);
  const emailKey = `acc:${target.email.trim().toLowerCase()}`;
  const safeIp = isValidIp(target.ip) ? target.ip : "127.0.0.1";
  const ipKey = `ip:${safeIp}`;
  const combinedKey = `${safeIp}|${target.email.trim().toLowerCase()}`;

  recordLoginFailure(emailKey, now);
  recordLoginFailure(ipKey, now);
  recordLoginFailure(combinedKey, now);
}

/** Clears all failures on successful authentication. */
export function clearDualLoginFailures(target: DualLoginTarget) {
  const emailKey = `acc:${target.email.trim().toLowerCase()}`;
  const safeIp = isValidIp(target.ip) ? target.ip : "127.0.0.1";
  const ipKey = `ip:${safeIp}`;
  const combinedKey = `${safeIp}|${target.email.trim().toLowerCase()}`;

  attempts.delete(emailKey);
  attempts.delete(ipKey);
  attempts.delete(combinedKey);
}
