"use client";

import { Search01Icon, Store01Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { useState } from "react";

import { FilterMenu } from "@/components/filter-menu";
import { GridFrame } from "@/components/grid-frame";
import { Drawer, DrawerContent, DrawerTitle } from "@/components/ui/drawer";
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty";
import { SearchInput } from "@/components/ui/search-input";
import { UmkmCard } from "@/features/umkm/components/umkm-card";
import { UmkmDetail } from "@/features/umkm/components/umkm-detail";
import { UmkmMap } from "@/features/umkm/components/umkm-map";
import { ALL_CATEGORIES, filterCatalog, listCategories } from "@/features/umkm/lib/catalog";
import type { Umkm } from "@/features/umkm/types";

function EmptyCatalog({ hasData }: { hasData: boolean }) {
  return (
    <Empty>
      <EmptyHeader>
        <EmptyMedia variant="icon">
          <HugeiconsIcon
            icon={hasData ? Search01Icon : Store01Icon}
            aria-hidden="true"
            strokeWidth={1.75}
          />
        </EmptyMedia>
        <EmptyTitle>
          {hasData ? "Tidak ada UMKM yang cocok" : "Belum ada UMKM yang tayang"}
        </EmptyTitle>
        <EmptyDescription>
          {hasData
            ? "Coba kata kunci lain atau pilih kategori Semua."
            : "Usaha warga akan muncul di sini setelah ditayangkan."}
        </EmptyDescription>
      </EmptyHeader>
    </Empty>
  );
}

export function CatalogExplorer({ data }: { data: Umkm[] }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState(ALL_CATEGORIES);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [sheetOpen, setSheetOpen] = useState(false);

  const filtered = filterCatalog(data, { query, category });
  const selected = filtered.find((item) => item.id === selectedId);

  function handleSearch(value: string) {
    setQuery(value);
    setSelectedId(null);
    setSheetOpen(false);
  }

  function handleCategory(value: string) {
    setCategory(value);
    setSelectedId(null);
    setSheetOpen(false);
  }

  function handleSelect(id: string) {
    setSelectedId(id);
    if (typeof window !== "undefined" && window.matchMedia("(max-width: 1023px)").matches) {
      setSheetOpen(true);
    }
  }

  function handleClose() {
    setSelectedId(null);
    setSheetOpen(false);
  }

  return (
    <>
      <GridFrame className="lg:grid-cols-5">
        <div className="min-w-0 lg:col-span-3">
          <div className="border-b p-4">
            <SearchInput
              label="Cari UMKM"
              value={query}
              onValueChange={handleSearch}
              placeholder="Cari usaha, produk, atau dusun"
              shortcut
              endAddon={
                <FilterMenu
                  label="Filter kategori"
                  value={category}
                  options={listCategories(data).map((item) => ({ value: item, label: item }))}
                  onValueChange={handleCategory}
                />
              }
            />
            <output className="sr-only">{filtered.length} usaha ditemukan</output>
          </div>

          {filtered.length === 0 ? (
            <EmptyCatalog hasData={data.length > 0} />
          ) : (
            <div className="-mb-px grid *:border-b sm:grid-cols-2 sm:*:odd:border-r">
              {filtered.map((item) => (
                <UmkmCard
                  key={item.id}
                  umkm={item}
                  isActive={item.id === selectedId}
                  onSelect={handleSelect}
                />
              ))}
            </div>
          )}
        </div>

        <aside className="max-lg:order-first lg:col-span-2">
          <div className="relative h-64 lg:map-panel">
            <UmkmMap umkm={filtered} selectedId={selectedId} onSelect={handleSelect} />
            {selected && (
              <div className="absolute inset-x-3 bottom-10 rounded-xl bg-popover p-4 shadow-lg ring-1 ring-line transition duration-200 ease-out max-lg:hidden starting:translate-y-2 starting:opacity-0">
                <UmkmDetail umkm={selected} onClose={handleClose} />
              </div>
            )}
          </div>
        </aside>
      </GridFrame>

      <Drawer
        open={Boolean(selected && sheetOpen)}
        onOpenChange={setSheetOpen}
        // The selection outlives the open state, so the details stay put while the drawer slides out.
        onOpenChangeComplete={(open) => {
          if (!open) setSelectedId(null);
        }}
        showSwipeHandle
      >
        <DrawerContent>
          <DrawerTitle className="sr-only">{selected?.nama ?? "Detail UMKM"}</DrawerTitle>
          {selected && (
            <div className="overflow-y-auto p-4">
              <UmkmDetail umkm={selected} onClose={() => setSheetOpen(false)} />
            </div>
          )}
        </DrawerContent>
      </Drawer>
    </>
  );
}
