"use client";

import { Add01Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import Link from "next/link";

import { FilterMenu } from "@/components/filter-menu";
import { PageHeader } from "@/components/page-header";
import { Button } from "@/components/ui/button";
import { SearchInput } from "@/components/ui/search-input";
import { ExportButton } from "@/features/umkm/components/export-button";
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
  const { query, view, table } = state;
  const firstPage = { ...table, pageIndex: 0 };

  const summary = summarizeDashboard(data ?? noUmkm);
  const filtered = data && filterAdminUmkm(data, view, query);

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
      />
    </div>
  );
}
