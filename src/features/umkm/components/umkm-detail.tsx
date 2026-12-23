import { Cancel01Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Typography } from "@/components/ui/typography";
import { UmkmPhoto } from "@/features/umkm/components/umkm-photo";
import { directionsLink, getCoordinates } from "@/features/umkm/lib/location";
import { whatsappLink } from "@/features/umkm/lib/whatsapp";
import type { Umkm } from "@/features/umkm/types";

type UmkmDetailProps = {
  umkm: Umkm;
  onClose: () => void;
};

export function UmkmDetail({ umkm, onClose }: UmkmDetailProps) {
  const contactHref = whatsappLink(umkm.kontak);
  const coordinates = getCoordinates(umkm);

  return (
    <div>
      <div className="flex items-start gap-4">
        <div className="relative size-16 shrink-0 overflow-hidden rounded-lg border">
          <UmkmPhoto umkm={umkm} sizes="64px" />
        </div>
        <div className="min-w-0 flex-1">
          <Badge variant="outline">{umkm.kategori}</Badge>
          <Typography variant="h3" clamp="truncate" className="mt-1">
            {umkm.nama}
          </Typography>
          <Typography variant="muted" clamp="truncate">
            {umkm.alamat || "Alamat belum diisi"}
          </Typography>
        </div>
        <Button variant="ghost" size="icon-sm" aria-label="Tutup detail" onClick={onClose}>
          <HugeiconsIcon icon={Cancel01Icon} aria-hidden="true" strokeWidth={2} />
        </Button>
      </div>

      <Typography variant="muted" clamp={3} className="mt-4">
        {umkm.deskripsi || "Belum ada deskripsi usaha."}
      </Typography>

      <div className="mt-4 grid gap-2 sm:grid-cols-2">
        {contactHref ? (
          <Button render={<a href={contactHref} target="_blank" rel="noopener noreferrer" />}>
            Hubungi via WhatsApp
          </Button>
        ) : (
          <Button disabled variant="secondary">
            Kontak belum tersedia
          </Button>
        )}
        {coordinates ? (
          <Button
            variant="outline"
            render={
              <a href={directionsLink(coordinates)} target="_blank" rel="noopener noreferrer" />
            }
          >
            Buka Google Maps
          </Button>
        ) : (
          <Button disabled variant="secondary">
            Koordinat belum diisi
          </Button>
        )}
      </div>
    </div>
  );
}
