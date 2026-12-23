import { AdminShell } from "@/components/admin-shell";
import { siteConfig } from "@/config/site";
import { signOutAction } from "@/features/auth/actions";
import { requireAdmin } from "@/features/auth/queries";

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  await requireAdmin();

  return (
    <AdminShell brandName={siteConfig.headerBrand} signOutAction={signOutAction}>
      {children}
    </AdminShell>
  );
}
