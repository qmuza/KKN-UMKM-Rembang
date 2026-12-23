"use client";

import { Delete02Icon, ImageUploadIcon, Store01Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import Image from "next/image";
import { useRef, useState } from "react";

import { Button } from "@/components/ui/button";
import { Field, FieldDescription, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { uploadUmkmPhotoAction } from "@/features/umkm/actions";
import { isSupportedImageUrl } from "@/features/umkm/lib/form-data";

type UmkmPhotoFieldProps = {
  defaultUrl: string;
  error?: string;
};

export function UmkmPhotoField({ defaultUrl, error }: UmkmPhotoFieldProps) {
  const [url, setUrl] = useState(defaultUrl);
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const canPreview = Boolean(url && isSupportedImageUrl(url));
  const displayError = uploadError ?? error;

  async function handleFileChange(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;

    setUploadError(null);
    setUploading(true);
    try {
      const data = new FormData();
      data.set("file", file);
      const result = await uploadUmkmPhotoAction(data);
      if (result.url !== undefined) {
        setUrl(result.url);
      } else {
        setUploadError(result.error);
      }
    } catch {
      setUploadError("Gagal mengunggah foto. Coba lagi.");
    } finally {
      setUploading(false);
      event.target.value = "";
    }
  }

  return (
    <Field className="sm:col-span-2">
      <FieldLabel htmlFor="foto_url">Foto produk (opsional)</FieldLabel>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
        <div className="relative aspect-4/3 w-full shrink-0 overflow-hidden rounded-lg border bg-muted sm:w-44">
          {canPreview ? (
            <Image
              src={url}
              alt="Pratinjau foto produk"
              fill
              sizes="176px"
              className="object-cover"
            />
          ) : (
            <div className="flex h-full items-center justify-center text-muted-foreground">
              <HugeiconsIcon
                icon={Store01Icon}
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
              type="file"
              accept="image/jpeg,image/png,image/webp,image/avif"
              className="sr-only"
              aria-label="Pilih file foto produk"
              onChange={handleFileChange}
            />
            <Button
              type="button"
              variant="outline"
              size="sm"
              loading={uploading}
              icon={<HugeiconsIcon icon={ImageUploadIcon} aria-hidden="true" strokeWidth={2} />}
              onClick={() => fileInputRef.current?.click()}
            >
              {url ? "Ganti foto" : "Unggah foto"}
            </Button>
            {url && (
              <Button
                type="button"
                variant="ghost"
                size="sm"
                icon={<HugeiconsIcon icon={Delete02Icon} aria-hidden="true" strokeWidth={2} />}
                onClick={() => {
                  setUrl("");
                  setUploadError(null);
                }}
              >
                Hapus
              </Button>
            )}
          </div>

          <Input
            id="foto_url"
            name="foto_url"
            type="url"
            value={url}
            onChange={(event) => {
              setUrl(event.target.value);
              setUploadError(null);
            }}
            aria-invalid={Boolean(displayError)}
            placeholder="Atau tempel URL foto Supabase / Unsplash"
          />
          <FieldDescription>Format JPG, PNG, WebP, atau AVIF maksimal 5 MB.</FieldDescription>
          <FieldError>{displayError}</FieldError>
        </div>
      </div>
    </Field>
  );
}
