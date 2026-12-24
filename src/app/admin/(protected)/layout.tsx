import { Suspense } from "react";

import { AdminShell } from "@/components/admin-shell";
import { siteConfig } from "@/config/site";
import { SignOutItem } from "@/features/auth/components/sign-out-item";
import { requireAdmin } from "@/features/auth/queries";

async function AdminGuard() {
  await requireAdmin();
  return null;
}

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <AdminShell brandName={siteConfig.headerBrand} accountMenu={<SignOutItem />}>
      {/* Awaited here instead of in the layout, so the shell streams before the check finishes. */}
      <Suspense>
        <AdminGuard />
      </Suspense>
      {children}
    </AdminShell>
  );
}
