"use client";

import Link from "next/link";
import { useActionState } from "react";

import { FormError } from "@/components/form-error";
import {
  Autocomplete,
  AutocompleteContent,
  AutocompleteInput,
  AutocompleteItem,
  AutocompleteList,
} from "@/components/ui/autocomplete";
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
import { saveUmkmAction } from "@/features/umkm/actions";
import { UmkmLocationField } from "@/features/umkm/components/umkm-location-field";
import { UmkmPhotoField } from "@/features/umkm/components/umkm-photo-field";
import { suggestedCategories } from "@/features/umkm/lib/categories";
import type { Umkm } from "@/features/umkm/types";
import { getText } from "@/lib/form-data";

type TextFieldName = "nama" | "kategori" | "deskripsi" | "alamat" | "kontak";

type FormState = Awaited<ReturnType<typeof saveUmkmAction>> & { submitted?: FormData };

async function submitForm(_state: FormState, formData: FormData): Promise<FormState> {
  return { ...(await saveUmkmAction(formData)), submitted: formData };
}

function readField(
  submitted: FormData | undefined,
  fallback: string | number | null | undefined,
  name: string,
) {
  return submitted ? getText(submitted, name) : String(fallback ?? "");
}

function getFormDefaults(initial: Umkm | undefined, submitted: FormData | undefined) {
  return {
    fotoUrl: readField(submitted, initial?.foto_url, "foto_url"),
    latitude: readField(submitted, initial?.latitude, "latitude"),
    longitude: readField(submitted, initial?.longitude, "longitude"),
    isPublished: submitted
      ? submitted.get("is_published") === "on"
      : (initial?.is_published ?? true),
  };
}

export function UmkmForm({ initial }: { initial?: Umkm }) {
  const [state, formAction, pending] = useActionState(submitForm, {});
  const { error, fieldErrors, submitted } = state;

  // React resets the form after every action, so a rejected submission is restored from its own data.
  function control(name: TextFieldName) {
    return {
      id: name,
      name,
      defaultValue: submitted ? getText(submitted, name) : (initial?.[name] ?? ""),
      "aria-invalid": Boolean(fieldErrors && name in fieldErrors),
    };
  }

  const kategori = control("kategori");
  const defaults = getFormDefaults(initial, submitted);
  const submitLabel = initial ? "Simpan perubahan" : "Tambah UMKM";

  return (
    <form action={formAction} className="space-y-6">
      <Input type="hidden" name="id" value={initial?.id ?? ""} />

      <FormError message={error} />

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
              <FieldError>{fieldErrors?.nama}</FieldError>
            </Field>

            <Field>
              <FieldLabel htmlFor="kategori">Kategori</FieldLabel>
              <Autocomplete
                key={kategori.defaultValue}
                name="kategori"
                defaultValue={kategori.defaultValue}
                openOnFocus
              >
                <AutocompleteInput
                  id="kategori"
                  required
                  aria-invalid={kategori["aria-invalid"]}
                  placeholder="Pilih atau tulis kategori"
                />
                <AutocompleteContent>
                  <AutocompleteList>
                    {suggestedCategories.map((category) => (
                      <AutocompleteItem key={category} value={category}>
                        {category}
                      </AutocompleteItem>
                    ))}
                  </AutocompleteList>
                </AutocompleteContent>
              </Autocomplete>
              <FieldError>{fieldErrors?.kategori}</FieldError>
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
            </Field>

            <UmkmPhotoField
              key={defaults.fotoUrl}
              defaultUrl={defaults.fotoUrl}
              error={fieldErrors?.foto_url}
            />
          </div>
        </CardContent>
      </Card>

      <UmkmLocationField
        key={`${defaults.latitude},${defaults.longitude}`}
        defaultLatitude={defaults.latitude}
        defaultLongitude={defaults.longitude}
        latitudeError={fieldErrors?.latitude}
        longitudeError={fieldErrors?.longitude}
      />

      <Field orientation="horizontal">
        <Checkbox id="is_published" name="is_published" defaultChecked={defaults.isPublished} />
        <FieldContent>
          <FieldLabel htmlFor="is_published">Tayangkan di katalog publik</FieldLabel>
          <FieldDescription>Jika tidak dicentang, data disimpan sebagai draft.</FieldDescription>
        </FieldContent>
      </Field>

      <div className="flex justify-end gap-2">
        <Button variant="outline" render={<Link href="/admin" />}>
          Batal
        </Button>
        <Button type="submit" loading={pending}>
          {submitLabel}
        </Button>
      </div>
    </form>
  );
}
