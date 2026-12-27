"use client";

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
import { Input } from "@/components/ui/input";

type UmkmBulkDialogsProps = {
  count: number;
  busy: boolean;
  activeAction: string | null;
  categoryDialogOpen: boolean;
  onCategoryDialogChange: (open: boolean) => void;
  newCategory: string;
  onNewCategoryChange: (value: string) => void;
  onApplyCategory: () => void;
  confirmDelete: boolean;
  onConfirmDeleteChange: (open: boolean) => void;
  onConfirmDelete: () => void;
};

export function UmkmBulkDialogs({
  count,
  busy,
  activeAction,
  categoryDialogOpen,
  onCategoryDialogChange,
  newCategory,
  onNewCategoryChange,
  onApplyCategory,
  confirmDelete,
  onConfirmDeleteChange,
  onConfirmDelete,
}: UmkmBulkDialogsProps) {
  return (
    <>
      <AlertDialog open={categoryDialogOpen} onOpenChange={onCategoryDialogChange}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Ubah kategori {count} usaha</AlertDialogTitle>
            <AlertDialogDescription>
              Masukkan nama kategori baru untuk semua usaha yang dipilih.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <div className="px-5 pb-5">
            <Input
              aria-label="Kategori baru"
              maxLength={80}
              value={newCategory}
              onChange={(event) => onNewCategoryChange(event.target.value)}
              placeholder="Contoh: Kuliner"
            />
          </div>
          <AlertDialogFooter>
            <AlertDialogCancel>Batal</AlertDialogCancel>
            <AlertDialogAction
              loading={busy && activeAction === "category"}
              disabled={!newCategory.trim()}
              onClick={onApplyCategory}
            >
              Terapkan kategori
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      <AlertDialog open={confirmDelete} onOpenChange={onConfirmDeleteChange}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Hapus {count} usaha?</AlertDialogTitle>
            <AlertDialogDescription>
              Semua usaha yang dipilih akan dihapus permanen beserta fotonya dan tidak dapat
              dikembalikan.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Batal</AlertDialogCancel>
            <AlertDialogAction
              variant="destructive"
              loading={busy && activeAction === "delete"}
              onClick={onConfirmDelete}
            >
              Hapus {count} usaha
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
