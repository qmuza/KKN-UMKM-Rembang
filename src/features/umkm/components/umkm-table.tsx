"use client";

import { Search01Icon, Store01Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import Link from "next/link";
import { createContext, useContext, useMemo } from "react";

import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import {
  createDataTableColumnHelper,
  DataTable,
  DataTableColumnHeader,
  type DataTableState,
} from "@/components/ui/data-table";
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty";
import { Skeleton } from "@/components/ui/skeleton";
import { Typography } from "@/components/ui/typography";
import { UmkmRowActions } from "@/features/umkm/components/umkm-row-actions";
import { getMissingFields, type MissingField } from "@/features/umkm/lib/dashboard";
import type { Umkm } from "@/features/umkm/types";

type SelectionContextValue = {
  selectedIds: Set<string>;
  onToggleRow: (id: string, checked: boolean) => void;
  onToggleAll: (ids: string[], checked: boolean) => void;
};

const SelectionContext = createContext<SelectionContextValue>({
  selectedIds: new Set(),
  onToggleRow: () => {},
  onToggleAll: () => {},
});

function SelectAllCell({ visibleIds }: { visibleIds: string[] }) {
  const { selectedIds, onToggleAll } = useContext(SelectionContext);
  const selectedVisible = visibleIds.filter((id) => selectedIds.has(id)).length;
  const allChecked = visibleIds.length > 0 && selectedVisible === visibleIds.length;

  return (
    <div className="flex w-6 items-center justify-center">
      <Checkbox
        aria-label="Pilih semua baris di halaman ini"
        disabled={visibleIds.length === 0}
        checked={allChecked}
        onCheckedChange={(checked) => onToggleAll(visibleIds, Boolean(checked))}
      />
    </div>
  );
}

function SelectRowCell({ id, nama }: { id: string; nama: string }) {
  const { selectedIds, onToggleRow } = useContext(SelectionContext);
  return (
    <div className="flex w-6 items-center justify-center">
      <Checkbox
        aria-label={`Pilih ${nama}`}
        checked={selectedIds.has(id)}
        onCheckedChange={(checked) => onToggleRow(id, Boolean(checked))}
      />
    </div>
  );
}

const dateFormatter = new Intl.DateTimeFormat("id-ID", {
  dateStyle: "medium",
  timeZone: "Asia/Jakarta",
});

const missingLabels: Record<MissingField, string> = {
  foto: "foto",
  kontak: "kontak",
  koordinat: "koordinat",
};

const columnHelper = createDataTableColumnHelper<Umkm>();

const columns = columnHelper.columns([
  columnHelper.display({
    id: "select",
    meta: {
      skeleton: (
        <div className="flex w-6 items-center justify-center">
          <Skeleton className="size-4" />
        </div>
      ),
    },
    header: ({ table }) => (
      <SelectAllCell visibleIds={table.getRowModel().rows.map((row) => row.original.id)} />
    ),
    cell: ({ row }) => <SelectRowCell id={row.original.id} nama={row.original.nama} />,
  }),
  columnHelper.accessor("nama", {
    meta: {
      skeleton: (
        <div className="flex h-10 w-40 flex-col justify-center gap-2 sm:w-60 xl:w-64 2xl:w-xs">
          <Skeleton className="h-3.5 w-3/5" />
          <Skeleton className="h-3 w-4/5" />
        </div>
      ),
    },
    header: ({ column }) => <DataTableColumnHeader column={column} title="Usaha" />,
    cell: ({ row }) => {
      const umkm = row.original;
      return (
        <div className="flex min-h-10 w-40 flex-col justify-center sm:w-60 xl:w-64 2xl:w-xs">
          <Link
            href={`/admin/umkm/${umkm.id}/edit`}
            className="block truncate font-medium underline-offset-4 hover:underline"
          >
            {umkm.nama}
          </Link>
          {umkm.alamat && (
            <Typography variant="caption" clamp="truncate" className="mt-0.5">
              {umkm.alamat}
            </Typography>
          )}
        </div>
      );
    },
  }),
  columnHelper.accessor("kategori", {
    meta: { hideBelow: "md", skeleton: <Skeleton className="h-3.5 w-20" /> },
    header: ({ column }) => <DataTableColumnHeader column={column} title="Kategori" />,
    cell: ({ getValue }) => <span className="block max-w-40 truncate">{getValue()}</span>,
  }),
  columnHelper.accessor("is_published", {
    meta: { skeleton: <Skeleton className="h-5 w-14" /> },
    header: ({ column }) => <DataTableColumnHeader column={column} title="Status" />,
    cell: ({ getValue }) => {
      const published = getValue();
      return (
        <Badge variant={published ? "success" : "secondary"}>
          {published ? "Tayang" : "Draft"}
        </Badge>
      );
    },
  }),
  columnHelper.accessor((row) => getMissingFields(row).length, {
    id: "kelengkapan",
    meta: { hideBelow: "xl", skeleton: <Skeleton className="h-3.5 w-32" /> },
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
    meta: { hideBelow: "md", skeleton: <Skeleton className="h-3.5 w-24" /> },
    header: ({ column }) => <DataTableColumnHeader column={column} title="Diperbarui" />,
    cell: ({ getValue }) => (
      <span className="text-muted-foreground tabular-nums">
        {dateFormatter.format(new Date(getValue()))}
      </span>
    ),
  }),
  columnHelper.display({
    id: "actions",
    meta: { skeleton: <Skeleton className="ml-auto size-7.5" /> },
    header: () => <span className="sr-only">Aksi</span>,
    cell: ({ row }) => (
      <div className="flex justify-end">
        <UmkmRowActions umkm={row.original} />
      </div>
    ),
  }),
]);

type UmkmTableProps = {
  /** Omit while loading. */
  data?: Umkm[];
  /** Whether there are records that the search or filter hides. */
  hasAnyData: boolean;
  state: DataTableState;
  onStateChange: (state: DataTableState) => void;
  selectedIds: Set<string>;
  onToggleRow: (id: string, checked: boolean) => void;
  onToggleAll: (ids: string[], checked: boolean) => void;
};

export function UmkmTable({
  data,
  hasAnyData,
  state,
  onStateChange,
  selectedIds,
  onToggleRow,
  onToggleAll,
}: UmkmTableProps) {
  const selection = useMemo(
    () => ({ selectedIds, onToggleRow, onToggleAll }),
    [selectedIds, onToggleRow, onToggleAll],
  );

  return (
    <SelectionContext value={selection}>
      <DataTable
        columns={columns}
        data={data}
        state={state}
        onStateChange={onStateChange}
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
    </SelectionContext>
  );
}
