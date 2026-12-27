"use client";

import { Navigation03Icon, Search01Icon, Store01Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { useEffect, useRef, useState } from "react";

import { FilterMenu } from "@/components/filter-menu";
import { GridFrame } from "@/components/grid-frame";
import { Button } from "@/components/ui/button";
import { Drawer, DrawerContent, DrawerTitle } from "@/components/ui/drawer";
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty";
import { SearchInput } from "@/components/ui/search-input";
import { CatalogMapPane } from "@/features/umkm/components/catalog-map-pane";
import { UmkmCard } from "@/features/umkm/components/umkm-card";
import { UmkmDetail } from "@/features/umkm/components/umkm-detail";
import { formatDistance } from "@/features/umkm/lib/location";
import { useCatalogFilter } from "@/features/umkm/lib/use-catalog-filter";
import { useCatalogGeolocation } from "@/features/umkm/lib/use-catalog-geolocation";
import type { Umkm } from "@/features/umkm/types";

function EmptyCatalog({ hasData, onReset }: { hasData: boolean; onReset: () => void }) {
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
        {hasData && (
          <div className="pt-2">
            <Button type="button" size="sm" variant="outline" onClick={onReset}>
              Tampilkan semua
            </Button>
          </div>
        )}
      </EmptyHeader>
    </Empty>
  );
}

const noUmkm: Umkm[] = [];
const skeletonCards = ["a", "b", "c", "d", "e", "f"];

type CatalogListProps = {
  items?: Umkm[];
  hasData: boolean;
  selectedId: string | null;
  hoveredId: string | null;
  distances: Map<string, number>;
  onSelect: (id: string) => void;
  onHover: (id: string | null) => void;
  onReset: () => void;
};

function CatalogList({
  items,
  hasData,
  selectedId,
  hoveredId,
  distances,
  onSelect,
  onHover,
  onReset,
}: CatalogListProps) {
  if (items?.length === 0) return <EmptyCatalog hasData={hasData} onReset={onReset} />;

  return (
    <div className="-mb-px grid *:border-b sm:grid-cols-2 sm:*:odd:border-r">
      {items
        ? items.map((item) => {
            const meters = distances.get(item.id);
            return (
              <UmkmCard
                key={item.id}
                umkm={item}
                isActive={item.id === selectedId}
                isHovered={item.id === hoveredId}
                distanceLabel={meters === undefined ? null : formatDistance(meters)}
                onSelect={onSelect}
                onHover={onHover}
              />
            );
          })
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
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [sheetOpen, setSheetOpen] = useState(false);
  const listRef = useRef<HTMLDivElement>(null);

  function showResults() {
    const list = listRef.current;
    if (list && list.getBoundingClientRect().top < 0) list.scrollIntoView({ behavior: "instant" });
  }

  const geo = useCatalogGeolocation(filtered, showResults);
  const selected = geo.sorted.find((item) => item.id === selectedId);
  const selectedMeters = selected ? geo.distances.get(selected.id) : undefined;
  const selectedDistance = selectedMeters === undefined ? null : formatDistance(selectedMeters);

  function handleClose() {
    setSelectedId(null);
    setSheetOpen(false);
  }

  function handleResetFilters() {
    setQuery("");
    setCategory("Semua");
    handleClose();
  }

  useEffect(() => {
    if (!selectedId) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setSelectedId(null);
        setSheetOpen(false);
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedId]);

  function handleSearch(value: string) {
    setQuery(value);
    showResults();
    handleClose();
  }

  function handleCategory(value: string) {
    setCategory(value);
    showResults();
    handleClose();
  }

  function handleSelect(id: string, fromMap = false) {
    setSelectedId(id);
    if (window.matchMedia("(max-width: 1023px)").matches) {
      setSheetOpen(true);
      return;
    }
    if (fromMap) {
      const card = listRef.current?.querySelector(`[data-umkm-id="${CSS.escape(id)}"]`);
      card?.scrollIntoView({ block: "nearest", behavior: "smooth" });
    }
  }

  return (
    <>
      <GridFrame className="lg:grid-cols-5">
        <div ref={listRef} className="min-w-0 scroll-mt-16 lg:col-span-3">
          <div
            className="below-site-header z-10 flex items-center gap-2 border-b bg-background p-4"
            inert={!data}
          >
            <div className="min-w-0 flex-1">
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
                    options={categories.map((item) => ({ value: item, label: item }))}
                    onValueChange={handleCategory}
                  />
                }
              />
            </div>
            <div className="shrink-0">
              <Button
                type="button"
                variant={geo.userLocation ? "default" : "outline"}
                loading={geo.locating}
                aria-pressed={Boolean(geo.userLocation)}
                icon={
                  <HugeiconsIcon icon={Navigation03Icon} aria-hidden="true" strokeWidth={1.75} />
                }
                onClick={geo.toggle}
              >
                <span className="max-sm:sr-only">Terdekat</span>
              </Button>
            </div>
            {data && <output className="sr-only">{geo.sorted.length} usaha ditemukan</output>}
          </div>

          <CatalogList
            items={data && geo.sorted}
            hasData={Boolean(data?.length)}
            selectedId={selectedId}
            hoveredId={hoveredId}
            distances={geo.distances}
            onSelect={(id) => handleSelect(id, false)}
            onHover={setHoveredId}
            onReset={handleResetFilters}
          />
        </div>

        <CatalogMapPane
          data={data}
          sorted={geo.sorted}
          selectedId={selectedId}
          hoveredId={hoveredId}
          userLocation={geo.userLocation}
          selected={selected}
          selectedDistance={selectedDistance}
          onSelect={(id) => handleSelect(id, true)}
          onHover={setHoveredId}
          onClose={handleClose}
        />
      </GridFrame>

      <Drawer
        open={Boolean(selected && sheetOpen)}
        onOpenChange={setSheetOpen}
        onOpenChangeComplete={(open) => {
          if (!open) setSelectedId(null);
        }}
        showSwipeHandle
      >
        <DrawerContent>
          <DrawerTitle className="sr-only">{selected?.nama ?? "Detail UMKM"}</DrawerTitle>
          {selected && (
            <div className="overflow-y-auto overscroll-contain p-4">
              <UmkmDetail
                umkm={selected}
                distanceLabel={selectedDistance}
                onClose={() => setSheetOpen(false)}
              />
            </div>
          )}
        </DrawerContent>
      </Drawer>
    </>
  );
}
