import { type RefObject, useEffect, useRef } from "react";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { useLeaveGuard } from "@/features/umkm/lib/use-leave-guard";

type UnsavedChangesDialogProps = {
  formRef: RefObject<HTMLFormElement | null>;
  /** A chosen photo only joins the form's values once it is uploaded. */
  hasNewPhoto: boolean;
};

function readValues(form: HTMLFormElement | null) {
  return form ? JSON.stringify([...new FormData(form)]) : "";
}

/** Asks before leaving a form whose values differ from the ones it opened with. */
export function UnsavedChangesDialog({ formRef, hasNewPhoto }: UnsavedChangesDialogProps) {
  const initialValues = useRef("");
  const { asking, stay, leave } = useLeaveGuard(
    () => hasNewPhoto || readValues(formRef.current) !== initialValues.current,
  );

  useEffect(() => {
    initialValues.current = readValues(formRef.current);
  }, [formRef]);

  return (
    <AlertDialog
      open={asking}
      onOpenChange={(open) => {
        if (!open) stay();
      }}
    >
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Buang perubahan?</AlertDialogTitle>
          <AlertDialogDescription>Isian yang belum disimpan akan hilang.</AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Lanjut mengedit</AlertDialogCancel>
          <AlertDialogAction variant="destructive" onClick={leave}>
            Buang perubahan
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
