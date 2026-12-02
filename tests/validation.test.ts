import test from "node:test";
import assert from "node:assert/strict";
import {
  isValidAadhaar,
  isValidEmail,
  isValidHttpUrl,
  isValidImagePath,
  isValidIndianMobile,
  isValidPersonName,
  isValidPin,
  normalizeIndianMobile,
  sanitizeMultiline,
  sanitizeText,
  validateDob,
} from "../lib/validation";

test("isValidEmail accepts valid addresses and rejects invalid formats", () => {
  assert.equal(isValidEmail("candidate@example.com"), true);
  assert.equal(isValidEmail("ada.student+test@aharadaedu.in"), true);
  assert.equal(isValidEmail("officer_123@sub.domain.co.in"), true);

  assert.equal(isValidEmail(""), false);
  assert.equal(isValidEmail("not-an-email"), false);
  assert.equal(isValidEmail("@missingusername.com"), false);
  assert.equal(isValidEmail("username@.com"), false);
  assert.equal(isValidEmail("user name@example.com"), false);
  assert.equal(isValidEmail("<script>@evil.com"), false);
  assert.equal(isValidEmail("a".repeat(170) + "@example.com"), false);
});

test("normalizeIndianMobile accurately extracts and validates Indian phone numbers", () => {
  assert.equal(normalizeIndianMobile("9876543210"), "9876543210");
  assert.equal(normalizeIndianMobile("+91 98765 43210"), "9876543210");
  assert.equal(normalizeIndianMobile("919876543210"), "9876543210");
  assert.equal(normalizeIndianMobile("09876543210"), "9876543210");
  assert.equal(normalizeIndianMobile("7012345678"), "7012345678");
  assert.equal(normalizeIndianMobile("8888888888"), "8888888888");
  assert.equal(normalizeIndianMobile("6200000000"), "6200000000");

  // Numbers not starting with 6, 7, 8, or 9
  assert.equal(normalizeIndianMobile("1234567890"), null);
  assert.equal(normalizeIndianMobile("0000000000"), null);
  assert.equal(normalizeIndianMobile("5555555555"), null);

  // Wrong lengths
  assert.equal(normalizeIndianMobile("98765"), null);
  assert.equal(normalizeIndianMobile("98765432101234"), null);
  assert.equal(normalizeIndianMobile(""), null);
  assert.equal(normalizeIndianMobile(null), null);

  assert.equal(isValidIndianMobile("+91 98765 43210"), true);
  assert.equal(isValidIndianMobile("12345"), false);
});

test("validateDob validates dates and enforces age windows", () => {
  const now = new Date();
  
  // 18 years ago: valid
  const validDob = new Date(now.getFullYear() - 18, 5, 15).toISOString().slice(0, 10);
  assert.equal(validateDob(validDob, 5, 55).valid, true);

  // Future date: invalid
  const futureDob = new Date(now.getFullYear() + 1, 0, 1).toISOString().slice(0, 10);
  const futureCheck = validateDob(futureDob);
  assert.equal(futureCheck.valid, false);
  assert.match(futureCheck.error ?? "", /future/i);

  // Under minimum age (3 years old): invalid
  const toddlerDob = new Date(now.getFullYear() - 3, 0, 1).toISOString().slice(0, 10);
  const toddlerCheck = validateDob(toddlerDob, 5, 55);
  assert.equal(toddlerCheck.valid, false);
  assert.match(toddlerCheck.error ?? "", /at least 5/i);

  // Over maximum age (65 years old): invalid
  const seniorDob = new Date(now.getFullYear() - 65, 0, 1).toISOString().slice(0, 10);
  const seniorCheck = validateDob(seniorDob, 5, 55);
  assert.equal(seniorCheck.valid, false);
  assert.match(seniorCheck.error ?? "", /under 55/i);

  // Malformed date
  assert.equal(validateDob("invalid-date-string").valid, false);
  assert.equal(validateDob("").valid, false);
});

