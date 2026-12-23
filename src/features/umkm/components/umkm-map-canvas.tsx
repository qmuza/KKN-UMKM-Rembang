"use client";

import { divIcon } from "leaflet";
import { useEffect } from "react";
import { MapContainer, Marker, Popup, TileLayer, useMap } from "react-leaflet";

import { siteConfig } from "@/config/site";
import { getCoordinates } from "@/features/umkm/location";
import type { Umkm } from "@/features/umkm/types";

type UmkmMapCanvasProps = {
  umkm: Umkm[];
  selectedId: string | null;
  onSelect: (id: string) => void;
};

const villageZoom = 17;

function createMarkerIcon(className: string) {
  return divIcon({
    className: "umkm-marker",
    html: `<div class="${className}"><span>🏪</span></div>`,
    iconSize: [34, 34],
    iconAnchor: [17, 34],
    popupAnchor: [0, -30],
  });
}

const markerIcon = createMarkerIcon("umkm-marker-pin");
const activeMarkerIcon = createMarkerIcon("umkm-marker-pin is-active");

function MapFocus({ latitude, longitude }: { latitude: number; longitude: number }) {
  const map = useMap();

  useEffect(() => {
    map.flyTo([latitude, longitude], Math.max(map.getZoom(), villageZoom), { duration: 0.8 });
  }, [map, latitude, longitude]);

  return null;
}

export function UmkmMapCanvas({ umkm, selectedId, onSelect }: UmkmMapCanvasProps) {
  const markers = umkm.flatMap((item) => {
    const position = getCoordinates(item);
    return position ? [{ item, position }] : [];
  });
  const selected = markers.find(({ item }) => item.id === selectedId);

  return (
    <MapContainer
      center={siteConfig.mapCenter}
      zoom={villageZoom}
      scrollWheelZoom
      className="h-full w-full rounded-xl"
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      {markers.map(({ item, position }) => (
        <Marker
          key={item.id}
          position={position}
          icon={item.id === selectedId ? activeMarkerIcon : markerIcon}
          eventHandlers={{ click: () => onSelect(item.id) }}
        >
          <Popup>
            <strong className="block text-sm text-slate-900">{item.nama}</strong>
            <span className="text-xs text-slate-500">{item.kategori}</span>
          </Popup>
        </Marker>
      ))}

      {selected && <MapFocus latitude={selected.position[0]} longitude={selected.position[1]} />}
    </MapContainer>
  );
}
