"use client";

import { Search01Icon, Store01Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";

import { Badge } from "@/components/ui/badge";
import {
  createDataTableColumnHelper,
  DataTable,
  DataTableColumnHeader,
} from "@/components/ui/data-table";
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty";
import { Typography } from "@/components/ui/typography";
import { UmkmRowActions } from "@/features/umkm/components/umkm-row-actions";
import { getMissingFields, type MissingField } from "@/features/umkm/lib/dashboard";
import type { Umkm } from "@/features/umkm/types";

const dateFormatter = new Intl.DateTimeFormat("id-ID", { dateStyle: "medium" });

const missingLabels: Record<MissingField, string> = {
  foto: "foto",
  kontak: "kontak",
  koordinat: "koordinat",
};

const columnHelper = createDataTableColumnHelper<Umkm>();

const columns = columnHelper.columns([
  columnHelper.accessor("nama", {
    header: ({ column }) => <DataTableColumnHeader column={column} title="Usaha" />,
    cell: ({ row }) => {
      const umkm = row.original;
      return (
        <div>
          <Typography variant="label" clamp="truncate" className="max-w-xs">
            {umkm.nama}
          </Typography>
          <Typography variant="muted" clamp="truncate" className="mt-0.5 max-w-xs">
            {umkm.alamat || "Alamat belum diisi"}
          </Typography>
        </div>
      );
    },
  }),
  columnHelper.accessor("kategori", {
    header: ({ column }) => <DataTableColumnHeader column={column} title="Kategori" />,
    cell: ({ getValue }) => <span className="block max-w-40 truncate">{getValue()}</span>,
  }),
  columnHelper.accessor("is_published", {
    header: ({ column }) => <DataTableColumnHeader column={column} title="Status" />,
    cell: ({ getValue }) => {
      const published = getValue();
      return (
        <Badge variant={published ? "success" : "warning"}>{published ? "Tayang" : "Draft"}</Badge>
      );
    },
  }),
  columnHelper.accessor((row) => getMissingFields(row).length, {
    id: "kelengkapan",
    header: ({ column }) => <DataTableColumnHeader column={column} title="Kelengkapan" />,
    cell: ({ row }) => {
      const missing = getMissingFields(row.original);
      return missing.length === 0 ? (
        <Typography variant="muted">Lengkap</Typography>
      ) : (
        <Typography variant="muted">
          Kurang {missing.map((field) => missingLabels[field]).join(", ")}
        </Typography>
      );
    },
  }),
  columnHelper.accessor("updated_at", {
    header: ({ column }) => <DataTableColumnHeader column={column} title="Diperbarui" />,
    cell: ({ getValue }) => (
      <span className="text-muted-foreground tabular-nums">
        {dateFormatter.format(new Date(getValue()))}
      </span>
    ),
  }),
  columnHelper.display({
    id: "actions",
    header: () => <span className="sr-only">Aksi</span>,
    cell: ({ row }) => (
      <div className="flex justify-end">
        <UmkmRowActions id={row.original.id} nama={row.original.nama} />
      </div>
    ),
  }),
]);

const defaultSorting = [{ id: "updated_at", desc: true }];

export function UmkmTable({ data, hasAnyData = false }: { data: Umkm[]; hasAnyData?: boolean }) {
  return (
    <DataTable
      columns={columns}
      data={data}
      initialSorting={defaultSorting}
      empty={
        <Empty>
          <EmptyHeader>
            <EmptyMedia variant="icon">
              <HugeiconsIcon
                icon={hasAnyData ? Search01Icon : Store01Icon}
                aria-hidden="true"
                strokeWidth={1.75}
              />
            </EmptyMedia>
            <EmptyTitle>{hasAnyData ? "Tidak ada UMKM yang cocok" : "Belum ada data"}</EmptyTitle>
            <EmptyDescription>
              {hasAnyData
                ? "Coba kata kunci lain atau pilih filter Semua."
                : "Tambahkan UMKM pertama untuk mulai mengisi katalog desa."}
            </EmptyDescription>
          </EmptyHeader>
        </Empty>
      }
    />
  );
}
