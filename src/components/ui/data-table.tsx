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
  functionalUpdate,
  metaHelper,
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

/**
 * `hideBelow` drops a less important column on screens narrower than the breakpoint.
 * `skeleton` stands in for the cell while the table loads.
 */
type DataTableColumnMeta = { hideBelow?: "md" | "lg" | "xl"; skeleton?: React.ReactNode };

const dataTableFeatures = tableFeatures({
  columnMeta: metaHelper<DataTableColumnMeta>(),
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

const skeletonRowCount = 8;

type DataTableFeatures = typeof dataTableFeatures;

function getSortIcon(sorted: false | "asc" | "desc") {
  if (sorted === "asc") return ArrowUp01Icon;
  if (sorted === "desc") return ArrowDown01Icon;
  return ArrowUpDownIcon;
}

function getAriaSort(sorted: false | "asc" | "desc") {
  if (!sorted) return undefined;
  return sorted === "asc" ? "ascending" : "descending";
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
        "group/sort -ml-2 inline-flex h-7 items-center gap-1 rounded-md px-2 font-semibold transition-[scale,background-color] duration-150 ease-out outline-none select-none hover:bg-muted focus-visible:outline-2 focus-visible:outline-ring active:scale-[0.97]",
        className,
      )}
    >
      <span>{title}</span>
      <HugeiconsIcon
        icon={icon}
        aria-hidden="true"
        className={cn(
          "size-3.5 shrink-0 text-muted-foreground transition-opacity duration-150",
          !sorted && "opacity-0 group-hover/sort:opacity-100 group-focus-visible/sort:opacity-100",
        )}
        strokeWidth={2}
      />
    </ButtonPrimitive>
  );
}

/** Held by the page, so it can restore the state when someone comes back to the table. */
type DataTableState = { sorting: SortingState; pageIndex: number };

type DataTableProps<TData extends { id: string }> = {
  columns: readonly ColumnDef<DataTableFeatures, TData>[];
  /** Omit while loading. */
  data?: TData[];
  state: DataTableState;
  onStateChange: (state: DataTableState) => void;
  pageSize?: number;
  empty?: React.ReactNode;
};

function DataTable<TData extends { id: string }>({
  columns,
  data: loadedData,
  state: { sorting, pageIndex: requestedPage },
  onStateChange,
  pageSize = 15,
  empty,
}: DataTableProps<TData>) {
  const loading = loadedData === undefined;
  const data = React.useMemo(() => loadedData ?? [], [loadedData]);
  // The last row of the last page may have been deleted.
  const pageCount = Math.ceil(data.length / pageSize);
  const pageIndex = Math.max(0, Math.min(requestedPage, pageCount - 1));
  const pagination = { pageIndex, pageSize };
  const table = useTable(
    {
      features: dataTableFeatures,
      columns: [...columns],
      data,
      // Keyed by position, a row would hand its open menu or dialog to the row that replaces it.
      getRowId: (row) => row.id,
      state: { sorting, pagination },
      // The page resets it on a new search. Refreshed data keeps it.
      autoResetPageIndex: false,
      onSortingChange: (updater) =>
        onStateChange({ sorting: functionalUpdate(updater, sorting), pageIndex: 0 }),
      onPaginationChange: (updater) =>
        onStateChange({ sorting, pageIndex: functionalUpdate(updater, pagination).pageIndex }),
    },
    (state) => ({ pagination: state.pagination, sorting: state.sorting }),
  );

  const rows = table.getRowModel().rows;

  if (!loading && rows.length === 0 && empty) {
    return <>{empty}</>;
  }

  return (
    <div aria-busy={loading || undefined}>
      <Table inert={loading}>
        <TableHeader>
          {table.getHeaderGroups().map((headerGroup) => (
            <TableRow key={headerGroup.id}>
              {headerGroup.headers.map((header) => (
                <TableHead
                  key={header.id}
                  aria-sort={getAriaSort(header.column.getIsSorted())}
                  data-hide-below={header.column.columnDef.meta?.hideBelow}
                >
                  {header.isPlaceholder ? null : <table.FlexRender header={header} />}
                </TableHead>
              ))}
            </TableRow>
          ))}
        </TableHeader>
        <TableBody>
          {loading &&
            Array.from({ length: skeletonRowCount }, (_, index) => (
              <TableRow key={index}>
                {table.getAllLeafColumns().map(({ id, columnDef }) => (
                  <TableCell key={id} data-hide-below={columnDef.meta?.hideBelow}>
                    {columnDef.meta?.skeleton}
                  </TableCell>
                ))}
              </TableRow>
            ))}
          {rows.map((row) => (
            <TableRow key={row.id}>
              {row.getAllCells().map((cell) => (
                <TableCell key={cell.id} data-hide-below={cell.column.columnDef.meta?.hideBelow}>
                  <table.FlexRender cell={cell} />
                </TableCell>
              ))}
            </TableRow>
          ))}
        </TableBody>
      </Table>

      {pageCount > 1 && (
        <div className="flex flex-wrap items-center justify-between gap-2 border-t px-3 py-3 text-sm text-muted-foreground">
          <span className="tabular-nums">
            {pageIndex * pageSize + 1}-{pageIndex * pageSize + rows.length} dari {data.length}
          </span>
          <div className="flex flex-wrap items-center gap-1.5">
            <Button
              type="button"
              size="sm"
              variant="outline"
              disabled={!table.getCanPreviousPage()}
              icon={<HugeiconsIcon icon={ArrowLeft01Icon} aria-hidden="true" strokeWidth={2} />}
              onClick={() => table.previousPage()}
            >
              Sebelumnya
            </Button>
            <Button
              type="button"
              size="sm"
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

export {
  createDataTableColumnHelper,
  DataTable,
  DataTableColumnHeader,
  dataTableFeatures,
  type DataTableState,
};
