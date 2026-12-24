"use client";

import { Search01Icon, Store01Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { useEffect, useRef, useState } from "react";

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
import { useCatalogFilter } from "@/features/umkm/lib/use-catalog-filter";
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

const noUmkm: Umkm[] = [];
const skeletonCards = ["a", "b", "c", "d", "e", "f"];

type CatalogListProps = {
  /** Omit while loading. */
  items?: Umkm[];
  hasData: boolean;
  selectedId: string | null;
  onSelect: (id: string) => void;
};

function CatalogList({ items, hasData, selectedId, onSelect }: CatalogListProps) {
  if (items?.length === 0) return <EmptyCatalog hasData={hasData} />;

  return (
    <div className="-mb-px grid *:border-b sm:grid-cols-2 sm:*:odd:border-r">
      {items
        ? items.map((item) => (
            <UmkmCard
              key={item.id}
              umkm={item}
              isActive={item.id === selectedId}
              onSelect={onSelect}
            />
          ))
        : skeletonCards.map((key) => <UmkmCard key={key} isActive={false} onSelect={onSelect} />)}
    </div>
  );
}

/** Omit `data` while it loads. */
export function CatalogExplorer({ data }: { data?: Umkm[] }) {
  const { query, setQuery, category, setCategory, categories, filtered } = useCatalogFilter(
    data ?? noUmkm,
  );
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [sheetOpen, setSheetOpen] = useState(false);

  const listRef = useRef<HTMLDivElement>(null);
  const detailRef = useRef<HTMLDivElement>(null);

  const selected = filtered.find((item) => item.id === selectedId);

  // The details open at the bottom of the map, which can be below the screen.
  useEffect(() => {
    if (selectedId) detailRef.current?.scrollIntoView({ block: "nearest" });
  }, [selectedId]);

  /** The search stays on screen, so new results may start above it. */
  function showResults() {
    const list = listRef.current;
    if (list && list.getBoundingClientRect().top < 0) list.scrollIntoView({ behavior: "instant" });
  }

  function handleSearch(value: string) {
    setQuery(value);
    showResults();
    setSelectedId(null);
    setSheetOpen(false);
  }

  function handleCategory(value: string) {
    setCategory(value);
    showResults();
    setSelectedId(null);
    setSheetOpen(false);
  }

  function handleSelect(id: string) {
    setSelectedId(id);
    if (window.matchMedia("(max-width: 1023px)").matches) {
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
        <div ref={listRef} className="min-w-0 scroll-mt-16 lg:col-span-3">
          {/* The loaded catalog replaces this one, so anything typed before then would be lost. */}
          <div className="below-site-header z-10 border-b bg-background p-4" inert={!data}>
            <SearchInput
              label="Cari UMKM"
              value={query}
              onValueChange={handleSearch}
              placeholder="Cari usaha"
              shortcut
              endAddon={
                <FilterMenu
                  label="Filter kategori"
                  value={category}
                  options={categories.map((item) => ({
                    value: item,
                    label: item,
                  }))}
                  onValueChange={handleCategory}
                />
              }
            />
            {data && <output className="sr-only">{filtered.length} usaha ditemukan</output>}
          </div>

          <CatalogList
            items={data && filtered}
            hasData={Boolean(data?.length)}
            selectedId={selectedId}
            onSelect={handleSelect}
          />
        </div>

        <aside className="max-lg:order-first lg:col-span-2">
          <div className="relative h-64 lg:map-panel">
            {data ? (
              <UmkmMap umkm={filtered} selectedId={selectedId} onSelect={handleSelect} />
            ) : (
              <div className="h-full w-full bg-canvas bg-dots" />
            )}
            {selected && (
              <div
                ref={detailRef}
                className="absolute inset-x-3 bottom-10 scroll-mb-3 rounded-xl bg-popover p-4 shadow-lg ring-1 ring-line transition duration-200 ease-out max-lg:hidden starting:translate-y-2 starting:opacity-0"
              >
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
