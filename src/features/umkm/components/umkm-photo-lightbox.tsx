"use client";

import { Cancel01Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { Button as ButtonPrimitive } from "@ui-sdk/react/button";
import { Dialog, DialogBackdrop, DialogContent, DialogTitle } from "@ui-sdk/react/dialog";
import Image from "next/image";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { UmkmPhoto } from "@/features/umkm/components/umkm-photo";
import { getPhotoUrl } from "@/features/umkm/lib/photo";
import type { Umkm } from "@/features/umkm/types";

type UmkmPhotoLightboxProps = {
  umkm: Umkm;
};

/**
 * Fixed-aspect hero photo on the business detail page. When a real photo exists, clicking opens
 * a full-resolution lightbox dialog so visitors can inspect menus, products, or storefronts.
 */
export function UmkmPhotoLightbox({ umkm }: UmkmPhotoLightboxProps) {
  const [open, setOpen] = useState(false);

  if (!umkm.foto_path) {
    return (
      <div className="relative aspect-3/2 overflow-hidden">
        <UmkmPhoto
          umkm={umkm}
          loading="eager"
          sizes="(min-width: 1280px) 640px, (min-width: 1024px) 50vw, 100vw"
        />
      </div>
    );
  }

  const fullUrl = getPhotoUrl(umkm.foto_path);

  return (
    <>
      <ButtonPrimitive
        type="button"
        aria-label={`Perbesar foto ${umkm.nama}`}
        onClick={() => setOpen(true)}
        className="group relative block aspect-3/2 w-full overflow-hidden outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset"
      >
        <UmkmPhoto
          umkm={umkm}
          loading="eager"
          sizes="(min-width: 1280px) 640px, (min-width: 1024px) 50vw, 100vw"
        />
        <span className="pointer-events-none absolute right-3 bottom-3 rounded-full bg-foreground/75 px-2.5 py-1 text-xs font-medium text-background opacity-0 transition-opacity duration-150 group-hover:opacity-100 group-focus-visible:opacity-100 supports-backdrop-filter:backdrop-blur-xs pointer-coarse:opacity-100">
          Perbesar
        </span>
      </ButtonPrimitive>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogBackdrop className="fixed inset-0 z-50 bg-scrim transition-opacity duration-150 data-ending-style:pointer-events-none data-ending-style:opacity-0 data-starting-style:opacity-0 supports-backdrop-filter:backdrop-blur-xs" />
        <DialogContent className="fixed inset-4 z-50 m-auto flex max-h-dvh max-w-4xl flex-col items-center justify-center transition-panel outline-none data-ending-style:pointer-events-none data-ending-style:scale-95 data-ending-style:opacity-0 data-starting-style:scale-95 data-starting-style:opacity-0">
          <div className="relative flex max-h-full w-full flex-col overflow-hidden rounded-xl bg-popover shadow-2xl ring-1 ring-line">
            <div className="flex items-center justify-between gap-3 border-b px-4 py-2.5">
              <DialogTitle className="truncate text-sm font-medium text-foreground">
                {umkm.nama}
              </DialogTitle>
              <Button
                type="button"
                variant="ghost"
                size="icon-sm"
                aria-label="Tutup foto"
                onClick={() => setOpen(false)}
              >
                <HugeiconsIcon icon={Cancel01Icon} aria-hidden="true" strokeWidth={2} />
              </Button>
            </div>
            <div className="relative aspect-3/2 lightbox-frame min-h-0 w-full flex-1 bg-canvas">
              <Image
                src={fullUrl}
                alt={`Foto ${umkm.nama}`}
                fill
                sizes="(min-width: 1024px) 896px, 100vw"
                className="object-contain"
              />
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
