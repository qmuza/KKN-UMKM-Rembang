"use client";

import { Delete02Icon, Image01Icon, ImageUploadIcon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { isDefinedError } from "@orpc/client";
import { useMutationState } from "@tanstack/react-query";
import Image from "next/image";
import { useRef, useState } from "react";

import { Button } from "@/components/ui/button";
import { Field, FieldDescription, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { getPhotoFileError, photoExtensions } from "@/features/umkm/lib/photo";
import { photoUploadKey } from "@/features/umkm/lib/use-umkm-photo";
import { getErrorMessage } from "@/rpc/error-message";

type UmkmPhotoFieldProps = {
  loading: boolean;
  previewUrl: string | null;
  file: File | null;
  onChoose: (file: File) => void;
  onRemove: () => void;
};

function getUploadErrorMessage(error: Error | null | undefined) {
  if (!error) return undefined;
  return isDefinedError(error)
    ? getErrorMessage(error, {})
    : "Foto gagal diunggah. Periksa koneksi lalu coba lagi.";
}

/** The upload runs on save, when this field may be off screen. */
function scrollToError(node: HTMLDivElement | null) {
  node?.scrollIntoView({ block: "center" });
}

export function UmkmPhotoField({
  loading,
  previewUrl,
  file,
  onChoose,
  onRemove,
}: UmkmPhotoFieldProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [fileError, setFileError] = useState<string | null>(null);
  // Matching on the file drops the error once another photo is chosen or this one is removed.
  const uploadError = useMutationState({
    filters: {
      mutationKey: photoUploadKey,
      predicate: (mutation) => mutation.state.variables === file,
    },
    select: (mutation) => mutation.state.error,
  }).at(-1);

  async function handleFileChange(event: React.ChangeEvent<HTMLInputElement>) {
    const chosen = event.target.files?.[0];
    // Cleared so that choosing the same file again still fires a change.
    event.target.value = "";
    if (!chosen) return;

    const error = await getPhotoFileError(chosen);
    setFileError(error);
    if (!error) onChoose(chosen);
  }

  function handleRemove() {
    setFileError(null);
    onRemove();
  }

  return (
    <Field className="sm:col-span-2">
      <FieldLabel htmlFor="foto">Foto produk (opsional)</FieldLabel>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
        <div className="relative aspect-3/2 w-full shrink-0 overflow-hidden rounded-lg border bg-elevated sm:w-48">
          {loading && <Skeleton className="size-full" />}
          {!loading && previewUrl && (
            <Image
              src={previewUrl}
              alt="Pratinjau foto produk"
              fill
              sizes="(max-width: 640px) 100vw, 192px"
              unoptimized={previewUrl.startsWith("blob:")}
              className="object-cover"
            />
          )}
          {!loading && !previewUrl && (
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
                onClick={handleRemove}
              >
                Hapus foto
              </Button>
            )}
          </div>
          <FieldDescription>JPG, PNG, WebP, atau AVIF.</FieldDescription>
          <FieldError ref={scrollToError}>
            {fileError ?? getUploadErrorMessage(uploadError)}
          </FieldError>
        </div>
      </div>
    </Field>
  );
}
