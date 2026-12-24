import { PageHeader } from "@/components/page-header";
import { UmkmForm } from "@/features/umkm/components/umkm-form";

export default function EditUmkmLoading() {
  return (
    <div className="max-w-3xl space-y-6">
      <PageHeader parent={{ href: "/admin", label: "Daftar UMKM" }} />
      <UmkmForm loading />
    </div>
  );
}
