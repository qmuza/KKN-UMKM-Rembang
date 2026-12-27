"use client";

import { Add01Icon, FileImportIcon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import Link from "next/link";
import { useCallback, useMemo, useState } from "react";

import { FilterMenu } from "@/components/filter-menu";
import { PageHeader } from "@/components/page-header";
import { Button } from "@/components/ui/button";
import { SearchInput } from "@/components/ui/search-input";
import { AdminSummaryStrip } from "@/features/umkm/components/admin-summary-strip";
import { ExportButton } from "@/features/umkm/components/export-button";
import { UmkmBulkBar } from "@/features/umkm/components/umkm-bulk-bar";
import { UmkmInspectDrawer } from "@/features/umkm/components/umkm-inspect-drawer";
import { UmkmTable } from "@/features/umkm/components/umkm-table";
import { type AdminView, filterAdminUmkm, summarizeDashboard } from "@/features/umkm/lib/dashboard";
import { useDashboardState } from "@/features/umkm/lib/dashboard-state";
import type { Umkm } from "@/features/umkm/types";

function isAdminView(value: string): value is AdminView {
  return value === "all" || value === "published" || value === "draft" || value === "incomplete";
}

const noUmkm: Umkm[] = [];

function useRowSelection(data?: Umkm[]) {
  const [selectedSet, setSelectedSet] = useState<Set<string>>(() => new Set());

  const activeSelectedIds = useMemo(() => {
    if (!data || selectedSet.size === 0) return new Set<string>();
    const valid = new Set(data.map((item) => item.id));
    const pruned = new Set<string>();
    for (const id of selectedSet) {
      if (valid.has(id)) pruned.add(id);
    }
    return pruned;
  }, [data, selectedSet]);

  const toggleRow = useCallback((id: string, checked: boolean) => {
    setSelectedSet((prev) => {
      const next = new Set(prev);
      if (checked) next.add(id);
      else next.delete(id);
      return next;
    });
  }, []);

  const toggleAll = useCallback((ids: string[], checked: boolean) => {
    setSelectedSet((prev) => {
      const next = new Set(prev);
      for (const id of ids) {
        if (checked) next.add(id);
        else next.delete(id);
      }
      return next;
    });
  }, []);

  const clear = useCallback(() => setSelectedSet(new Set()), []);

  return { activeSelectedIds, toggleRow, toggleAll, clear };
}

function buildViewOptions(summary?: ReturnType<typeof summarizeDashboard>) {
  return [
    { value: "all", label: "Semua", count: summary?.total ?? 0 },
    { value: "published", label: "Tayang", count: summary?.published ?? 0 },
    { value: "draft", label: "Draft", count: summary?.draft ?? 0 },
    { value: "incomplete", label: "Perlu dilengkapi", count: summary?.incomplete ?? 0 },
  ];
}

/** Omit `data` while it loads. */
export function AdminDashboard({ data }: { data?: Umkm[] }) {
  const [state, setState] = useDashboardState();
  const selection = useRowSelection(data);
  const [inspectedId, setInspectedId] = useState<string | null>(null);
  const [inspectOpen, setInspectOpen] = useState(false);

  const { query, view, table } = state;
  const firstPage = { ...table, pageIndex: 0 };

  const summary = data ? summarizeDashboard(data) : undefined;
  const filtered = data && filterAdminUmkm(data, view, query);
  const inspected = (data ?? noUmkm).find((item) => item.id === inspectedId) ?? null;

  const handleInspect = useCallback((umkm: Umkm) => {
    setInspectedId(umkm.id);
    setInspectOpen(true);
  }, []);

  const viewOptions = buildViewOptions(summary);

  return (
    <div className="space-y-4">
      <PageHeader title="Daftar UMKM">
        <div className="flex flex-wrap gap-2">
          <div className="order-first sm:order-last">
            <Button
              icon={<HugeiconsIcon icon={Add01Icon} aria-hidden="true" strokeWidth={2} />}
              render={<Link href="/admin/umkm/new" />}
            >
              Tambah UMKM
            </Button>
          </div>
          <ExportButton data={data ?? noUmkm} />
          <Button
            variant="outline"
            icon={<HugeiconsIcon icon={FileImportIcon} aria-hidden="true" strokeWidth={1.75} />}
            render={<Link href="/admin/umkm/import" />}
          >
            Impor
          </Button>
        </div>
      </PageHeader>

      <AdminSummaryStrip
        summary={summary}
        activeView={view}
        onSelectView={(nextView) => setState({ ...state, view: nextView, table: firstPage })}
      />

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
        selectedIds={selection.activeSelectedIds}
        onToggleRow={selection.toggleRow}
        onToggleAll={selection.toggleAll}
        onInspect={handleInspect}
      />

      <UmkmBulkBar selectedIds={[...selection.activeSelectedIds]} onClear={selection.clear} />

      <UmkmInspectDrawer
        umkm={inspected}
        open={Boolean(inspected && inspectOpen)}
        onOpenChange={setInspectOpen}
        onClosed={() => setInspectedId(null)}
      />
    </div>
  );
}
