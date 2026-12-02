import { NextResponse } from "next/server";
import { getSession } from "@/lib/admin/auth";
import { collectionById } from "@/lib/admin/collections";
import {
  buildCollectionCsv,
  buildCollectionJson,
  filterCollectionRows,
  normalizeContentFilter,
} from "@/lib/admin/content-tools";
import { canManageCollection } from "@/lib/admin/roles";
import { isCollection, readContent } from "@/lib/content/store";

export const dynamic = "force-dynamic";

export async function GET(
  request: Request,
  { params }: { params: { collection: string } },
) {
  const user = getSession();
  if (!user) {
    return NextResponse.json({ ok: false, error: "Sign in to export records." }, { status: 401 });
  }

  const config = collectionById(params.collection);
  if (!config || !isCollection(params.collection)) {
    return NextResponse.json({ ok: false, error: "Unknown collection." }, { status: 404 });
  }

  if (!canManageCollection(user.role, config.id)) {
    return NextResponse.json({ ok: false, error: "Forbidden." }, { status: 403 });
  }

  const url = new URL(request.url);
  const rawParams = Object.fromEntries(url.searchParams.entries());
  const format = url.searchParams.get("format") === "json" ? "json" : "csv";
  const filters = normalizeContentFilter(rawParams);

  const content = await readContent();
  const rows = [...(content[config.id] as unknown as Array<Record<string, unknown>>)];
  const filtered = filterCollectionRows(rows, config, filters);
  const dateStamp = new Date().toISOString().slice(0, 10);
  const safeSlug = config.id.replace(/[^a-z0-9-]/gi, "-").toLowerCase();

  if (format === "json") {
    const body = buildCollectionJson(filtered, config, filters);
    return new NextResponse(body, {
      status: 200,
      headers: {
        "Content-Type": "application/json; charset=utf-8",
        "Content-Disposition": `attachment; filename="aharada-${safeSlug}-${dateStamp}.json"`,
        "Cache-Control": "no-store",
        "X-Content-Type-Options": "nosniff",
      },
    });
  }

  const csv = buildCollectionCsv(filtered, config);
  return new NextResponse(csv, {
    status: 200,
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="aharada-${safeSlug}-${dateStamp}.csv"`,
      "Cache-Control": "no-store",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
