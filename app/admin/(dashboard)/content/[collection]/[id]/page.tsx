import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Save } from "lucide-react";
import { saveItemAction } from "@/app/admin/actions";
import { AdminField } from "@/components/admin/AdminFields";
import { ActionLink, Flash, PageHeader, Panel } from "@/components/admin/AdminUI";
import { DeleteButton } from "@/components/admin/DeleteButton";
import { collectionById, defaultValues } from "@/lib/admin/collections";
import { requireCollectionAccess } from "@/lib/admin/auth";
import { isCollection, readContent } from "@/lib/content/store";

export const dynamic = "force-dynamic";

export function generateMetadata({
  params,
}: {
  params: { collection: string; id: string };
}) {
  const config = collectionById(params.collection);
  return {
    title: params.id === "new" ? `New ${config?.singular ?? "record"}` : `Edit ${config?.singular ?? "record"}`,
  };
}

export default async function ContentEditorPage({
  params,
  searchParams,
}: {
  params: { collection: string; id: string };
  searchParams: { error?: string };
}) {
  const config = collectionById(params.collection);
  if (!config || !isCollection(params.collection)) notFound();

  requireCollectionAccess(config.id);

  const isNew = params.id === "new";
  const content = await readContent();
  const rows = content[config.id] as unknown as Array<Record<string, unknown>>;
  const existing = isNew ? undefined : rows.find((row) => row.id === params.id);

  if (!isNew && !existing) notFound();

  const values = existing ? { ...defaultValues(config), ...existing } : defaultValues(config);

  return (
    <div className="space-y-5">
      <Link
        href={`/admin/content/${config.id}`}
        className="inline-flex items-center gap-1.5 font-mono text-[9.5px] uppercase tracking-[0.18em] text-ink/45 transition hover:text-ink"
      >
        <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
        {config.label}
      </Link>

      <PageHeader
        eyebrow={isNew ? `New ${config.singular.toLowerCase()}` : `Edit ${config.singular.toLowerCase()}`}
        title={isNew ? `Add ${config.singular.toLowerCase()}` : String(existing?.[config.titleField] ?? config.singular)}
        description={config.description}
        actions={
          <ActionLink href={config.publicHref} variant="ghost" target="_blank">
            View page <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </ActionLink>
        }
      />

      <Flash error={searchParams.error} />

      <form action={saveItemAction}>
        <input type="hidden" name="collection" value={config.id} />
        <input type="hidden" name="id" value={isNew ? "new" : params.id} />

        <Panel bodyClassName="p-5 sm:p-6">
          <div className="grid gap-5 sm:grid-cols-2">
            {config.fields.map((field) => (
              <div
                key={field.name}
                className={
                  field.type === "textarea" ||
                  field.type === "richtext" ||
                  field.type === "lines" ||
                  field.type === "json" ||
                  field.type === "image" ||
                  field.type === "checkbox"
                    ? "sm:col-span-2"
                    : ""
                }
              >
                <AdminField field={field} value={values[field.name]} />
              </div>
            ))}
          </div>

          <div className="mt-7 flex flex-col gap-4 border-t border-ink/10 pt-5 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-sm text-[11.5px] leading-relaxed text-ink/45">
              Saved records appear on the public page immediately when published. Drafts remain in
              the admin panel only.
            </p>
            <div className="flex flex-wrap items-center gap-2">
              <Link
                href={`/admin/content/${config.id}`}
                className="inline-flex h-10 items-center rounded-full border border-ink/15 px-5 text-[12.5px] font-semibold text-ink/70 transition hover:border-ink hover:text-ink"
              >
                Cancel
              </Link>
              <button
                type="submit"
                className="inline-flex h-10 items-center gap-2 rounded-full bg-olive px-5 text-[12.5px] font-semibold text-white transition hover:bg-ink"
              >
                <Save className="h-4 w-4" aria-hidden="true" />
                Save {config.singular.toLowerCase()}
              </button>
            </div>
          </div>
        </Panel>
      </form>

      {!isNew ? (
        <div className="flex flex-col gap-3 rounded-2xl border border-red-900/15 bg-white p-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-[13px] font-semibold text-ink">Delete this record</p>
            <p className="mt-0.5 text-[12px] text-ink/50">
              Removes it from the admin panel and the public page. This cannot be undone.
            </p>
          </div>
          <DeleteButton
            collection={config.id}
            id={params.id}
            label={String(existing?.[config.titleField] ?? config.singular)}
          />
        </div>
      ) : null}
    </div>
  );
}
