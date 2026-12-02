import { NextResponse } from "next/server";
import { getSession } from "@/lib/admin/auth";
import { canViewEnquiries } from "@/lib/admin/roles";
import {
  buildEnquiriesCsv,
  buildEnquiriesJson,
  filterEnquiries,
  normalizeEnquiryFilter,
} from "@/lib/admin/enquiry-tools";
import { listEnquiries } from "@/lib/content/store";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const user = getSession();
  if (!user) {
    return NextResponse.json({ ok: false, error: "Sign in to export enquiries." }, { status: 401 });
  }
  if (!canViewEnquiries(user.role)) {
    return NextResponse.json({ ok: false, error: "Forbidden." }, { status: 403 });
  }

  const url = new URL(request.url);
  const rawParams = Object.fromEntries(url.searchParams.entries());
  const format = url.searchParams.get("format") === "json" ? "json" : "csv";
  const filters = normalizeEnquiryFilter(rawParams);

  const allEnquiries = await listEnquiries();
  const filtered = filterEnquiries(allEnquiries, filters);
  const dateStamp = new Date().toISOString().slice(0, 10);

  if (format === "json") {
    const body = buildEnquiriesJson(filtered, filters);
    return new NextResponse(body, {
      status: 200,
      headers: {
        "Content-Type": "application/json; charset=utf-8",
        "Content-Disposition": `attachment; filename="aharada-enquiries-${dateStamp}.json"`,
        "Cache-Control": "no-store",
        "X-Content-Type-Options": "nosniff",
      },
    });
  }

  const csv = buildEnquiriesCsv(filtered);
  return new NextResponse(csv, {
    status: 200,
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="aharada-enquiries-${dateStamp}.csv"`,
      "Cache-Control": "no-store",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
