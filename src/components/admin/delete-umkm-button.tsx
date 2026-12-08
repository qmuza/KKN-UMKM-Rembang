"use client";

import { deleteUmkmAction } from "@/app/admin/actions";

type DeleteUmkmButtonProps = {
  id: string;
  nama: string;
};

export function DeleteUmkmButton({ id, nama }: DeleteUmkmButtonProps) {
  return (
    <form
      action={deleteUmkmAction}
      onSubmit={(event) => {
        if (
          !window.confirm(
            `Hapus data UMKM "${nama}"? Tindakan ini tidak dapat dibatalkan.`,
          )
        ) {
          event.preventDefault();
        }
      }}
    >
      <input type="hidden" name="id" value={id} />
      <button
        type="submit"
        className="rounded-lg px-2.5 py-1.5 text-xs font-semibold text-rose-600 transition hover:bg-rose-50"
      >
        Hapus
      </button>
    </form>
  );
}
