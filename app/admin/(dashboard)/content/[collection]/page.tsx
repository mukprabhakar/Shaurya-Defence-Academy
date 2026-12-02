import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, Plus } from "lucide-react";
import { Flash, PageHeader } from "@/components/admin/AdminUI";
import { ContentListClient } from "@/components/admin/ContentListClient";
import { requireCollectionAccess } from "@/lib/admin/auth";
import { collectionById } from "@/lib/admin/collections";
import { isCollection, readContent } from "@/lib/content/store";

export const dynamic = "force-dynamic";

export default async function ContentListPage({
  params,
  searchParams,
}: {
  params: { collection: string };
  searchParams: { saved?: string; deleted?: string };
}) {
  const config = collectionById(params.collection);
  if (!config || !isCollection(params.collection)) notFound();

  requireCollectionAccess(config.id);

  const content = await readContent();
  const rows = [...(content[config.id] as unknown as Array<Record<string, unknown>>)].sort(
    (a, b) => Number(a.order ?? 0) - Number(b.order ?? 0),
  );

  return (
    <div className="space-y-5">
      <PageHeader
        eyebrow="Content"
        title={config.label}
        description={config.description}
        actions={
          <>
            <Link
              href={config.publicHref}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-ink/15 bg-white px-4 py-2 text-[12px] font-semibold text-ink/75 transition hover:border-ink hover:text-ink"
            >
              View on site
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
            <Link
              href={`/admin/content/${config.id}/new`}
              className="inline-flex items-center gap-1.5 rounded-full bg-olive px-4 py-2 text-[12px] font-semibold text-white transition hover:bg-ink"
            >
              <Plus className="h-3.5 w-3.5" aria-hidden="true" />
              New {config.singular}
            </Link>
          </>
        }
      />

      <Flash saved={Boolean(searchParams.saved)} deleted={Boolean(searchParams.deleted)} />

      <ContentListClient config={config} rows={rows} />
    </div>
  );
}
