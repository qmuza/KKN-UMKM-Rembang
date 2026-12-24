import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { useTransition } from "react";
import type { z } from "zod";

import { toast } from "@/components/ui/toast";
import { forgetDashboardState } from "@/features/umkm/lib/dashboard-state";
import type { umkmInput } from "@/features/umkm/schema";
import { rpc } from "@/rpc/client";
import { getErrorMessage } from "@/rpc/error-message";

/** Creates a UMKM, or updates the one with this ID. */
export function useSaveUmkm(id: string | undefined) {
  const router = useRouter();
  const [leaving, startLeaving] = useTransition();

  /** Also runs when the admin has left the form, so they learn that it was saved after all. */
  function confirmSaved(message: string) {
    toast.success(message);
    router.refresh();
  }

  const creation = useMutation(
    rpc.umkm.createUmkm.mutationOptions({
      onSuccess: (_, { nama, is_published }) => {
        // An earlier search or filter could hide the new record.
        forgetDashboardState();
        confirmSaved(
          `${nama} ${is_published ? "ditambahkan ke katalog" : "disimpan sebagai draft"}`,
        );
      },
    }),
  );
  const update = useMutation(
    rpc.umkm.updateUmkm.mutationOptions({
      onSuccess: (_, { values }) => confirmSaved(`${values.nama} diperbarui`),
    }),
  );

  /** Returns to the dashboard afterwards, unless `onSaved` does something else. */
  function save(
    values: z.infer<typeof umkmInput>,
    onSaved = () => startLeaving(() => router.push("/admin")),
  ) {
    // Unlike the callbacks above, these only run while the form is open.
    if (id) update.mutate({ id, values }, { onSuccess: onSaved });
    else creation.mutate(values, { onSuccess: onSaved });
  }

  return {
    save,
    saving: creation.isPending || update.isPending || leaving,
    error:
      getErrorMessage(creation.error, {}) ??
      getErrorMessage(update.error, {
        NOT_FOUND: "UMKM ini sudah dihapus. Kembali ke daftar UMKM.",
      }),
  };
}
