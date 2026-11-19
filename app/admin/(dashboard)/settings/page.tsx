import Link from "next/link";
import { Save } from "lucide-react";
import { saveSettingsAction } from "@/app/admin/actions";
import { AdminField } from "@/components/admin/AdminFields";
import { Flash, PageHeader, Panel } from "@/components/admin/AdminUI";
import { settingFields } from "@/lib/admin/collections";
import { requireSettingsAccess } from "@/lib/admin/auth";
import { readContent } from "@/lib/content/store";

export const dynamic = "force-dynamic";

export const metadata = { title: "Site settings" };

export default async function SettingsPage({
  searchParams,
}: {
  searchParams: { saved?: string; error?: string };
}) {
  requireSettingsAccess();

  const content = await readContent();
  const values = content.settings as unknown as Record<string, unknown>;

  return (
    <div className="space-y-5">
      <PageHeader
        eyebrow="Configuration"
        title="Site settings"
        description="Academy identity, contact details, disclaimers and homepage hero copy. These feed metadata, structured data, the header, the footer and every page that quotes the academy's details."
      />

      <Flash saved={Boolean(searchParams.saved)} error={searchParams.error} />

      <form action={saveSettingsAction}>
        <Panel bodyClassName="p-5 sm:p-6">
          <div className="grid gap-5 sm:grid-cols-2">
            {settingFields.map((field) => (
              <div
                key={field.name}
                className={
                  field.type === "textarea" ||
                  field.type === "lines" ||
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
            <p className="max-w-md text-[11.5px] leading-relaxed text-ink/45">
              Changes publish immediately. Keep the canonical URL, email and phone accurate — they
              appear in search metadata, the sitemap and structured data.
            </p>
            <div className="flex flex-wrap items-center gap-2">
              <Link
                href="/admin"
                className="inline-flex h-10 items-center rounded-full border border-ink/15 px-5 text-[12.5px] font-semibold text-ink/70 transition hover:border-ink hover:text-ink"
              >
                Cancel
              </Link>
              <button
                type="submit"
                className="inline-flex h-10 items-center gap-2 rounded-full bg-olive px-5 text-[12.5px] font-semibold text-white transition hover:bg-ink"
              >
                <Save className="h-4 w-4" aria-hidden="true" />
                Save settings
              </button>
            </div>
          </div>
        </Panel>
      </form>
    </div>
  );
}
