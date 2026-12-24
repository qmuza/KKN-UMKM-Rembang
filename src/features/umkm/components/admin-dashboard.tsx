"use client";

import { Add01Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import Link from "next/link";
import { useState } from "react";

import { FilterMenu } from "@/components/filter-menu";
import { PageHeader } from "@/components/page-header";
import { Button } from "@/components/ui/button";
import { SearchInput } from "@/components/ui/search-input";
import { UmkmTable } from "@/features/umkm/components/umkm-table";
import { type AdminView, filterAdminUmkm, summarizeDashboard } from "@/features/umkm/lib/dashboard";
import type { Umkm } from "@/features/umkm/types";

function isAdminView(value: string): value is AdminView {
  return value === "all" || value === "incomplete" || value === "draft";
}

const noUmkm: Umkm[] = [];

/** Omit `data` while it loads. */
export function AdminDashboard({ data }: { data?: Umkm[] }) {
  const [query, setQuery] = useState("");
  const [view, setView] = useState<AdminView>("all");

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
        <Button
          icon={<HugeiconsIcon icon={Add01Icon} aria-hidden="true" strokeWidth={2} />}
          render={<Link href="/admin/umkm/new" />}
        >
          Tambah UMKM
        </Button>
      </PageHeader>

      {/* The loaded page replaces this one, so anything typed before then would be lost. */}
      <div inert={!data}>
        <SearchInput
          label="Cari UMKM"
          value={query}
          onValueChange={setQuery}
          placeholder="Cari nama, kategori, atau alamat"
          shortcut
          endAddon={
            <FilterMenu
              label="Filter status UMKM"
              value={view}
              options={viewOptions}
              onValueChange={(next) => {
                if (isAdminView(next)) setView(next);
              }}
            />
          }
        />
      </div>

      <UmkmTable data={filtered} hasAnyData={Boolean(data?.length)} />
    </div>
  );
}
