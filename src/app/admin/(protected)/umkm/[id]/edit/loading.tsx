import { PageHeader } from "@/components/page-header";
import { UmkmFormSkeleton } from "@/features/umkm/components/umkm-form-skeleton";

export default function EditUmkmLoading() {
  return (
    <div className="max-w-3xl space-y-6">
      <PageHeader parent={{ href: "/admin", label: "Daftar UMKM" }} />
      <UmkmFormSkeleton />
    </div>
  );
}
