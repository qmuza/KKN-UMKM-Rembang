"use client";

import { Add01Icon, FileImportIcon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import Link from "next/link";
import { useCallback, useMemo, useState } from "react";

import { FilterMenu } from "@/components/filter-menu";
import { PageHeader } from "@/components/page-header";
import { Button } from "@/components/ui/button";
import { SearchInput } from "@/components/ui/search-input";
import { ExportButton } from "@/features/umkm/components/export-button";
import { UmkmBulkBar } from "@/features/umkm/components/umkm-bulk-bar";
import { UmkmTable } from "@/features/umkm/components/umkm-table";
import { type AdminView, filterAdminUmkm, summarizeDashboard } from "@/features/umkm/lib/dashboard";
import { useDashboardState } from "@/features/umkm/lib/dashboard-state";
import type { Umkm } from "@/features/umkm/types";

function isAdminView(value: string): value is AdminView {
  return value === "all" || value === "incomplete" || value === "draft";
}

const noUmkm: Umkm[] = [];

/** Omit `data` while it loads. */
export function AdminDashboard({ data }: { data?: Umkm[] }) {
  const [state, setState] = useDashboardState();
  const [selectedSet, setSelectedSet] = useState<Set<string>>(() => new Set());
  const { query, view, table } = state;
  const firstPage = { ...table, pageIndex: 0 };

  const summary = summarizeDashboard(data ?? noUmkm);
  const filtered = data && filterAdminUmkm(data, view, query);

  // Drop IDs that no longer exist after a refresh or deletion.
  const activeSelectedIds = useMemo(() => {
    if (!data || selectedSet.size === 0) return new Set<string>();
    const valid = new Set(data.map((item) => item.id));
    const pruned = new Set<string>();
    for (const id of selectedSet) {
      if (valid.has(id)) pruned.add(id);
    }
    return pruned;
  }, [data, selectedSet]);

  const handleToggleRow = useCallback((id: string, checked: boolean) => {
    setSelectedSet((prev) => {
      const next = new Set(prev);
      if (checked) next.add(id);
      else next.delete(id);
      return next;
    });
  }, []);

  const handleToggleAll = useCallback((ids: string[], checked: boolean) => {
    setSelectedSet((prev) => {
      const next = new Set(prev);
      for (const id of ids) {
        if (checked) next.add(id);
        else next.delete(id);
      }
      return next;
    });
  }, []);

  const clearSelection = useCallback(() => setSelectedSet(new Set()), []);

  const viewOptions = [
    { value: "all", label: "Semua", count: summary.total },
    { value: "incomplete", label: "Perlu dilengkapi", count: summary.incomplete },
    { value: "draft", label: "Draft", count: summary.draft },
  ];

  return (
    <div className="space-y-4">
      <PageHeader title="Daftar UMKM">
        <div className="flex flex-wrap gap-2">
          <ExportButton data={data ?? noUmkm} />
          <Button
            variant="outline"
            icon={<HugeiconsIcon icon={FileImportIcon} aria-hidden="true" strokeWidth={1.75} />}
            render={<Link href="/admin/umkm/import" />}
          >
            Impor
          </Button>
          <Button
            icon={<HugeiconsIcon icon={Add01Icon} aria-hidden="true" strokeWidth={2} />}
            render={<Link href="/admin/umkm/new" />}
          >
            Tambah UMKM
          </Button>
        </div>
      </PageHeader>

      {/* The loaded page replaces this one, so anything typed before then would be lost. */}
      <div inert={!data}>
        <SearchInput
          label="Cari UMKM"
          value={query}
          onValueChange={(next) => setState({ ...state, query: next, table: firstPage })}
          placeholder="Cari UMKM"
          shortcut
          endAddon={
            <FilterMenu
              label="Filter status UMKM"
              value={view}
              options={viewOptions}
              onValueChange={(next) => {
                if (isAdminView(next)) setState({ ...state, view: next, table: firstPage });
              }}
            />
          }
        />
      </div>

      <UmkmTable
        data={filtered}
        hasAnyData={Boolean(data?.length)}
        state={table}
        onStateChange={(next) => setState({ ...state, table: next })}
        selectedIds={activeSelectedIds}
        onToggleRow={handleToggleRow}
        onToggleAll={handleToggleAll}
      />

      <UmkmBulkBar selectedIds={[...activeSelectedIds]} onClear={clearSelection} />
    </div>
  );
}
