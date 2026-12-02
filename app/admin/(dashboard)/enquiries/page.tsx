import { Flash, PageHeader, Panel } from "@/components/admin/AdminUI";
import { EnquiriesClient } from "@/components/admin/EnquiriesClient";
import { requireEnquiryAccess } from "@/lib/admin/auth";
import { listEnquiries } from "@/lib/content/store";

export const dynamic = "force-dynamic";

export const metadata = { title: "Enquiries" };

export default async function EnquiriesPage({
  searchParams,
}: {
  searchParams: { saved?: string; deleted?: string };
}) {
  requireEnquiryAccess();

  const enquiries = await listEnquiries();

  return (
    <div className="space-y-5">
      <PageHeader
        eyebrow="Inbox"
        title="Admission enquiries"
        description="Filter, triage, and export every valid admission enquiry recorded by the website. Contact details remain private to academy administrators."
      />

      <Flash saved={Boolean(searchParams.saved)} deleted={Boolean(searchParams.deleted)} />

      <EnquiriesClient enquiries={enquiries} />

      <Panel
        title="Where enquiries come from"
        description="Delivery and exports operate independently of the database inbox."
      >
        <p className="text-[12.5px] leading-relaxed text-ink/55">
          Enquiries are written to MySQL first before email or WhatsApp notifications run, so no
          lead is ever lost. Use the filter bar above to slice leads by status, examination,
          program, or date range — CSV and JSON exports automatically match your active filters.
        </p>
      </Panel>
    </div>
  );
}
