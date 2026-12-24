"use client";

import { Download01Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { useMutation } from "@tanstack/react-query";

import { Button } from "@/components/ui/button";
import { toast } from "@/components/ui/toast";
import { downloadUmkm } from "@/features/umkm/lib/export";
import type { Umkm } from "@/features/umkm/types";

/** Exports every record, whatever the list is filtered to, so the file also works as a backup. */
export function ExportButton({ data }: { data: Umkm[] }) {
  const download = useMutation({
    mutationFn: () => downloadUmkm(data),
    onError: () => toast.error("File Excel gagal dibuat. Coba lagi."),
  });

  return (
    <Button
      variant="outline"
      disabled={data.length === 0}
      loading={download.isPending}
      icon={<HugeiconsIcon icon={Download01Icon} aria-hidden="true" strokeWidth={2} />}
      onClick={() => download.mutate()}
    >
      Unduh Excel
    </Button>
  );
}