test("isValidPin validates Indian 6-digit postal PIN codes", () => {
  assert.equal(isValidPin("245206"), true);
  assert.equal(isValidPin("110001"), true);
  assert.equal(isValidPin(" 245206 "), true);

  // Invalid: starts with 0
  assert.equal(isValidPin("012345"), false);
  // Invalid: 5 digits
  assert.equal(isValidPin("12345"), false);
  // Invalid: 7 digits
  assert.equal(isValidPin("1234567"), false);
  // Invalid: letters or symbols
  assert.equal(isValidPin("24520A"), false);
  assert.equal(isValidPin(""), false);
});

test("isValidAadhaar validates 12-digit Indian Aadhaar format", () => {
  assert.equal(isValidAadhaar("2345 6789 0123"), true);
  assert.equal(isValidAadhaar("987654321098"), true);
  assert.equal(isValidAadhaar("9876-5432-1098"), true);

  // Invalid: starts with 0 or 1
  assert.equal(isValidAadhaar("0123 4567 8901"), false);
  assert.equal(isValidAadhaar("1234 5678 9012"), false);
  // Invalid length
  assert.equal(isValidAadhaar("2345 6789"), false);
  assert.equal(isValidAadhaar("2345 6789 0123 44"), false);
});

test("isValidHttpUrl accepts safe web URLs and blocks hostile protocols", () => {
  assert.equal(isValidHttpUrl("https://aharadaedu.in"), true);
  assert.equal(isValidHttpUrl("http://localhost:3000"), true);
  assert.equal(isValidHttpUrl("https://facebook.com/academy"), true);

  assert.equal(isValidHttpUrl("javascript:alert(1)"), false);
  assert.equal(isValidHttpUrl("data:text/html,<script>"), false);
  assert.equal(isValidHttpUrl("file:///etc/passwd"), false);
  assert.equal(isValidHttpUrl("not a url"), false);
  assert.equal(isValidHttpUrl(""), false);
});

test("isValidImagePath restricts to local paths or secure https URLs", () => {
  assert.equal(isValidImagePath("/images/gallery/training.webp"), true);
  assert.equal(isValidImagePath("/logo.png"), true);
  assert.equal(isValidImagePath("https://cdn.example.com/banner.jpg"), true);
  assert.equal(isValidImagePath(""), true); // optional field

  assert.equal(isValidImagePath("http://insecure.example.com/pic.jpg"), false);
  assert.equal(isValidImagePath("//evil.example.com/pic.jpg"), false);
  assert.equal(isValidImagePath("/\\evil.example.com/pic.jpg"), false);
  assert.equal(isValidImagePath("javascript:alert(document.cookie)"), false);
  assert.equal(isValidImagePath("data:image/svg+xml,..."), false);
});

test("isValidPersonName validates reasonable person names and blocks hostile text", () => {
  assert.equal(isValidPersonName("Anil Kumar"), true);
  assert.equal(isValidPersonName("Major General Sharma"), true);
  assert.equal(isValidPersonName("A. P. J. Abdul Kalam"), true);
  assert.equal(isValidPersonName("O'Connor"), true);
  assert.equal(isValidPersonName("रोहित शर्मा"), true);

  assert.equal(isValidPersonName("A"), false); // too short
  assert.equal(isValidPersonName(""), false);
  assert.equal(isValidPersonName("Candidate <script>"), false);
  assert.equal(isValidPersonName("Candidate123"), false);
  assert.equal(isValidPersonName("a".repeat(130)), false); // too long
});

test("sanitizeText and sanitizeMultiline strip control codes and cap lengths", () => {
  assert.equal(sanitizeText("  hello \u0000 world  "), "hello world");
  assert.equal(sanitizeText("line\nbreak"), "line break");
  assert.equal(sanitizeText("abcde", 3), "abc");

  const multiline = "Line 1\r\n\r\n\r\n\r\nLine 2\u0007";
  assert.equal(sanitizeMultiline(multiline), "Line 1\n\nLine 2");
});
