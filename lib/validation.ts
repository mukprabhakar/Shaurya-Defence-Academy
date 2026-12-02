/**
 * Input validation and sanitization engine.
 *
 * Provides centralized, strict validation rules across public forms,
 * API routes, and admin server actions.
 */

// Basic control character stripping and whitespace normalization
export function sanitizeText(value: unknown, maxLength = 300): string {
  if (typeof value !== "string") return "";
  return value
    .replace(/[\u0000-\u001f\u007f]/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, maxLength);
}

/**
 * Sanitizes multiline input (e.g. addresses, notes, articles)
 * preserving standard single/double line breaks while stripping control characters.
 */
export function sanitizeMultiline(value: unknown, maxLength = 5000): string {
  if (typeof value !== "string") return "";
  return value
    .replace(/\r\n/g, "\n")
    .replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g, "")
    .replace(/\n{3,}/g, "\n\n")
    .trim()
    .slice(0, maxLength);
}

/**
 * Validates email addresses against standard RFC-compatible pattern.
 * Limits length to 160 characters.
 */
export function isValidEmail(email: string): boolean {
  if (!email || typeof email !== "string") return false;
  const trimmed = email.trim().toLowerCase();
  if (trimmed.length < 5 || trimmed.length > 160) return false;
  // Standard robust email pattern
  const emailRegex = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+$/;
  return emailRegex.test(trimmed);
}

/**
 * Normalizes Indian mobile number to 10 digits starting with 6-9.
 * Handles prefixes like +91, 91, or 0.
 * Returns null if the number does not represent a valid 10-digit Indian mobile.
 */
export function normalizeIndianMobile(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const digits = value.replace(/[^\d]/g, "");
  let normalized = digits;
  if (digits.length === 12 && digits.startsWith("91")) {
    normalized = digits.slice(2);
  } else if (digits.length === 11 && digits.startsWith("0")) {
    normalized = digits.slice(1);
  }

  if (normalized.length === 10 && /^[6-9]\d{9}$/.test(normalized)) {
    return normalized;
  }
  return null;
}

export function isValidIndianMobile(value: unknown): boolean {
  return normalizeIndianMobile(value) !== null;
}

/**
 * Validates date of birth string (ISO YYYY-MM-DD or parseable date).
 * Checks that the date is valid, in the past, and candidate is within reasonable age bounds.
 */
export function validateDob(
  dobString: unknown,
  minAge = 5,
  maxAge = 60,
): { valid: boolean; error?: string } {
  if (!dobString || typeof dobString !== "string") {
    return { valid: false, error: "Date of birth is required." };
  }

  const trimmed = dobString.trim();
  const timestamp = Date.parse(trimmed);
  if (Number.isNaN(timestamp)) {
    return { valid: false, error: "Enter a valid date of birth." };
  }

  const dob = new Date(timestamp);
  const now = new Date();
  if (dob > now) {
    return { valid: false, error: "Date of birth cannot be in the future." };
  }

  // Calculate age accurately
  let years = now.getFullYear() - dob.getFullYear();
  const m = now.getMonth() - dob.getMonth();
  if (m < 0 || (m === 0 && now.getDate() < dob.getDate())) {
    years -= 1;
  }

  if (years < minAge) {
    return { valid: false, error: `Candidate must be at least ${minAge} years of age.` };
  }
  if (years > maxAge) {
    return { valid: false, error: `Candidate must be under ${maxAge} years of age.` };
  }

  return { valid: true };
}

/**
 * Validates Indian 6-digit postal PIN code.
 */
export function isValidPin(pin: unknown): boolean {
  if (typeof pin !== "string") return false;
  const trimmed = pin.trim();
  return /^[1-9][0-9]{5}$/.test(trimmed);
}

/**
 * Validates optional Aadhaar number (12 digits, optional spaces/dashes).
 */
export function isValidAadhaar(aadhaar: unknown): boolean {
  if (typeof aadhaar !== "string") return false;
  const digits = aadhaar.replace(/[\s-]/g, "");
  return /^[2-9]\d{11}$/.test(digits);
}

/**
 * Validates that a string is a safe HTTP/HTTPS URL.
 * Rejects javascript:, data:, file:, etc.
 */
export function isValidHttpUrl(url: unknown): boolean {
  if (typeof url !== "string") return false;
  const trimmed = url.trim();
  if (!trimmed) return false;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === "http:" || parsed.protocol === "https:";
  } catch {
    return false;
  }
}

/**
 * Validates image paths: either local path starting with "/" or secure "https://" URL.
 */
export function isValidImagePath(path: unknown): boolean {
  if (typeof path !== "string") return false;
  const trimmed = path.trim();
  if (!trimmed) return true; // Optional image field
  if (trimmed.startsWith("/")) {
    return !trimmed.startsWith("//") && !trimmed.startsWith("/\\");
  }
  return isValidHttpUrl(trimmed) && trimmed.startsWith("https://");
}

/**
 * Validates candidate / person name:
 * Must be 2-120 chars, containing only letters (including Unicode / Devanagari),
 * spaces, hyphens, dots, and apostrophes.
 */
export function isValidPersonName(name: unknown, min = 2, max = 120): boolean {
  if (typeof name !== "string") return false;
  const trimmed = name.trim();
  if (trimmed.length < min || trimmed.length > max) return false;
  // Matches Unicode letters, combining marks (vital for Indic scripts like Devanagari), spaces, dots, hyphens, and apostrophes
  return /^[\p{L}\p{M}\s.'\-]+$/u.test(trimmed);
}
