"use client";

import {
  Cancel01Icon,
  CheckmarkCircle02Icon,
  Delete02Icon,
  FolderEditIcon,
  QrCodeIcon,
} from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { useMutation } from "@tanstack/react-query";
import { cn } from "cn";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";

import { Button } from "@/components/ui/button";
import { toast } from "@/components/ui/toast";
import { UmkmBulkDialogs } from "@/features/umkm/components/umkm-bulk-dialogs";
import { rpc } from "@/rpc/client";
import { getErrorMessage } from "@/rpc/error-message";

const maxPosterIds = 40;

type UmkmBulkBarProps = {
  selectedIds: string[];
  onClear: () => void;
};

/**
 * Floating bottom bulk-action bar. Fixed positioning guarantees 0px layout shift on the table
 * when rows are checked or unchecked.
 */
export function UmkmBulkBar({ selectedIds, onClear }: UmkmBulkBarProps) {
  const router = useRouter();
  const [refreshing, startRefresh] = useTransition();
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [categoryDialogOpen, setCategoryDialogOpen] = useState(false);
  const [newCategory, setNewCategory] = useState("");
  const [activeAction, setActiveAction] = useState<string | null>(null);

  const count = selectedIds.length;
  const visible = count > 0;
  const [displayedCount, setDisplayedCount] = useState(0);
  if (count > 0 && count !== displayedCount) setDisplayedCount(count);

  const batchUpdate = useMutation(
    rpc.umkm.updateUmkmBatch.mutationOptions({
      onSuccess: ({ count: affected }) => {
        toast.success(`${affected} usaha diperbarui`);
        setCategoryDialogOpen(false);
        setNewCategory("");
        onClear();
        startRefresh(() => router.refresh());
      },
      onError: (error) => {
        toast.error(getErrorMessage(error, {}) ?? "Gagal memperbarui data");
      },
      onSettled: () => setActiveAction(null),
    }),
  );

  const batchDelete = useMutation(
    rpc.umkm.deleteUmkmBatch.mutationOptions({
      onSuccess: ({ count: deleted }) => {
        toast.success(`${deleted} usaha dihapus`);
        setConfirmDelete(false);
        onClear();
        startRefresh(() => router.refresh());
      },
      onError: (error) => {
        toast.error(getErrorMessage(error, {}) ?? "Gagal menghapus data");
      },
      onSettled: () => setActiveAction(null),
    }),
  );

  const busy = batchUpdate.isPending || batchDelete.isPending || refreshing;

  function runUpdate(
    actionKey: string,
    action: { type: "publish" } | { type: "unpublish" } | { type: "category"; kategori: string },
  ) {
    setActiveAction(actionKey);
    batchUpdate.mutate({ ids: selectedIds, action });
  }

  return (
    <>
      <div
        aria-hidden={!visible}
        inert={!visible}
        className={cn(
          "fixed inset-x-4 floating-bar-bottom z-40 mx-auto flex max-w-fit flex-wrap items-center justify-center gap-2 rounded-xl bg-popover px-3 py-2 shadow-lg ring-1 ring-line transition-panel print:hidden",
          visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-2 opacity-0",
        )}
      >
        <span className="px-2 text-sm font-medium tabular-nums">{displayedCount} dipilih</span>

        <Button
          type="button"
          size="sm"
          variant="outline"
          loading={busy && activeAction === "publish"}
          disabled={busy && activeAction !== "publish"}
          icon={
            <HugeiconsIcon icon={CheckmarkCircle02Icon} aria-hidden="true" strokeWidth={1.75} />
          }
          onClick={() => runUpdate("publish", { type: "publish" })}
        >
          Tayangkan
        </Button>

        <Button
          type="button"
          size="sm"
          variant="outline"
          loading={busy && activeAction === "unpublish"}
          disabled={busy && activeAction !== "unpublish"}
          onClick={() => runUpdate("unpublish", { type: "unpublish" })}
        >
          Jadikan draft
        </Button>

        <Button
          type="button"
          size="sm"
          variant="outline"
          disabled={busy}
          icon={<HugeiconsIcon icon={FolderEditIcon} aria-hidden="true" strokeWidth={1.75} />}
          onClick={() => setCategoryDialogOpen(true)}
        >
          Ubah kategori
        </Button>

        <Button
          size="sm"
          variant="outline"
          disabled={busy || count > maxPosterIds}
          title={count > maxPosterIds ? `Maksimal ${maxPosterIds} usaha per cetak` : undefined}
          icon={<HugeiconsIcon icon={QrCodeIcon} aria-hidden="true" strokeWidth={1.75} />}
          render={
            <Link
              href={`/admin/umkm/posters?ids=${selectedIds.slice(0, maxPosterIds).join(",")}`}
            />
          }
        >
          Cetak QR
        </Button>

        <Button
          type="button"
          size="sm"
          variant="destructive"
          disabled={busy}
          icon={<HugeiconsIcon icon={Delete02Icon} aria-hidden="true" strokeWidth={1.75} />}
          onClick={() => setConfirmDelete(true)}
        >
          Hapus
        </Button>

        <Button
          type="button"
          size="icon-sm"
          variant="ghost"
          aria-label="Batalkan pilihan"
          disabled={busy}
          onClick={onClear}
        >
          <HugeiconsIcon icon={Cancel01Icon} aria-hidden="true" strokeWidth={2} />
        </Button>
      </div>

      <UmkmBulkDialogs
        count={count}
        busy={busy}
        activeAction={activeAction}
        categoryDialogOpen={categoryDialogOpen}
        onCategoryDialogChange={setCategoryDialogOpen}
        newCategory={newCategory}
        onNewCategoryChange={setNewCategory}
        onApplyCategory={() =>
          runUpdate("category", { type: "category", kategori: newCategory.trim() })
        }
        confirmDelete={confirmDelete}
        onConfirmDeleteChange={setConfirmDelete}
        onConfirmDelete={() => {
          setActiveAction("delete");
          batchDelete.mutate({ ids: selectedIds });
        }}
      />
    </>
  );
}
