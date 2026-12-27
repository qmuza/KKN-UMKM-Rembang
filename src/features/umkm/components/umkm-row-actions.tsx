"use client";

import {
  Delete02Icon,
  Edit02Icon,
  EyeIcon,
  LinkSquare02Icon,
  MoreHorizontalIcon,
  QrCodeIcon,
} from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { useMutation } from "@tanstack/react-query";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";

import { FormError } from "@/components/form-error";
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
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { toast } from "@/components/ui/toast";
import type { Umkm } from "@/features/umkm/types";
import { rpc } from "@/rpc/client";
import { getErrorMessage } from "@/rpc/error-message";

type UmkmRowActionsProps = {
  umkm: Umkm;
  onInspect: (umkm: Umkm) => void;
};

export function UmkmRowActions({ umkm, onInspect }: UmkmRowActionsProps) {
  const { id, nama } = umkm;
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [refreshing, startRefresh] = useTransition();
  const router = useRouter();

  const deletion = useMutation(
    rpc.umkm.deleteUmkm.mutationOptions({
      onSuccess: () => {
        toast.success(`${nama} dihapus`);
        startRefresh(() => {
          router.refresh();
          setConfirmOpen(false);
        });
      },
    }),
  );

  function openConfirm() {
    deletion.reset();
    setConfirmOpen(true);
  }

  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger
          render={<Button size="icon-sm" variant="ghost" aria-label={`Aksi untuk ${nama}`} />}
        >
          <HugeiconsIcon icon={MoreHorizontalIcon} aria-hidden="true" strokeWidth={1.75} />
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          <DropdownMenuItem onClick={() => onInspect(umkm)}>
            <HugeiconsIcon icon={EyeIcon} aria-hidden="true" strokeWidth={1.75} />
            <span>Pratinjau</span>
          </DropdownMenuItem>
          <DropdownMenuItem render={<Link href={`/admin/umkm/${id}/edit`} />}>
            <HugeiconsIcon icon={Edit02Icon} aria-hidden="true" strokeWidth={1.75} />
            <span>Edit</span>
          </DropdownMenuItem>
          {umkm.is_published && (
            <>
              <DropdownMenuItem
                render={<a href={`/umkm/${umkm.slug}`} target="_blank" rel="noopener" />}
              >
                <HugeiconsIcon icon={LinkSquare02Icon} aria-hidden="true" strokeWidth={1.75} />
                <span>Lihat halaman</span>
              </DropdownMenuItem>
              <DropdownMenuItem
                render={<a href={`/umkm/${umkm.slug}/poster`} target="_blank" rel="noopener" />}
              >
                <HugeiconsIcon icon={QrCodeIcon} aria-hidden="true" strokeWidth={1.75} />
                <span>Poster QR</span>
              </DropdownMenuItem>
            </>
          )}
          <DropdownMenuSeparator />
          <DropdownMenuItem variant="destructive" onClick={openConfirm}>
            <HugeiconsIcon icon={Delete02Icon} aria-hidden="true" strokeWidth={1.75} />
            <span>Hapus</span>
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      <AlertDialog open={confirmOpen} onOpenChange={setConfirmOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Hapus {nama}?</AlertDialogTitle>
            <AlertDialogDescription>
              Data usaha ini dihapus permanen dan tidak dapat dikembalikan.
              {umkm.is_published && " Jika hanya tutup sementara, ubah menjadi draft."}
            </AlertDialogDescription>
          </AlertDialogHeader>
          {deletion.error && (
            <div className="px-5 pb-5">
              <FormError
                message={getErrorMessage(deletion.error, {
                  NOT_FOUND: "UMKM ini sudah tidak ada. Muat ulang halaman.",
                })}
              />
            </div>
          )}
          <AlertDialogFooter>
            <AlertDialogCancel>Batal</AlertDialogCancel>
            <AlertDialogAction
              variant="destructive"
              loading={deletion.isPending || refreshing}
              onClick={() => deletion.mutate({ id })}
            >
              Hapus UMKM
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
