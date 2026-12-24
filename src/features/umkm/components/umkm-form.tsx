"use client";

import Link from "next/link";
import { useRef, useState } from "react";

import { FormError } from "@/components/form-error";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldError,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { siteConfig } from "@/config/site";
import { CategoryInput } from "@/features/umkm/components/category-input";
import { UmkmLocationField } from "@/features/umkm/components/umkm-location-field";
import { UmkmPhotoField } from "@/features/umkm/components/umkm-photo-field";
import { UnsavedChangesDialog } from "@/features/umkm/components/unsaved-changes-dialog";
import { parseUmkmForm, type UmkmFieldErrors } from "@/features/umkm/lib/form-data";
import { getCoordinates } from "@/features/umkm/lib/location";
import { useSaveUmkm } from "@/features/umkm/lib/use-save-umkm";
import { useUmkmPhoto } from "@/features/umkm/lib/use-umkm-photo";
import type { Umkm } from "@/features/umkm/types";

type TextFieldName = "nama" | "kategori" | "deskripsi" | "alamat" | "kontak";

type UmkmFormProps = {
  /** Omit for a new record. */
  initial?: Umkm;
  /** Stands in for the edit form while the record loads. */
  loading?: boolean;
};

function getFormDefaults({ initial, loading }: UmkmFormProps) {
  return {
    koordinat: (initial && getCoordinates(initial)?.join(", ")) ?? "",
    isPublished: initial?.is_published ?? true,
    submitLabel: initial || loading ? "Simpan perubahan" : "Tambah UMKM",
  };
}

export function UmkmForm({ initial, loading = false }: UmkmFormProps) {
  const [fieldErrors, setFieldErrors] = useState<UmkmFieldErrors>({});
  const { save, saving, error } = useSaveUmkm(initial?.id);
  const formRef = useRef<HTMLFormElement>(null);
  const photo = useUmkmPhoto(initial?.foto_path ?? null);

  async function handleSubmit(event: React.SubmitEvent<HTMLFormElement>) {
    event.preventDefault();

    const form = event.currentTarget;
    const { values, fieldErrors: invalid } = parseUmkmForm(new FormData(form));
    setFieldErrors(invalid ?? {});
    if (!values) {
      const firstInvalid = form.elements.namedItem(Object.keys(invalid)[0] ?? "");
      if (firstInvalid instanceof HTMLElement) firstInvalid.focus();
      return;
    }

    try {
      save({ ...values, foto_path: await photo.upload() });
    } catch {
      // The photo field shows why the upload failed.
    }
  }

  function control(name: TextFieldName) {
    return {
      id: name,
      name,
      defaultValue: initial?.[name] ?? "",
      "aria-invalid": Boolean(fieldErrors[name]),
    };
  }

  const kategori = control("kategori");
  const defaults = getFormDefaults({ initial, loading });

  return (
    <div>
      <form
        ref={formRef}
        onSubmit={handleSubmit}
        noValidate
        inert={loading}
        aria-busy={loading || undefined}
        className="fields-loading space-y-6"
      >
        <Card>
          <CardHeader>
            <CardTitle>Informasi usaha</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid gap-5 sm:grid-cols-2">
              <Field>
                <FieldLabel htmlFor="nama">Nama usaha</FieldLabel>
                <Input
                  {...control("nama")}
                  required
                  placeholder="Contoh: Keripik Pisang Sri Rejeki"
                />
                <FieldError>{fieldErrors.nama?.[0]}</FieldError>
              </Field>

              <Field>
                <FieldLabel htmlFor="kategori">Kategori</FieldLabel>
                <CategoryInput
                  defaultValue={kategori.defaultValue}
                  invalid={kategori["aria-invalid"]}
                />
                <FieldError>{fieldErrors.kategori?.[0]}</FieldError>
              </Field>

              <Field className="sm:col-span-2">
                <FieldLabel htmlFor="deskripsi">Deskripsi (opsional)</FieldLabel>
                <Textarea
                  {...control("deskripsi")}
                  rows={4}
                  placeholder="Produk atau layanan yang ditawarkan"
                />
              </Field>

              <Field className="sm:col-span-2">
                <FieldLabel htmlFor="alamat">Alamat (opsional)</FieldLabel>
                <Input
                  {...control("alamat")}
                  placeholder={`Dusun, RT/RW, ${siteConfig.villageFullName}`}
                />
              </Field>

              <Field className="sm:col-span-2">
                <FieldLabel htmlFor="kontak">Nomor WhatsApp (opsional)</FieldLabel>
                <Input
                  {...control("kontak")}
                  type="tel"
                  inputMode="tel"
                  placeholder="0812-3456-7890"
                />
                <FieldError>{fieldErrors.kontak?.[0]}</FieldError>
              </Field>

              <Input type="hidden" name="foto_path" value={photo.path ?? ""} />
              <UmkmPhotoField
                loading={loading}
                previewUrl={photo.previewUrl}
                file={photo.file}
                onChoose={photo.choose}
                onRemove={photo.remove}
              />
            </div>
          </CardContent>
        </Card>

        <UmkmLocationField
          defaultValue={defaults.koordinat}
          error={fieldErrors.koordinat?.[0]}
          loading={loading}
        />

        <Card>
          <CardContent>
            <Field orientation="horizontal">
              <Checkbox
                id="is_published"
                name="is_published"
                defaultChecked={defaults.isPublished}
              />
              <FieldContent>
                <FieldLabel htmlFor="is_published">Tayangkan di katalog publik</FieldLabel>
                <FieldDescription>
                  Jika tidak dicentang, data disimpan sebagai draft.
                </FieldDescription>
              </FieldContent>
            </Field>
          </CardContent>
        </Card>

        <div className="sticky bottom-0 z-10 -mx-px border-t bg-background safe-bottom">
          <div className="space-y-3 py-3">
            <FormError message={error} />
            <div className="flex justify-end gap-2">
              <Button variant="outline" render={<Link href="/admin" />}>
                Batal
              </Button>
              <Button type="submit" loading={photo.uploading || saving}>
                {defaults.submitLabel}
              </Button>
            </div>
          </div>
        </div>
      </form>

      <UnsavedChangesDialog formRef={formRef} hasNewPhoto={photo.file !== null} />
    </div>
  );
}
