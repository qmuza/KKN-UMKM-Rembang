"use client";

import { useEffect, useMemo } from "react";
import L from "leaflet";
import {
  MapContainer,
  Marker,
  Popup,
  TileLayer,
  useMap,
} from "react-leaflet";
import type { Umkm } from "@/lib/types";

type UmkmMapProps = {
  umkm: Umkm[];
  selectedId: string | null;
  onSelect: (id: string) => void;
};

const DEFAULT_CENTER: [number, number] = [-6.7405, 111.4142];

function createMarkerIcon(active: boolean) {
  return L.divIcon({
    className: "umkm-marker",
    html: `<div class="umkm-marker-pin${active ? " is-active" : ""}"><span>🏪</span></div>`,
    iconSize: [34, 34],
    iconAnchor: [17, 34],
    popupAnchor: [0, -30],
  });
}

function MapFocus({ target }: { target: [number, number] | null }) {
  const map = useMap();

  useEffect(() => {
    if (!target) return;
    map.flyTo(target, Math.max(map.getZoom(), 16), { duration: 0.8 });
  }, [map, target]);

  return null;
}

export function UmkmMap({ umkm, selectedId, onSelect }: UmkmMapProps) {
  const points = useMemo(
    () =>
      umkm.filter(
        (item) => item.latitude !== null && item.longitude !== null,
      ),
    [umkm],
  );

  const selected = points.find((item) => item.id === selectedId) ?? null;
  const target: [number, number] | null = selected
    ? [selected.latitude as number, selected.longitude as number]
    : null;

  const center: [number, number] = points[0]
    ? [points[0].latitude as number, points[0].longitude as number]
    : DEFAULT_CENTER;

  return (
    <MapContainer
      center={center}
      zoom={15}
      scrollWheelZoom
      className="h-full w-full rounded-xl"
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      {points.map((item) => (
        <Marker
          key={item.id}
          position={[item.latitude as number, item.longitude as number]}
          icon={createMarkerIcon(item.id === selectedId)}
          eventHandlers={{ click: () => onSelect(item.id) }}
        >
          <Popup>
            <strong className="block text-sm text-slate-900">{item.nama}</strong>
            <span className="text-xs text-slate-500">{item.kategori}</span>
          </Popup>
        </Marker>
      ))}

      <MapFocus target={target} />
    </MapContainer>
  );
}
