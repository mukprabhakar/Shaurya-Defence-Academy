import { requireAdmin } from "@/lib/admin/auth";
import { canViewEnquiries } from "@/lib/admin/roles";
import { countAdmissionApplications, countEnquiries } from "@/lib/content/store";
import { AdminShell } from "@/components/admin/AdminShell";

export const dynamic = "force-dynamic";

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  const user = requireAdmin();

  const inbox = canViewEnquiries(user.role)
    ? await Promise.all([countEnquiries(), countAdmissionApplications()]).then(
        ([enquiries, admissions]) => ({
          enquiries: enquiries.NEW,
          admissions: admissions.NEW,
        }),
      )
    : null;

  return (
    <AdminShell user={user} inbox={inbox}>
      {children}
    </AdminShell>
  );
}
