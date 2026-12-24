import { AdminShell } from "@/components/admin-shell";
import { siteConfig } from "@/config/site";
import { SignOutItem } from "@/features/auth/components/sign-out-item";
import { requireAdmin } from "@/features/auth/queries";

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  await requireAdmin();

  return (
    <AdminShell brandName={siteConfig.headerBrand} accountMenu={<SignOutItem />}>
      {children}
    </AdminShell>
  );
}
