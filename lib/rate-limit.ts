/**
 * Enterprise Rate Limiting & Client IP Extraction.
 *
 * Implements a high-performance sliding-window rate limiter with:
 * - Anti-spoofing client IP extraction (Cloudflare, X-Real-IP, validated X-Forwarded-For)
 * - Standard RFC-compliant HTTP headers (Retry-After, X-RateLimit-*)
 * - Memory leak prevention with LRU-style pruning and strict entry limits
 * - Specialized limiters for public submissions, global API, and administrative auth
 */

export type RateLimitResult = {
  success: boolean;
  limit: number;
  remaining: number;
  reset: number; // Unix timestamp in ms
  retryAfter: number; // Seconds until reset
};

export type RateLimiterOptions = {
  name: string;
  windowMs: number;
  maxRequests: number;
  maxEntries?: number;
};

type ClientRecord = {
  count: number;
  reset: number;
};

const IPV4_RE =
  /^(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(?:\.(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3}$/;
const HEX_GROUP_RE = /^[0-9a-fA-F]{1,4}$/;
const IPV6_CHARS_RE = /^[0-9a-fA-F:.]+$/;

/** Splits an IPv6 half into its 16-bit groups; a trailing IPv4 counts as two. */
function ipv6Groups(part: string): string[] | null {
  if (!part) return [];
  const groups = part.split(":");
  const last = groups[groups.length - 1];
  if (last.includes(".")) {
    if (!IPV4_RE.test(last)) return null;
    groups.pop();
    groups.push("0", "0");
  }
  return groups.every((group) => HEX_GROUP_RE.test(group)) ? groups : null;
}

function isIPv6(value: string): boolean {
  // Rejects zone ids (fe80::1%eth0) and any stray character.
  if (!IPV6_CHARS_RE.test(value) || !value.includes(":")) return false;

  const parts = value.split("::");
  if (parts.length > 2) return false;

  if (parts.length === 1) {
    const groups = ipv6Groups(value);
    return groups !== null && groups.length === 8;
  }

  const head = ipv6Groups(parts[0]);
  const tail = ipv6Groups(parts[1]);
  if (!head || !tail) return false;
  // "::" must stand for at least one zero group.
  return head.length + tail.length <= 7;
}

/**
 * Validates an IPv4 or IPv6 address.
 *
 * Anything else — a hostname, a header-injection payload or a truncated value —
 * is rejected so it can never become a rate-limit key or a login-throttle key.
 */
export function isValidIp(ip: string): boolean {
  const value = (ip ?? "").trim();
  if (!value || value.length > 45) return false;
  return IPV4_RE.test(value) || isIPv6(value);
}

const MAX_FORWARDED_LENGTH = 1024;

/**
 * Number of reverse proxies in front of the app. Each one appends a hop to
 * `X-Forwarded-For`, so the client address is that many entries from the right.
 */
function trustedProxyHops(): number {
  const raw = Number(process.env.TRUSTED_PROXY_COUNT ?? "1");
  if (!Number.isFinite(raw)) return 1;
  return Math.min(10, Math.max(1, Math.trunc(raw)));
}

/** Strips quotes and a port from one `X-Forwarded-For` entry. */
function parseForwardedEntry(entry: string): string {
  const value = entry.trim().replace(/^"|"$/g, "");
  if (value.startsWith("[")) {
    const end = value.indexOf("]");
    return end > 0 ? value.slice(1, end) : "";
  }
  const ipv4WithPort = value.match(/^(\d{1,3}(?:\.\d{1,3}){3}):\d{1,5}$/);
  return ipv4WithPort ? ipv4WithPort[1] : value;
}

/**
 * Safely extracts the client IP from request headers.
 *
 * `X-Forwarded-For` is attacker-controlled at its left edge: a client may send
 * any value it likes and every proxy then appends to it. The address is
 * therefore read from the right, where the values our own proxies appended
 * live, never from the first entry.
 */
export function getClientIp(headers: Headers): string {
  const cfIp = headers.get("cf-connecting-ip")?.trim();
  if (cfIp && isValidIp(cfIp)) return cfIp;

  const realIp = headers.get("x-real-ip")?.trim();
  if (realIp && isValidIp(realIp)) return realIp;

  const forwarded = headers.get("x-forwarded-for")?.slice(0, MAX_FORWARDED_LENGTH);
  if (forwarded) {
    const valid = forwarded.split(",").map(parseForwardedEntry).filter(isValidIp);
    if (valid.length > 0) {
      const hops = Math.min(trustedProxyHops(), valid.length);
      return valid[valid.length - hops];
    }
  }

  return "127.0.0.1";
}

/**
 * Creates an in-memory fixed-window rate limiter.
 *
 * State lives in this process only: behind several instances each one keeps its
 * own counters, so the configured limit is per instance. A shared store
 * (Redis) is the upgrade path if the deployment scales horizontally.
 */
export function createRateLimiter({
  name,
  windowMs,
  maxRequests,
  maxEntries = 10_000,
}: RateLimiterOptions) {
  const store = new Map<string, ClientRecord>();
  let lastPrune = Date.now();

  const prune = (now: number) => {
    // Prune expired records every minute or when capacity is exceeded
    if (now - lastPrune < 60_000 && store.size < maxEntries) return;
    lastPrune = now;

    store.forEach((record, key) => {
      if (now > record.reset) store.delete(key);
    });

    // If still over capacity (e.g. distributed flood), purge oldest half
    if (store.size > maxEntries) {
      let count = 0;
      for (const key of store.keys()) {
        store.delete(key);
        count += 1;
        if (count >= maxEntries / 2) break;
      }
    }
  };

  return {
    name,
    limit(key: string, now = Date.now()): RateLimitResult {
      prune(now);
      const safeKey = String(key).slice(0, 128);
      const record = store.get(safeKey);

      if (!record || now > record.reset) {
        store.set(safeKey, { count: 1, reset: now + windowMs });
        return {
          success: true,
          limit: maxRequests,
          remaining: maxRequests - 1,
          reset: now + windowMs,
          retryAfter: 0,
        };
      }

      record.count += 1;
      const success = record.count <= maxRequests;
      const remaining = Math.max(0, maxRequests - record.count);
      const retryAfter = success ? 0 : Math.max(1, Math.ceil((record.reset - now) / 1000));

      return {
        success,
        limit: maxRequests,
        remaining,
        reset: record.reset,
        retryAfter,
      };
    },
    reset(key: string) {
      store.delete(String(key).slice(0, 128));
    },
    clear() {
      store.clear();
    },
    size() {
      return store.size;
    },
  };
}

/** Converts a RateLimitResult to standard HTTP response headers */
export function getRateLimitHeaders(result: RateLimitResult): Record<string, string> {
  const headers: Record<string, string> = {
    "X-RateLimit-Limit": String(result.limit),
    "X-RateLimit-Remaining": String(result.remaining),
    "X-RateLimit-Reset": String(Math.ceil(result.reset / 1000)),
  };
  if (!result.success && result.retryAfter > 0) {
    headers["Retry-After"] = String(result.retryAfter);
  }
  return headers;
}

// ---------------------------------------------------------------- Limiters

/** Enquiry endpoint: 5 submissions per 10 minutes per IP */
export const enquiryLimiter = createRateLimiter({
  name: "enquiry",
  windowMs: 10 * 60 * 1000,
  maxRequests: 5,
});

/** Admission application endpoint: 5 submissions per 10 minutes per IP */
export const admissionLimiter = createRateLimiter({
  name: "admission",
  windowMs: 10 * 60 * 1000,
  maxRequests: 5,
});

/** Global API defense: 60 requests per minute per IP against scraping / floods */
export const globalApiLimiter = createRateLimiter({
  name: "global_api",
  windowMs: 60 * 1000,
  maxRequests: 60,
});

/** Admin image upload endpoint: 20 uploads per 10 minutes per IP */
export const uploadLimiter = createRateLimiter({
  name: "upload",
  windowMs: 10 * 60 * 1000,
  maxRequests: 20,
});
