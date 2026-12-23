import { Alert, AlertTitle } from "@/components/ui/alert";

export function CatalogNotice({ status }: { status: "demo" | "ready" | "failed" }) {
  if (status === "ready") return null;

  return (
    <div className="mb-8 px-4 sm:px-8">
      <Alert variant={status === "demo" ? "warning" : "destructive"}>
        <AlertTitle>
          {status === "demo" ? "Menampilkan data contoh" : "Gagal memuat data UMKM"}
        </AlertTitle>
      </Alert>
    </div>
  );
}
