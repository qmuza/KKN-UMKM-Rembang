"use client";

import { type DivIcon, divIcon, type Marker as LeafletMarker } from "leaflet";
import { useEffect, useMemo, useRef, useState } from "react";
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

const clusterIcons = new Map<number, DivIcon>();

function getClusterIcon(count: number) {
  let cached = clusterIcons.get(count);
  if (!cached) {
    cached = divIcon({
      className: "map-cluster",
      html: `<span>${count}</span>`,
      iconSize: [34, 34],
    });
    clusterIcons.set(count, cached);
  }
  return cached;
}

function ClusterMarker({
  count,
  position,
  onClick,
}: {
  count: number;
  position: Coordinates;
  onClick: () => void;
}) {
  const markerRef = useRef<LeafletMarker>(null);
  const icon = getClusterIcon(count);
  const label = `${count} usaha di area ini`;

  useEffect(() => {
    markerRef.current?.getElement()?.setAttribute("aria-label", label);
  }, [label]);

  return (
    <Marker ref={markerRef} position={position} icon={icon} eventHandlers={{ click: onClick }}>
      <Tooltip direction="top" offset={[0, -16]} opacity={1}>
        {label}
      </Tooltip>
    </Marker>
  );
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

type MappedUmkmPoint = {
  id: string;
  item: Umkm;
  position: Coordinates;
};

type ClusterLayerProps = {
  points: MappedUmkmPoint[];
  selectedId: string | null;
  hoveredId: string | null;
  onSelect?: (id: string) => void;
  onHover?: (id: string | null) => void;
};

function ClusterLayer({ points, selectedId, hoveredId, onSelect, onHover }: ClusterLayerProps) {
  const map = useMap();
  const [zoom, setZoom] = useState(() => map.getZoom());

  useMapEvents({
    zoomend: () => setZoom(map.getZoom()),
  });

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
          <ClusterMarker
            key={id}
            count={members.length}
            position={position}
            onClick={() => {
              map.fitBounds(
                [
                  [bounds.south, bounds.west],
                  [bounds.north, bounds.east],
                ],
                { padding: [36, 36], maxZoom: villageZoom + 1 },
              );
            }}
          />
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
  const points = useMemo(
    () =>
      umkm.flatMap((item) => {
        const position = getCoordinates(item);
        return position ? [{ id: item.id, item, position }] : [];
      }),
    [umkm],
  );
  const latitudes = points.map(({ position }) => position[0]);
  const longitudes = points.map(({ position }) => position[1]);
  const selected = points.find(({ id }) => id === selectedId);

  return (
    <BaseMap center={siteConfig.mapCenter} zoom={siteConfig.mapZoom}>
      <ClusterLayer
        points={points}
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

      {points.length > 0 && (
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
