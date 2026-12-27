import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

export function CatalogNotice({ status }: { status: "demo" | "ready" | "failed" }) {
  if (status === "ready") return null;

  return (
    <div className="pb-4 sm:pb-8">
      <Alert variant={status === "demo" ? "warning" : "destructive"}>
        <AlertTitle>
          {status === "demo" ? "Menampilkan data contoh" : "Gagal memuat data UMKM"}
        </AlertTitle>
        {status === "failed" && (
          <AlertDescription>
            Periksa koneksi internet lalu muat ulang halaman untuk mencoba lagi.
          </AlertDescription>
        )}
      </Alert>
    </div>
  );
}
