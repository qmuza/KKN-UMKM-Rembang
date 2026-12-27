import { MapsIcon, WhatsappIcon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";

import { Button } from "@/components/ui/button";
import { directionsLink, getCoordinates } from "@/features/umkm/lib/location";
import { whatsappLink } from "@/features/umkm/lib/whatsapp";
import type { Umkm } from "@/features/umkm/types";

/** The ways to reach a business, for a row that wraps. */
export function UmkmLinks({ umkm }: { umkm: Umkm }) {
  const contactHref = whatsappLink(umkm.kontak);
  const coordinates = getCoordinates(umkm);

  return (
    <>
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
          variant={contactHref ? "outline" : "default"}
          className="flex-1"
          icon={<HugeiconsIcon icon={MapsIcon} aria-hidden="true" strokeWidth={1.75} />}
          render={
            <a href={directionsLink(coordinates)} target="_blank" rel="noopener noreferrer" />
          }
        >
          Petunjuk arah
        </Button>
      )}
    </>
  );
}
