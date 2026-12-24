import { Cancel01Icon, MapsIcon, WhatsappIcon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";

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
          <Typography variant="h3" clamp={2}>
            {umkm.nama}
          </Typography>
          <Typography variant="caption" clamp={2} className="mt-0.5">
            {[umkm.kategori, umkm.alamat].filter(Boolean).join(" · ")}
          </Typography>
        </div>
        <Button variant="ghost" size="icon-sm" aria-label="Tutup detail" onClick={onClose}>
          <HugeiconsIcon icon={Cancel01Icon} aria-hidden="true" strokeWidth={2} />
        </Button>
      </div>

      {umkm.deskripsi && (
        <Typography variant="body" className="mt-4 break-words">
          {umkm.deskripsi}
        </Typography>
      )}

      {(contactHref || coordinates) && (
        <div className="mt-4 flex flex-wrap gap-2">
          {contactHref && (
            <Button
              className="flex-1"
              icon={<HugeiconsIcon icon={WhatsappIcon} aria-hidden="true" strokeWidth={1.75} />}
              render={<a href={contactHref} target="_blank" rel="noopener noreferrer" />}
            >
              Hubungi
            </Button>
          )}
          {coordinates && (
            <Button
              variant="outline"
              className="flex-1"
              icon={<HugeiconsIcon icon={MapsIcon} aria-hidden="true" strokeWidth={1.75} />}
              render={
                <a href={directionsLink(coordinates)} target="_blank" rel="noopener noreferrer" />
              }
            >
              Petunjuk arah
            </Button>
          )}
        </div>
      )}
    </div>
  );
}
