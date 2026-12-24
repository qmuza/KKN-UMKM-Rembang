import { useEffect, useRef, useState } from "react";

import { parseUmkmForm, type UmkmFieldErrors } from "@/features/umkm/lib/form-data";
import { useSaveUmkm } from "@/features/umkm/lib/use-save-umkm";
import { useUmkmPhoto } from "@/features/umkm/lib/use-umkm-photo";
import type { Umkm } from "@/features/umkm/types";

type SubmitButton = "submit" | "another";

/** The button named "another" saves, then calls `onAddAnother` instead of leaving the form. */
export function useUmkmForm(initial: Umkm | undefined, onAddAnother?: () => void) {
  const [fieldErrors, setFieldErrors] = useState<UmkmFieldErrors>({});
  const [pressed, setPressed] = useState<SubmitButton>("submit");
  const { save, saving, error } = useSaveUmkm(initial?.id);
  const photo = useUmkmPhoto(initial?.foto_path ?? null);

  const focused = useRef<Element | null>(null);
  const busy = photo.uploading || saving;

  // The form is inert while it saves, which drops the focus. A failed save gives it back.
  useEffect(() => {
    if (!busy && focused.current instanceof HTMLElement) focused.current.focus();
  }, [busy]);

  async function handleSubmit(event: React.SubmitEvent<HTMLFormElement>) {
    event.preventDefault();

    const form = event.currentTarget;
    const { submitter } = event.nativeEvent;
    const another = submitter instanceof HTMLButtonElement && submitter.value === "another";
    setPressed(another ? "another" : "submit");

    const { values, fieldErrors: invalid } = parseUmkmForm(new FormData(form));
    setFieldErrors(invalid ?? {});
    if (!values) {
      const firstInvalid = form.elements.namedItem(Object.keys(invalid)[0] ?? "");
      if (firstInvalid instanceof HTMLElement) firstInvalid.focus();
      return;
    }

    focused.current = document.activeElement;
    try {
      const foto_path = await photo.upload();
      // The admin may have discarded the form during the upload.
      if (form.isConnected) save({ ...values, foto_path }, another ? onAddAnother : undefined);
    } catch {
      // The photo field shows why the upload failed.
    }
  }

  return {
    fieldErrors,
    photo,
    /** The button that started the save, while it runs. */
    saving: busy && pressed,
    error,
    handleSubmit,
  };
}
