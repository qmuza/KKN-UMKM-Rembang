"use client";

import { divIcon, type Marker as LeafletMarker } from "leaflet";
import { useEffect, useRef } from "react";
import { MapContainer, Marker, TileLayer, useMap, useMapEvents } from "react-leaflet";

import { siteConfig } from "@/config/site";
import { prefersReducedMotion } from "@/lib/motion";

type LocationPickerCanvasProps = {
  position: [number, number] | null;
  onChange: (latitude: number, longitude: number) => void;
};

const villageZoom = 17;
const pickerIcon = divIcon({ className: "map-marker map-marker-active", iconSize: [26, 26] });

function roundCoord(value: number) {
  return Number(value.toFixed(6));
}

function MapClickHandler({
  onChange,
}: {
  onChange: (latitude: number, longitude: number) => void;
}) {
  useMapEvents({
    click(event) {
      onChange(roundCoord(event.latlng.lat), roundCoord(event.latlng.lng));
    },
  });
  return null;
}

function MapCenterSync({ position }: { position: [number, number] | null }) {
  const map = useMap();

  useEffect(() => {
    if (!position) return;
    map.flyTo(position, Math.max(map.getZoom(), villageZoom), {
      animate: !prefersReducedMotion(),
      duration: 0.5,
    });
  }, [map, position]);

  return null;
}

export function LocationPickerCanvas({ position, onChange }: LocationPickerCanvasProps) {
  const markerRef = useRef<LeafletMarker | null>(null);

  return (
    <MapContainer
      center={position ?? siteConfig.mapCenter}
      zoom={position ? villageZoom : siteConfig.mapZoom}
      scrollWheelZoom
      className="h-full w-full cursor-crosshair"
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      <MapClickHandler onChange={onChange} />
      <MapCenterSync position={position} />
      {position && (
        <Marker
          ref={markerRef}
          position={position}
          icon={pickerIcon}
          draggable
          eventHandlers={{
            dragend() {
              const next = markerRef.current?.getLatLng();
              if (next) onChange(roundCoord(next.lat), roundCoord(next.lng));
            },
          }}
        />
      )}
    </MapContainer>
  );
}
