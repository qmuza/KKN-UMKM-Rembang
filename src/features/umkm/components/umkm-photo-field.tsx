"use client";

import { Delete02Icon, Image01Icon, ImageUploadIcon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import Image from "next/image";
import { useRef } from "react";

import { Button } from "@/components/ui/button";
import { Field, FieldDescription, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { photoExtensions } from "@/features/umkm/lib/photo";

type UmkmPhotoFieldProps = {
  previewUrl: string | null;
  error?: string;
  onChoose: (file: File) => void;
  onRemove: () => void;
};

export function UmkmPhotoField({ previewUrl, error, onChoose, onRemove }: UmkmPhotoFieldProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);

  function handleFileChange(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    // Cleared so that choosing the same file again still fires a change.
    event.target.value = "";
    if (file) onChoose(file);
  }

  return (
    <Field className="sm:col-span-2">
      <FieldLabel htmlFor="foto">Foto produk (opsional)</FieldLabel>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
        <div className="relative aspect-3/2 w-full shrink-0 overflow-hidden rounded-lg border bg-elevated sm:w-48">
          {previewUrl ? (
            <Image
              src={previewUrl}
              alt="Pratinjau foto produk"
              fill
              sizes="(max-width: 640px) 100vw, 192px"
              unoptimized={previewUrl.startsWith("blob:")}
              className="object-cover"
            />
          ) : (
            <div className="flex h-full items-center justify-center text-muted-foreground">
              <HugeiconsIcon
                icon={Image01Icon}
                aria-hidden="true"
                className="size-8"
                strokeWidth={1.25}
              />
            </div>
          )}
        </div>

        <div className="flex min-w-0 flex-1 flex-col gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <Input
              ref={fileInputRef}
              id="foto"
              type="file"
              accept={Object.keys(photoExtensions).join(",")}
              className="hidden"
              onChange={handleFileChange}
            />
            <Button
              type="button"
              variant="outline"
              size="sm"
              icon={<HugeiconsIcon icon={ImageUploadIcon} aria-hidden="true" strokeWidth={1.75} />}
              onClick={() => fileInputRef.current?.click()}
            >
              {previewUrl ? "Ganti foto" : "Pilih foto"}
            </Button>
            {previewUrl && (
              <Button
                type="button"
                variant="ghost"
                size="sm"
                icon={<HugeiconsIcon icon={Delete02Icon} aria-hidden="true" strokeWidth={1.75} />}
                onClick={onRemove}
              >
                Hapus
              </Button>
            )}
          </div>
          <FieldDescription>JPG, PNG, WebP, atau AVIF, maksimal 5 MB.</FieldDescription>
          <FieldError>{error}</FieldError>
        </div>
      </div>
    </Field>
  );
}
