import assert from "node:assert/strict";
import test from "node:test";
import {
  createRateLimiter,
  getClientIp,
  getRateLimitHeaders,
  isValidIp,
} from "../lib/rate-limit";
import {
  clearDualLoginFailures,
  isDualLoginThrottled,
  recordDualLoginFailure,
  resetLoginFailures,
} from "../lib/admin/security";

test("isValidIp correctly identifies valid and invalid IP addresses", () => {
  assert.equal(isValidIp("127.0.0.1"), true);
  assert.equal(isValidIp("192.168.1.100"), true);
  assert.equal(isValidIp("10.0.0.1"), true);
  assert.equal(isValidIp("203.0.113.195"), true);
  assert.equal(isValidIp("::1"), true);
  assert.equal(isValidIp("2001:0db8:85a3:0000:0000:8a2e:0370:7334"), true);

  // Invalid IPs or header injection attempts
  assert.equal(isValidIp(""), false);
  assert.equal(isValidIp("unknown"), false);
  assert.equal(isValidIp("localhost"), false);
  assert.equal(isValidIp("999.999.999.999"), false);
  assert.equal(isValidIp("1.2.3.4; DROP TABLE users"), false);
  assert.equal(isValidIp("a".repeat(100)), false);

  // A colon alone must not make an arbitrary string look like an address.
  assert.equal(isValidIp("1:2:bad:ip"), false);
  assert.equal(isValidIp("fe80::1%eth0"), false);
  assert.equal(isValidIp("2001:db8::1"), true);
  assert.equal(isValidIp("::ffff:192.0.2.1"), true);
});

test("getClientIp prioritizes Cloudflare and validates headers against spoofing", () => {
  // Cloudflare IP takes precedence
  const cfHeaders = new Headers({
    "cf-connecting-ip": "198.51.100.25",
    "x-real-ip": "192.0.2.1",
    "x-forwarded-for": "203.0.113.1, 10.0.0.1",
  });
  assert.equal(getClientIp(cfHeaders), "198.51.100.25");

  // Falls back to X-Real-IP
  const realIpHeaders = new Headers({
    "x-real-ip": "192.0.2.1",
    "x-forwarded-for": "203.0.113.1",
  });
  assert.equal(getClientIp(realIpHeaders), "192.0.2.1");

  // A client-supplied left entry is not trusted; the proxy-appended right
  // entry is the real address.
  const xffHeaders = new Headers({
    "x-forwarded-for": "203.0.113.50, 198.51.100.7",
  });
  assert.equal(getClientIp(xffHeaders), "198.51.100.7");

  // Ports are stripped from IPv4 entries and brackets from IPv6 entries.
  assert.equal(
    getClientIp(new Headers({ "x-forwarded-for": "1.2.3.4, 203.0.113.9:5555" })),
    "203.0.113.9",
  );
  assert.equal(
    getClientIp(new Headers({ "x-forwarded-for": "1.2.3.4, [2001:db8::1]:443" })),
    "2001:db8::1",
  );

  // Ignores spoofed malicious header and safely defaults
  const spoofedHeaders = new Headers({
    "x-forwarded-for": "malicious-script-tag<script>, evil.com",
  });
  assert.equal(getClientIp(spoofedHeaders), "127.0.0.1");
});

test("getClientIp honours TRUSTED_PROXY_COUNT for multi-proxy deployments", () => {
  const headers = new Headers({
    "x-forwarded-for": "203.0.113.50, 198.51.100.7, 10.0.0.9",
  });

  // One proxy (default): the right-most entry.
  assert.equal(getClientIp(headers), "10.0.0.9");

  // Two proxies: one hop further left.
  process.env.TRUSTED_PROXY_COUNT = "2";
  try {
    assert.equal(getClientIp(headers), "198.51.100.7");
  } finally {
    delete process.env.TRUSTED_PROXY_COUNT;
  }
});

test("sliding window rate limiter enforces request limits", () => {
  const limiter = createRateLimiter({
    name: "test_limiter",
    windowMs: 1000,
    maxRequests: 3,
  });

  const key = "192.0.2.40";
  const start = 1_000_000;

  // 1st request -> OK (remaining 2)
  const r1 = limiter.limit(key, start);
  assert.equal(r1.success, true);
  assert.equal(r1.remaining, 2);

  // 2nd request -> OK (remaining 1)
  const r2 = limiter.limit(key, start + 100);
  assert.equal(r2.success, true);
  assert.equal(r2.remaining, 1);

  // 3rd request -> OK (remaining 0)
  const r3 = limiter.limit(key, start + 200);
  assert.equal(r3.success, true);
  assert.equal(r3.remaining, 0);

  // 4th request -> Blocked (retryAfter > 0)
  const r4 = limiter.limit(key, start + 300);
  assert.equal(r4.success, false);
  assert.equal(r4.remaining, 0);
  assert.equal(r4.retryAfter > 0, true);

  // After window expires -> OK again
  const r5 = limiter.limit(key, start + 1500);
  assert.equal(r5.success, true);
  assert.equal(r5.remaining, 2);
});

test("getRateLimitHeaders creates RFC-compliant headers", () => {
  const headers = getRateLimitHeaders({
    success: false,
    limit: 5,
    remaining: 0,
    reset: 1700000000000,
    retryAfter: 45,
  });

  assert.equal(headers["X-RateLimit-Limit"], "5");
  assert.equal(headers["X-RateLimit-Remaining"], "0");
  assert.equal(headers["X-RateLimit-Reset"], "1700000000");
  assert.equal(headers["Retry-After"], "45");
});

test("dual-layer login throttling locks account across IPs after 5 failures", () => {
  resetLoginFailures();
  const email = "admin@shaurya-defence.example";

  // Attacker tries 4 different IPs against the same account
  for (let i = 1; i <= 4; i += 1) {
    recordDualLoginFailure({ ip: `203.0.113.${i}`, email });
    assert.equal(isDualLoginThrottled({ ip: `203.0.113.${i}`, email }), false);
  }

  // 5th attempt from a brand new 5th IP -> account is locked!
  recordDualLoginFailure({ ip: "203.0.113.99", email });
  assert.equal(isDualLoginThrottled({ ip: "203.0.113.100", email }), true);

  // Successful login clears the lock
  clearDualLoginFailures({ ip: "203.0.113.100", email });
  assert.equal(isDualLoginThrottled({ ip: "203.0.113.100", email }), false);
});

test("dual-layer login throttling locks aggressive IP spraying different accounts", () => {
  resetLoginFailures();
  const attackerIp = "198.51.100.88";

  // Attacker tries 9 different fake accounts from the same IP
  for (let i = 1; i <= 9; i += 1) {
    recordDualLoginFailure({ ip: attackerIp, email: `fake${i}@example.com` });
    assert.equal(isDualLoginThrottled({ ip: attackerIp, email: `another@example.com` }), false);
  }

  // 10th failure -> IP is locked for any account!
  recordDualLoginFailure({ ip: attackerIp, email: "victim@example.com" });
  assert.equal(isDualLoginThrottled({ ip: attackerIp, email: "brandnew@example.com" }), true);
});
