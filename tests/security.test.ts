import assert from "node:assert/strict";
import test from "node:test";
import {
  LOGIN_LIMIT,
  clearLoginFailures,
  hashPassword,
  isLoginThrottled,
  recordLoginFailure,
  resetLoginFailures,
  verifyPassword,
} from "../lib/admin/security";

test("a hashed password verifies only with the right input", () => {
  const hash = hashPassword("Shaurya@2026");

  assert.match(hash, /^scrypt:[0-9a-f]{32}:[0-9a-f]{64}$/);
  assert.equal(verifyPassword("Shaurya@2026", hash), true);
  assert.equal(verifyPassword("shaurya@2026", hash), false);
  assert.equal(verifyPassword("", hash), false);
});

test("the same password produces different hashes (unique salts)", () => {
  assert.notEqual(hashPassword("same-password"), hashPassword("same-password"));
});

test("a malformed hash never authenticates", () => {
  assert.equal(verifyPassword("anything", "scrypt:only-one-part"), false);
  assert.equal(verifyPassword("anything", "scrypt:zz:zz"), false);
});

test("login is throttled after the configured number of failures", () => {
  resetLoginFailures();
  const key = "203.0.113.9|admin@example.com";

  for (let i = 1; i < LOGIN_LIMIT; i += 1) {
    recordLoginFailure(key);
    assert.equal(isLoginThrottled(key), false, `blocked too early at attempt ${i}`);
  }

  recordLoginFailure(key);
  assert.equal(isLoginThrottled(key), true);
});

test("a successful login clears the failure count", () => {
  resetLoginFailures();
  const key = "198.51.100.4|admin@example.com";

  for (let i = 0; i < LOGIN_LIMIT; i += 1) recordLoginFailure(key);
  assert.equal(isLoginThrottled(key), true);

  clearLoginFailures(key);
  assert.equal(isLoginThrottled(key), false);
});

test("the window expires", () => {
  resetLoginFailures();
  const key = "192.0.2.1|admin@example.com";
  const start = 1_000_000;

  for (let i = 0; i < LOGIN_LIMIT; i += 1) recordLoginFailure(key, start);
  assert.equal(isLoginThrottled(key, start), true);
  assert.equal(isLoginThrottled(key, start + 16 * 60 * 1000), false);
});
