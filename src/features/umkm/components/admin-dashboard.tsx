"use client";

import { Add01Icon, ArrowDown01Icon, FilterIcon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import Link from "next/link";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { SearchInput, SearchInputAddonButton } from "@/components/ui/search-input";
import { UmkmTable } from "@/features/umkm/components/umkm-table";
import { type AdminView, filterAdminUmkm, summarizeDashboard } from "@/features/umkm/lib/dashboard";
import type { Umkm } from "@/features/umkm/types";

const viewLabels: Record<AdminView, string> = {
  all: "Semua",
  incomplete: "Perlu dilengkapi",
  draft: "Draft",
};

function isAdminView(value: string): value is AdminView {
  return value === "all" || value === "incomplete" || value === "draft";
}

export function AdminDashboard({ data }: { data: Umkm[] }) {
  const [query, setQuery] = useState("");
  const [view, setView] = useState<AdminView>("all");

  const summary = summarizeDashboard(data);
  const filtered = filterAdminUmkm(data, view, query);

  const filterAddon = (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={<SearchInputAddonButton type="button" aria-label="Filter status UMKM" />}
      >
        <HugeiconsIcon icon={FilterIcon} aria-hidden="true" strokeWidth={1.85} />
        <span>{viewLabels[view]}</span>
        <HugeiconsIcon
          icon={ArrowDown01Icon}
          aria-hidden="true"
          className="text-muted-foreground"
          strokeWidth={2}
        />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuRadioGroup
          value={view}
          onValueChange={(next) => {
            if (isAdminView(next)) setView(next);
          }}
        >
          <DropdownMenuRadioItem value="all">Semua ({summary.total})</DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="incomplete">
            Perlu dilengkapi ({summary.incomplete})
          </DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="draft">Draft ({summary.draft})</DropdownMenuRadioItem>
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <SearchInput
          label="Cari UMKM"
          value={query}
          onValueChange={setQuery}
          placeholder="Cari nama usaha, kategori, atau alamat..."
          shortcut
          endAddon={filterAddon}
          className="flex-1"
        />
        <Button
          icon={<HugeiconsIcon icon={Add01Icon} aria-hidden="true" strokeWidth={2} />}
          render={<Link href="/admin/umkm/new" />}
        >
          Tambah UMKM
        </Button>
      </div>

      <div className="border-y">
        <UmkmTable data={filtered} hasAnyData={data.length > 0} />
      </div>
    </div>
  );
}
