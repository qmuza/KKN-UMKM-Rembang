"use client";

import {
  ArrowDown01Icon,
  ArrowLeft01Icon,
  ArrowRight01Icon,
  ArrowUp01Icon,
  ArrowUpDownIcon,
} from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  type Column,
  type ColumnDef,
  createColumnHelper,
  createPaginatedRowModel,
  createSortedRowModel,
  type RowData,
  rowPaginationFeature,
  rowSortingFeature,
  sortFn_alphanumeric,
  sortFn_basic,
  sortFn_datetime,
  sortFn_text,
  type SortingState,
  tableFeatures,
  useTable,
} from "@tanstack/react-table";
import { Button as ButtonPrimitive } from "@ui-sdk/react/button";
import { cn } from "cn";
import * as React from "react";

import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

const dataTableFeatures = tableFeatures({
  rowSortingFeature,
  rowPaginationFeature,
  sortedRowModel: createSortedRowModel(),
  paginatedRowModel: createPaginatedRowModel(),
  sortFns: {
    alphanumeric: sortFn_alphanumeric,
    basic: sortFn_basic,
    datetime: sortFn_datetime,
    text: sortFn_text,
  },
});

const emptySorting: SortingState = [];

type DataTableFeatures = typeof dataTableFeatures;

function getSortIcon(sorted: false | "asc" | "desc") {
  if (sorted === "asc") return ArrowUp01Icon;
  if (sorted === "desc") return ArrowDown01Icon;
  return ArrowUpDownIcon;
}

function createDataTableColumnHelper<TData extends RowData>() {
  return createColumnHelper<DataTableFeatures, TData>();
}

type DataTableColumnHeaderProps<TData extends RowData, TValue> = {
  column: Column<DataTableFeatures, TData, TValue>;
  title: string;
  className?: string;
};

function DataTableColumnHeader<TData extends RowData, TValue>({
  column,
  title,
  className,
}: DataTableColumnHeaderProps<TData, TValue>) {
  if (!column.getCanSort()) {
    return <span className={className}>{title}</span>;
  }

  const sorted = column.getIsSorted();
  const icon = getSortIcon(sorted);

  return (
    <ButtonPrimitive
      type="button"
      onClick={column.getToggleSortingHandler()}
      className={cn(
        "-ml-2 inline-flex h-7 items-center gap-1 rounded-md px-2 text-xs font-medium text-muted-foreground transition-colors duration-150 outline-none select-none hover:bg-secondary hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50",
        sorted && "text-foreground",
        className,
      )}
    >
      <span>{title}</span>
      <HugeiconsIcon
        icon={icon}
        aria-hidden="true"
        className={cn("size-3.5 shrink-0", sorted ? "text-foreground" : "opacity-50")}
        strokeWidth={2}
      />
    </ButtonPrimitive>
  );
}

type DataTableProps<TData extends RowData> = {
  columns: readonly ColumnDef<DataTableFeatures, TData>[];
  data: TData[];
  initialSorting?: SortingState;
  pageSize?: number;
  empty?: React.ReactNode;
};

function DataTable<TData extends RowData>({
  columns,
  data,
  initialSorting = emptySorting,
  pageSize = 15,
  empty,
}: DataTableProps<TData>) {
  const table = useTable(
    {
      features: dataTableFeatures,
      columns: [...columns],
      data,
      initialState: {
        sorting: initialSorting,
        pagination: { pageIndex: 0, pageSize },
      },
    },
    (state) => ({ pagination: state.pagination, sorting: state.sorting }),
  );

  const rows = table.getRowModel().rows;
  const pageCount = table.getPageCount();
  const { pageIndex } = table.state.pagination;

  if (rows.length === 0 && empty) {
    return <>{empty}</>;
  }

  return (
    <div>
      <Table>
        <TableHeader>
          {table.getHeaderGroups().map((headerGroup) => (
            <TableRow key={headerGroup.id}>
              {headerGroup.headers.map((header) => (
                <TableHead key={header.id}>
                  {header.isPlaceholder ? null : <table.FlexRender header={header} />}
                </TableHead>
              ))}
            </TableRow>
          ))}
        </TableHeader>
        <TableBody>
          {rows.map((row) => (
            <TableRow key={row.id}>
              {row.getAllCells().map((cell) => (
                <TableCell key={cell.id}>
                  <table.FlexRender cell={cell} />
                </TableCell>
              ))}
            </TableRow>
          ))}
        </TableBody>
      </Table>

      {pageCount > 1 && (
        <div className="flex items-center justify-between border-t px-4 py-3 text-xs text-muted-foreground">
          <span className="tabular-nums">
            Halaman {pageIndex + 1} dari {pageCount}
          </span>
          <div className="flex items-center gap-1.5">
            <Button
              type="button"
              size="xs"
              variant="outline"
              disabled={!table.getCanPreviousPage()}
              icon={<HugeiconsIcon icon={ArrowLeft01Icon} aria-hidden="true" strokeWidth={2} />}
              onClick={() => table.previousPage()}
            >
              Sebelumnya
            </Button>
            <Button
              type="button"
              size="xs"
              variant="outline"
              disabled={!table.getCanNextPage()}
              icon={<HugeiconsIcon icon={ArrowRight01Icon} aria-hidden="true" strokeWidth={2} />}
              iconPosition="end"
              onClick={() => table.nextPage()}
            >
              Berikutnya
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}

export { createDataTableColumnHelper, DataTable, DataTableColumnHeader, dataTableFeatures };
