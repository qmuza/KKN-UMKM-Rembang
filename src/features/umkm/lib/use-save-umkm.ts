import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { useTransition } from "react";
import type { z } from "zod";

import type { umkmInput } from "@/features/umkm/schema";
import { rpc } from "@/rpc/client";
import { getErrorMessage } from "@/rpc/error-message";

/** Creates a UMKM, or updates the one with this ID, then returns to the dashboard. */
export function useSaveUmkm(id: string | undefined) {
  const router = useRouter();
  const [leaving, startLeaving] = useTransition();

  function onSuccess() {
    startLeaving(() => {
      router.push("/admin");
      router.refresh();
    });
  }

  const creation = useMutation(rpc.umkm.createUmkm.mutationOptions({ onSuccess }));
  const update = useMutation(rpc.umkm.updateUmkm.mutationOptions({ onSuccess }));

  function save(values: z.infer<typeof umkmInput>) {
    if (id) update.mutate({ id, values });
    else creation.mutate(values);
  }

  return {
    save,
    saving: creation.isPending || update.isPending || leaving,
    error:
      getErrorMessage(creation.error, {}) ??
      getErrorMessage(update.error, { NOT_FOUND: "UMKM ini sudah tidak ada." }),
  };
}
