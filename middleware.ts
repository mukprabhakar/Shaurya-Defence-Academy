import { NextResponse, type NextRequest } from "next/server";
import { getClientIp, getRateLimitHeaders, globalApiLimiter } from "@/lib/rate-limit";

export const config = {
  matcher: ["/api/:path*"],
};

export function middleware(request: NextRequest) {
  // Global API rate limiting & DDoS defense
  const ip = getClientIp(request.headers);
  const limitResult = globalApiLimiter.limit(ip);

  if (!limitResult.success) {
    return NextResponse.json(
      {
        ok: false,
        error: "Rate limit exceeded. Too many requests from this IP. Please slow down.",
      },
      {
        status: 429,
        headers: {
          "Content-Type": "application/json",
          ...getRateLimitHeaders(limitResult),
        },
      },
    );
  }

  const response = NextResponse.next();
  const headers = getRateLimitHeaders(limitResult);
  for (const [key, value] of Object.entries(headers)) {
    response.headers.set(key, value);
  }
  return response;
}
