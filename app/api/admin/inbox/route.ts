import { NextResponse } from "next/server";
import { getSession } from "@/lib/admin/auth";
import { canViewEnquiries } from "@/lib/admin/roles";
import { countAdmissionApplications, countEnquiries } from "@/lib/content/store";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

/**
 * Unread counts for the admin navigation badges. Polled by the admin shell, so
 * a new enquiry shows up without reloading the page. Session-only: no personal
 * data leaves this endpoint, just two numbers.
 */
export async function GET() {
  const user = getSession();

  if (!user || !canViewEnquiries(user.role)) {
    return NextResponse.json(
      { error: "Not signed in." },
      { status: 401, headers: { "Cache-Control": "no-store" } },
    );
  }

  const [enquiries, admissions] = await Promise.all([
    countEnquiries(),
    countAdmissionApplications(),
  ]);

  return NextResponse.json(
    { enquiries: enquiries.NEW, admissions: admissions.NEW },
    { headers: { "Cache-Control": "no-store" } },
  );
}
