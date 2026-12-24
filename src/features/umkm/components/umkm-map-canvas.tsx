"use client";

import { useEffect } from "react";
import { useMap } from "react-leaflet";

import { siteConfig } from "@/config/site";
import { BaseMap } from "@/features/umkm/components/base-map";
import { UmkmMarker } from "@/features/umkm/components/umkm-marker";
import { getCoordinates } from "@/features/umkm/lib/location";
import type { Umkm } from "@/features/umkm/types";
import { prefersReducedMotion } from "@/lib/motion";

type UmkmMapCanvasProps = {
  umkm: Umkm[];
  selectedId: string | null;
  onSelect: (id: string) => void;
};

const villageZoom = 17;

function MapFocus({ latitude, longitude }: { latitude: number; longitude: number }) {
  const map = useMap();

  useEffect(() => {
    map.flyTo([latitude, longitude], Math.max(map.getZoom(), villageZoom), {
      animate: !prefersReducedMotion(),
      duration: 0.8,
    });
  }, [map, latitude, longitude]);

  return null;
}

type MapBoundsProps = { south: number; west: number; north: number; east: number };

/** Shows every marker, on load and after each search. */
function MapBounds({ south, west, north, east }: MapBoundsProps) {
  const map = useMap();

  useEffect(() => {
    map.fitBounds(
      [
        [south, west],
        [north, east],
      ],
      { padding: [32, 32], maxZoom: villageZoom, animate: false },
    );
  }, [map, south, west, north, east]);

  return null;
}

export function UmkmMapCanvas({ umkm, selectedId, onSelect }: UmkmMapCanvasProps) {
  const markers = umkm.flatMap((item) => {
    const position = getCoordinates(item);
    return position ? [{ item, position }] : [];
  });
  const latitudes = markers.map(({ position }) => position[0]);
  const longitudes = markers.map(({ position }) => position[1]);
  const selected = markers.find(({ item }) => item.id === selectedId);

  return (
    <BaseMap center={siteConfig.mapCenter} zoom={siteConfig.mapZoom}>
      {markers.map(({ item, position }) => (
        <UmkmMarker
          key={item.id}
          name={item.nama}
          position={position}
          isActive={item.id === selectedId}
          onSelect={() => onSelect(item.id)}
        />
      ))}

      {markers.length > 0 && (
        <MapBounds
          south={Math.min(...latitudes)}
          west={Math.min(...longitudes)}
          north={Math.max(...latitudes)}
          east={Math.max(...longitudes)}
        />
      )}
      {selected && <MapFocus latitude={selected.position[0]} longitude={selected.position[1]} />}
    </BaseMap>
  );
}
