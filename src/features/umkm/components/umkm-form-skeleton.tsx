import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Field } from "@/components/ui/field";
import { Skeleton } from "@/components/ui/skeleton";
import { Typography } from "@/components/ui/typography";

const wideFields = ["Alamat (opsional)", "Nomor WhatsApp (opsional)"];

function FieldSkeleton({ label }: { label: string }) {
  return (
    <Field>
      <Typography variant="label">{label}</Typography>
      <Skeleton className="h-9" />
    </Field>
  );
}

/** Stands in for `UmkmForm` while the record loads. */
export function UmkmFormSkeleton() {
  return (
    <div aria-busy="true" className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Informasi usaha</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-5 sm:grid-cols-2">
            <FieldSkeleton label="Nama usaha" />
            <FieldSkeleton label="Kategori" />
            <div className="sm:col-span-2">
              <Field>
                <Typography variant="label">Deskripsi (opsional)</Typography>
                <Skeleton className="h-20" />
              </Field>
            </div>
            {wideFields.map((label) => (
              <div key={label} className="sm:col-span-2">
                <FieldSkeleton label={label} />
              </div>
            ))}
            <div className="sm:col-span-2">
              <Field>
                <Typography variant="label">Foto produk (opsional)</Typography>
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                  <Skeleton className="aspect-3/2 w-full shrink-0 sm:w-48" />
                  <div className="flex flex-col gap-3">
                    <Skeleton className="h-7.5 w-24" />
                    <Typography variant="caption">
                      JPG, PNG, WebP, atau AVIF, maksimal 5 MB.
                    </Typography>
                  </div>
                </div>
              </Field>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Lokasi (opsional)</CardTitle>
          <Skeleton className="h-7.5 w-28" />
        </CardHeader>
        <CardContent>
          <div className="space-y-5">
            <div className="space-y-2">
              <Skeleton className="h-72" />
              <Typography variant="caption">
                Klik peta untuk menandai lokasi. Titik dapat digeser.
              </Typography>
            </div>
            <div className="grid gap-5 sm:grid-cols-2">
              <FieldSkeleton label="Latitude" />
              <FieldSkeleton label="Longitude" />
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardContent>
          <div className="flex gap-2.5">
            <Skeleton className="size-4" />
            <div className="flex-1 space-y-0.5">
              <Typography variant="label">Tayangkan di katalog publik</Typography>
              <Typography variant="caption">
                Jika tidak dicentang, data disimpan sebagai draft.
              </Typography>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="flex justify-end gap-2">
        <Skeleton className="h-9 w-16" />
        <Skeleton className="h-9 w-40" />
      </div>
    </div>
  );
}
