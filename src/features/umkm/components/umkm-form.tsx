"use client";

import { useRef } from "react";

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
import { UmkmFormActions } from "@/features/umkm/components/umkm-form-actions";
import { UmkmLocationField } from "@/features/umkm/components/umkm-location-field";
import { UmkmPhotoField } from "@/features/umkm/components/umkm-photo-field";
import { UnsavedChangesDialog } from "@/features/umkm/components/unsaved-changes-dialog";
import { getCoordinates } from "@/features/umkm/lib/location";
import { useUmkmForm } from "@/features/umkm/lib/use-umkm-form";
import type { Umkm } from "@/features/umkm/types";

type TextFieldName = "nama" | "kategori" | "deskripsi" | "alamat" | "kontak";

type UmkmFormProps = {
  /** Omit for a new record. */
  initial?: Umkm;
  /** Stands in for the edit form while the record loads. */
  loading?: boolean;
  /** Offers to save and start on the next record. Called once the record is saved. */
  onAddAnother?: () => void;
};

function getFormDefaults({ initial, loading }: UmkmFormProps) {
  return {
    koordinat: (initial && getCoordinates(initial)?.join(", ")) ?? "",
    isPublished: initial?.is_published ?? true,
    submitLabel: initial || loading ? "Simpan perubahan" : "Tambah UMKM",
  };
}

export function UmkmForm({ initial, loading = false, onAddAnother }: UmkmFormProps) {
  const formRef = useRef<HTMLFormElement>(null);
  const { fieldErrors, photo, saving, error, handleSubmit } = useUmkmForm(initial, onAddAnother);

  function control(name: TextFieldName) {
    return {
      id: name,
      name,
      defaultValue: initial?.[name] ?? "",
      "aria-invalid": Boolean(fieldErrors[name]),
      "aria-describedby": fieldErrors[name] && `${name}-error`,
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
        inert={loading || saving !== false}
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
                <FieldError id="nama-error">{fieldErrors.nama?.[0]}</FieldError>
              </Field>

              <Field>
                <FieldLabel htmlFor="kategori">Kategori</FieldLabel>
                <CategoryInput
                  defaultValue={kategori.defaultValue}
                  invalid={kategori["aria-invalid"]}
                  errorId={kategori["aria-describedby"]}
                />
                <FieldError id="kategori-error">{fieldErrors.kategori?.[0]}</FieldError>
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
                <FieldError id="kontak-error">{fieldErrors.kontak?.[0]}</FieldError>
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
                  Pastikan pemilik usaha sudah setuju. Tanpa centang, data disimpan sebagai draft.
                </FieldDescription>
              </FieldContent>
            </Field>
          </CardContent>
        </Card>

        <UmkmFormActions
          submitLabel={defaults.submitLabel}
          saving={saving}
          canAddAnother={Boolean(onAddAnother)}
          error={error}
        />
      </form>

      <UnsavedChangesDialog formRef={formRef} hasNewPhoto={photo.file !== null} />
    </div>
  );
}
