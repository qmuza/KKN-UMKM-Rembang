import { UmkmDetail } from "@/features/umkm/components/umkm-detail";
import { UmkmMap } from "@/features/umkm/components/umkm-map";
import type { Coordinates } from "@/features/umkm/lib/location";
import type { Umkm } from "@/features/umkm/types";

type CatalogMapPaneProps = {
  data?: Umkm[];
  sorted: Umkm[];
  selectedId: string | null;
  hoveredId: string | null;
  userLocation: Coordinates | null;
  selected?: Umkm;
  selectedDistance: string | null;
  onSelect: (id: string) => void;
  onHover: (id: string | null) => void;
  onClose: () => void;
};

export function CatalogMapPane({
  data,
  sorted,
  selectedId,
  hoveredId,
  userLocation,
  selected,
  selectedDistance,
  onSelect,
  onHover,
  onClose,
}: CatalogMapPaneProps) {
  return (
    <aside className="max-lg:order-first lg:col-span-2">
      <div className="relative h-64 lg:map-panel">
        {data ? (
          <UmkmMap
            umkm={sorted}
            selectedId={selectedId}
            hoveredId={hoveredId}
            userLocation={userLocation}
            onSelect={onSelect}
            onHover={onHover}
          />
        ) : (
          <div className="h-full w-full bg-canvas bg-dots" />
        )}
        {selected && (
          <div className="absolute inset-x-3 bottom-10 rounded-xl bg-popover p-4 shadow-lg ring-1 ring-line transition-panel max-lg:hidden starting:translate-y-2 starting:opacity-0">
            <UmkmDetail umkm={selected} distanceLabel={selectedDistance} onClose={onClose} />
          </div>
        )}
      </div>
    </aside>
  );
}
