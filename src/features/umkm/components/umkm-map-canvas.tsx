"use client";

import { divIcon } from "leaflet";
import { useEffect } from "react";
import { MapContainer, Marker, Popup, TileLayer, useMap } from "react-leaflet";

import { siteConfig } from "@/config/site";
import { getCoordinates } from "@/features/umkm/lib/location";
import type { Umkm } from "@/features/umkm/types";

type UmkmMapCanvasProps = {
  umkm: Umkm[];
  selectedId: string | null;
  onSelect: (id: string) => void;
};

const villageZoom = 17;

const markerIcon = divIcon({ className: "map-marker", iconSize: [22, 22] });
const activeMarkerIcon = divIcon({ className: "map-marker map-marker-active", iconSize: [26, 26] });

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
      className="h-full w-full"
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      {markers.map(({ item, position }) => (
        <Marker
          key={item.id}
          position={position}
          title={item.nama}
          icon={item.id === selectedId ? activeMarkerIcon : markerIcon}
          eventHandlers={{ click: () => onSelect(item.id) }}
        >
          <Popup>
            <strong className="block text-sm font-medium">{item.nama}</strong>
            <span className="text-xs text-muted-foreground">{item.kategori}</span>
          </Popup>
        </Marker>
      ))}

      {selected && <MapFocus latitude={selected.position[0]} longitude={selected.position[1]} />}
    </MapContainer>
  );
}
