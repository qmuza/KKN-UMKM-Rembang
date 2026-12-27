"use client";

import { divIcon } from "leaflet";
import { useEffect, useMemo, useState } from "react";
import { Marker, Tooltip, useMap, useMapEvents } from "react-leaflet";

import { siteConfig } from "@/config/site";
import { BaseMap } from "@/features/umkm/components/base-map";
import { MapFocus } from "@/features/umkm/components/map-focus";
import { UmkmMarker } from "@/features/umkm/components/umkm-marker";
import { clusterPoints } from "@/features/umkm/lib/cluster";
import { type Coordinates, getCoordinates, villageZoom } from "@/features/umkm/lib/location";
import type { Umkm } from "@/features/umkm/types";

type UmkmMapCanvasProps = {
  umkm: Umkm[];
  selectedId: string | null;
  hoveredId?: string | null;
  userLocation?: Coordinates | null;
  /** Omit where there is nothing to choose between. */
  onSelect?: (id: string) => void;
  onHover?: (id: string | null) => void;
};

type MapBoundsProps = { south: number; west: number; north: number; east: number };

const userIcon = divIcon({ className: "map-user-location", iconSize: [22, 22] });

function clusterIcon(count: number) {
  return divIcon({
    className: "map-cluster",
    html: `<span>${count}</span>`,
    iconSize: [34, 34],
  });
}

/** Shows every marker, on load and after each search. Never refits on hover/selection. */
function MapBounds({ south, west, north, east }: MapBoundsProps) {
  const map = useMap();

  useEffect(() => {
    map.fitBounds(
      [
        [south, west],
        [north, east],
      ],
      { padding: [20, 20], maxZoom: villageZoom, animate: false },
    );
  }, [map, south, west, north, east]);

  return null;
}

type ClusterLayerProps = {
  umkm: Umkm[];
  selectedId: string | null;
  hoveredId: string | null;
  onSelect?: (id: string) => void;
  onHover?: (id: string | null) => void;
};

function ClusterLayer({ umkm, selectedId, hoveredId, onSelect, onHover }: ClusterLayerProps) {
  const map = useMap();
  const [zoom, setZoom] = useState(() => map.getZoom());

  useMapEvents({
    zoomend: () => setZoom(map.getZoom()),
  });

  const points = useMemo(
    () =>
      umkm.flatMap((item) => {
        const position = getCoordinates(item);
        return position ? [{ id: item.id, item, position }] : [];
      }),
    [umkm],
  );

  const pinnedIds = useMemo(() => {
    const ids = new Set<string>();
    if (selectedId) ids.add(selectedId);
    if (hoveredId) ids.add(hoveredId);
    return ids;
  }, [selectedId, hoveredId]);

  const clusters = useMemo(
    () => clusterPoints(points, zoom, { pinnedIds }),
    [points, zoom, pinnedIds],
  );

  return (
    <>
      {clusters.map((entry) => {
        if (entry.kind === "single") {
          const { item, position } = entry.point;
          return (
            <UmkmMarker
              key={item.id}
              name={item.nama}
              position={position}
              isActive={item.id === selectedId}
              isHovered={item.id === hoveredId}
              onSelect={() => onSelect?.(item.id)}
              onHover={(hovered) => onHover?.(hovered ? item.id : null)}
            />
          );
        }

        const { bounds, id, points: members, position } = entry;
        return (
          <Marker
            key={id}
            position={position}
            icon={clusterIcon(members.length)}
            eventHandlers={{
              click: () => {
                map.fitBounds(
                  [
                    [bounds.south, bounds.west],
                    [bounds.north, bounds.east],
                  ],
                  { padding: [36, 36], maxZoom: villageZoom + 1 },
                );
              },
            }}
          >
            <Tooltip direction="top" offset={[0, -16]} opacity={1}>
              {members.length} usaha di area ini
            </Tooltip>
          </Marker>
        );
      })}
    </>
  );
}

export function UmkmMapCanvas({
  umkm,
  selectedId,
  hoveredId = null,
  userLocation = null,
  onSelect,
  onHover,
}: UmkmMapCanvasProps) {
  const markers = useMemo(
    () =>
      umkm.flatMap((item) => {
        const position = getCoordinates(item);
        return position ? [{ item, position }] : [];
      }),
    [umkm],
  );
  const latitudes = markers.map(({ position }) => position[0]);
  const longitudes = markers.map(({ position }) => position[1]);
  const selected = markers.find(({ item }) => item.id === selectedId);

  return (
    <BaseMap center={siteConfig.mapCenter} zoom={siteConfig.mapZoom}>
      <ClusterLayer
        umkm={umkm}
        selectedId={selectedId}
        hoveredId={hoveredId}
        onSelect={onSelect}
        onHover={onHover}
      />

      {userLocation && (
        <Marker position={userLocation} icon={userIcon} zIndexOffset={900}>
          <Tooltip direction="top" offset={[0, -12]} opacity={1}>
            Lokasi Anda
          </Tooltip>
        </Marker>
      )}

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
