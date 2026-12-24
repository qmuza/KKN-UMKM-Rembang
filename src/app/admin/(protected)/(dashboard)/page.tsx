import type { Metadata } from "next";

import { AdminDashboard } from "@/features/umkm/components/admin-dashboard";
import { getAdminUmkm } from "@/features/umkm/queries";

export const metadata: Metadata = {
  title: "Daftar UMKM",
  robots: { index: false, follow: false },
};

export default async function AdminDashboardPage() {
  const data = await getAdminUmkm();

  return <AdminDashboard data={data} />;
}
