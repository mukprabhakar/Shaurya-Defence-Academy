import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, Plus } from "lucide-react";
import { ActionLink, EmptyState, Flash, PageHeader, Panel } from "@/components/admin/AdminUI";
import { DeleteButton } from "@/components/admin/DeleteButton";
import { collectionById } from "@/lib/admin/collections";
import { requireCollectionAccess } from "@/lib/admin/auth";
import { isCollection, readContent } from "@/lib/content/store";

export const dynamic = "force-dynamic";

export function generateMetadata({ params }: { params: { collection: string } }) {
  const config = collectionById(params.collection);
  return { title: config?.label ?? "Content" };
}

const display = (value: unknown) => {
  if (Array.isArray(value)) return value.join(" · ");
  if (typeof value === "boolean") return value ? "Published" : "Draft";
  if (value === null || value === undefined) return "—";
  return String(value) || "—";
};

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
            <ActionLink href={config.publicHref} variant="ghost" target="_blank">
              View page <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </ActionLink>
            <ActionLink href={`/admin/content/${config.id}/new`}>
              <Plus className="h-3.5 w-3.5" aria-hidden="true" /> Add {config.singular.toLowerCase()}
            </ActionLink>
          </>
        }
      />

      <Flash saved={Boolean(searchParams.saved)} deleted={Boolean(searchParams.deleted)} />

      <Panel bodyClassName="p-0">
        {rows.length === 0 ? (
          <div className="p-5">
            <EmptyState
              title={`No ${config.label.toLowerCase()} yet`}
              description={`Add the first ${config.singular.toLowerCase()}. It appears on the public site as soon as it is published.`}
              action={<ActionLink href={`/admin/content/${config.id}/new`}>Add {config.singular.toLowerCase()}</ActionLink>}
            />
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[720px] border-collapse text-left">
              <caption className="sr-only">{config.label}</caption>
              <thead>
                <tr className="border-b border-ink/[0.08] bg-paper">
                  <th scope="col" className="px-5 py-3 font-mono text-[9px] font-semibold uppercase tracking-[0.18em] text-ink/40">
                    {config.singular}
                  </th>
                  {config.metaFields.map((field) => (
                    <th
                      key={field}
                      scope="col"
                      className="px-5 py-3 font-mono text-[9px] font-semibold uppercase tracking-[0.18em] text-ink/40"
                    >
                      {field}
                    </th>
                  ))}
                  <th scope="col" className="px-5 py-3 font-mono text-[9px] font-semibold uppercase tracking-[0.18em] text-ink/40">
                    Status
                  </th>
                  <th scope="col" className="px-5 py-3 font-mono text-[9px] font-semibold uppercase tracking-[0.18em] text-ink/40">
                    Order
                  </th>
                  <th scope="col" className="px-5 py-3 text-right font-mono text-[9px] font-semibold uppercase tracking-[0.18em] text-ink/40">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-ink/[0.07]">
                {rows.map((row) => {
                  const id = String(row.id);
                  const title = display(row[config.titleField]);
                  const thumb =
                    typeof row.photo === "string" && row.photo
                      ? row.photo
                      : typeof row.image === "string" && row.image
                        ? row.image
                        : "";
                  return (
                    <tr key={id} className="align-top">
                      <th scope="row" className="max-w-[260px] px-5 py-4 text-[13px] font-semibold text-ink">
                        <Link
                          href={`/admin/content/${config.id}/${id}`}
                          className="flex items-center gap-3 hover:text-olive"
                        >
                          {thumb ? (
                            // eslint-disable-next-line @next/next/no-img-element
                            <img
                              src={thumb}
                              alt=""
                              className="h-9 w-9 shrink-0 rounded-md border border-ink/10 bg-paper object-cover object-top"
                            />
                          ) : null}
                          <span className="min-w-0">{title}</span>
                        </Link>
                      </th>
                      {config.metaFields.map((field) => (
                        <td key={field} className="max-w-[220px] px-5 py-4 text-[12px] text-ink/55">
                          <span className="line-clamp-2">{display(row[field])}</span>
                        </td>
                      ))}
                      <td className="px-5 py-4">
                        <span
                          className={`inline-flex rounded-full border px-2 py-0.5 font-mono text-[8.5px] uppercase tracking-[0.14em] ${
                            row.active === false
                              ? "border-ink/15 text-ink/40"
                              : "border-olive/30 bg-olive/[0.08] text-olive"
                          }`}
                        >
                          {row.active === false ? "Draft" : "Published"}
                        </span>
                      </td>
                      <td className="px-5 py-4 font-mono text-[11px] text-ink/45">
                        {display(row.order)}
                      </td>
                      <td className="px-5 py-4">
                        <div className="flex items-center justify-end gap-2">
                          <Link
                            href={`/admin/content/${config.id}/${id}`}
                            className="inline-flex h-8 items-center rounded-full border border-ink/15 px-3 text-[11.5px] font-semibold text-ink/70 transition hover:border-ink hover:text-ink"
                          >
                            Edit
                          </Link>
                          <DeleteButton collection={config.id} id={id} label={title} />
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </Panel>
    </div>
  );
}
