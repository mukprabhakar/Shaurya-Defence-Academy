import { AdmissionsClient } from "@/components/admin/AdmissionsClient";
import { Flash, PageHeader } from "@/components/admin/AdminUI";
import { admissionDataMap } from "@/lib/admin/admission-tools";
import { requireEnquiryAccess } from "@/lib/admin/auth";
import { listAdmissionApplications } from "@/lib/content/store";

export const dynamic = "force-dynamic";

export default async function AdmissionsPage({
  searchParams,
}: {
  searchParams: { saved?: string; deleted?: string };
}) {
  requireEnquiryAccess();

  const rawApplications = await listAdmissionApplications();
  const applications = rawApplications.map((item) => ({
    id: item.id,
    createdAt: item.createdAt.toISOString(),
    status: item.status,
    fullName: item.fullName,
    email: item.email,
    mobile: item.mobile,
    targetForce: item.targetForce,
    targetEntry: item.targetEntry,
    programTrack: item.programTrack,
    data: admissionDataMap(item.data),
    consent: item.consent,
    consentAt: item.consentAt ? item.consentAt.toISOString() : null,
  }));

  return (
    <div className="space-y-5">
      <PageHeader
        eyebrow="Inbox"
        title="Admission forms"
        description="Full student admission and pre-medical forms submitted from /admission-form, newest first. Section 4 screening results are recorded by the medical cell at the appointment."
      />

      <Flash saved={Boolean(searchParams.saved)} deleted={Boolean(searchParams.deleted)} />

      <AdmissionsClient applications={applications} />
    </div>
  );
}
