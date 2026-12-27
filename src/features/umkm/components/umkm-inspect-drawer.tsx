"use client";

import {
  Cancel01Icon,
  CheckmarkCircle02Icon,
  Copy01Icon,
  Edit02Icon,
  LinkSquare02Icon,
  QrCodeIcon,
} from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { useMutation } from "@tanstack/react-query";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useTransition } from "react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Drawer, DrawerContent, DrawerTitle } from "@/components/ui/drawer";
import { toast } from "@/components/ui/toast";
import { Typography } from "@/components/ui/typography";
import { UmkmLinks } from "@/features/umkm/components/umkm-links";
import { UmkmPhoto } from "@/features/umkm/components/umkm-photo";
import { getMissingFields, type MissingField } from "@/features/umkm/lib/dashboard";
import type { Umkm } from "@/features/umkm/types";
import { rpc } from "@/rpc/client";
import { getErrorMessage } from "@/rpc/error-message";

const dateTimeFormatter = new Intl.DateTimeFormat("id-ID", {
  dateStyle: "medium",
  timeStyle: "short",
  timeZone: "Asia/Jakarta",
});

const checklistItems: { field: MissingField; label: string }[] = [
  { field: "foto", label: "Foto produk" },
  { field: "kontak", label: "Nomor WhatsApp" },
  { field: "koordinat", label: "Titik koordinat" },
];

type UmkmInspectDrawerProps = {
  umkm: Umkm | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onClosed: () => void;
};

async function copyPublicLink(slug: string) {
  try {
    const url = `${window.location.origin}/umkm/${slug}`;
    await navigator.clipboard.writeText(url);
    toast.success("Tautan disalin");
  } catch {
    toast.error("Gagal menyalin tautan");
  }
}

/** Right-side quick-inspect drawer for triaging a UMKM without losing table state. */
export function UmkmInspectDrawer({ umkm, open, onOpenChange, onClosed }: UmkmInspectDrawerProps) {
  const router = useRouter();
  const [refreshing, startRefresh] = useTransition();

  const togglePublish = useMutation(
    rpc.umkm.updateUmkmBatch.mutationOptions({
      onSuccess: (_, variables) => {
        const published = variables.action.type === "publish";
        toast.success(
          published
            ? `${umkm?.nama ?? "UMKM"} ditayangkan di katalog`
            : `${umkm?.nama ?? "UMKM"} diubah menjadi draft`,
        );
        startRefresh(() => router.refresh());
      },
      onError: (error) => {
        toast.error(getErrorMessage(error, {}) ?? "Gagal mengubah status");
      },
    }),
  );

  const missing = umkm ? new Set(getMissingFields(umkm)) : new Set<MissingField>();
  const toggling = togglePublish.isPending || refreshing;

  return (
    <Drawer
      open={open}
      onOpenChange={onOpenChange}
      onOpenChangeComplete={(isOpen) => {
        if (!isOpen) onClosed();
      }}
      swipeDirection="right"
    >
      <DrawerContent>
        <DrawerTitle className="sr-only">{umkm?.nama ?? "Pratinjau UMKM"}</DrawerTitle>
        {umkm && (
          <div className="flex h-full flex-col">
            <div className="flex items-center justify-between gap-3 border-b px-5 py-3.5">
              <div className="flex min-w-0 items-center gap-2">
                <Badge variant={umkm.is_published ? "success" : "secondary"}>
                  {umkm.is_published ? "Tayang" : "Draft"}
                </Badge>
                <span className="truncate text-xs text-muted-foreground tabular-nums">
                  Diperbarui {dateTimeFormatter.format(new Date(umkm.updated_at))} WIB
                </span>
              </div>
              <Button
                type="button"
                variant="ghost"
                size="icon-sm"
                aria-label="Tutup pratinjau"
                onClick={() => onOpenChange(false)}
              >
                <HugeiconsIcon icon={Cancel01Icon} aria-hidden="true" strokeWidth={2} />
              </Button>
            </div>

            <div className="flex-1 space-y-5 overflow-y-auto overscroll-contain p-5">
              <div className="relative aspect-3/2 w-full overflow-hidden rounded-lg border bg-elevated">
                <UmkmPhoto umkm={umkm} sizes="400px" />
              </div>

              <div className="space-y-1">
                <Typography variant="h2" className="break-words">
                  {umkm.nama}
                </Typography>
                <Typography variant="muted" className="break-words">
                  {[umkm.kategori, umkm.alamat].filter(Boolean).join(" · ")}
                </Typography>
              </div>

              {umkm.deskripsi && (
                <Typography className="break-words whitespace-pre-line">
                  {umkm.deskripsi}
                </Typography>
              )}

              <div className="flex flex-wrap gap-2">
                <Button
                  type="button"
                  size="sm"
                  variant={umkm.is_published ? "outline" : "default"}
                  loading={toggling}
                  icon={
                    <HugeiconsIcon
                      icon={CheckmarkCircle02Icon}
                      aria-hidden="true"
                      strokeWidth={1.75}
                    />
                  }
                  onClick={() =>
                    togglePublish.mutate({
                      ids: [umkm.id],
                      action: { type: umkm.is_published ? "unpublish" : "publish" },
                    })
                  }
                >
                  {umkm.is_published ? "Jadikan draft" : "Tayangkan"}
                </Button>

                {umkm.is_published && (
                  <>
                    <Button
                      type="button"
                      size="sm"
                      variant="outline"
                      icon={
                        <HugeiconsIcon icon={Copy01Icon} aria-hidden="true" strokeWidth={1.75} />
                      }
                      onClick={() => void copyPublicLink(umkm.slug)}
                    >
                      Salin tautan
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      icon={
                        <HugeiconsIcon icon={QrCodeIcon} aria-hidden="true" strokeWidth={1.75} />
                      }
                      render={
                        <a href={`/umkm/${umkm.slug}/poster`} target="_blank" rel="noopener" />
                      }
                    >
                      Poster QR
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      icon={
                        <HugeiconsIcon
                          icon={LinkSquare02Icon}
                          aria-hidden="true"
                          strokeWidth={1.75}
                        />
                      }
                      render={<a href={`/umkm/${umkm.slug}`} target="_blank" rel="noopener" />}
                    >
                      Lihat halaman
                    </Button>
                  </>
                )}
              </div>

              <div className="space-y-2 rounded-lg border bg-elevated p-3.5">
                <span className="text-xs font-semibold text-foreground">Kelengkapan data</span>
                <ul className="space-y-1.5 text-sm">
                  {checklistItems.map(({ field, label }) => {
                    const complete = !missing.has(field);
                    return (
                      <li key={field} className="flex items-center justify-between gap-2">
                        <span className="text-muted-foreground">{label}</span>
                        <Badge variant={complete ? "success" : "warning"}>
                          {complete ? "Lengkap" : "Belum diisi"}
                        </Badge>
                      </li>
                    );
                  })}
                </ul>
              </div>

              <div className="flex flex-wrap gap-2">
                <UmkmLinks umkm={umkm} />
              </div>
            </div>

            <div className="flex items-center gap-2 border-t bg-background p-4 safe-bottom">
              <Button
                className="flex-1"
                icon={<HugeiconsIcon icon={Edit02Icon} aria-hidden="true" strokeWidth={1.75} />}
                render={<Link href={`/admin/umkm/${umkm.id}/edit`} />}
              >
                Buka editor lengkap
              </Button>
            </div>
          </div>
        )}
      </DrawerContent>
    </Drawer>
  );
}
