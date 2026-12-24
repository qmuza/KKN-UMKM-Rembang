"use client";

import { divIcon, type Marker as LeafletMarker } from "leaflet";
import { useRef } from "react";
import { Marker, useMapEvents } from "react-leaflet";

import { siteConfig } from "@/config/site";
import { BaseMap } from "@/features/umkm/components/base-map";
import { MapFocus } from "@/features/umkm/components/map-focus";
import { villageZoom } from "@/features/umkm/lib/location";

type LocationPickerCanvasProps = {
  position: [number, number] | null;
  onChange: (latitude: number, longitude: number) => void;
};

const pickerIcon = divIcon({ className: "map-marker map-marker-active", iconSize: [28, 28] });

function MapClickHandler({
  onChange,
}: {
  onChange: (latitude: number, longitude: number) => void;
}) {
  useMapEvents({
    click(event) {
      onChange(event.latlng.lat, event.latlng.lng);
    },
  });
  return null;
}

export function LocationPickerCanvas({ position, onChange }: LocationPickerCanvasProps) {
  const markerRef = useRef<LeafletMarker | null>(null);

  return (
    <BaseMap
      center={position ?? siteConfig.mapCenter}
      zoom={position ? villageZoom : siteConfig.mapZoom}
      picking
    >
      <MapClickHandler onChange={onChange} />
      {position && <MapFocus latitude={position[0]} longitude={position[1]} />}
      {position && (
        <Marker
          ref={markerRef}
          position={position}
          icon={pickerIcon}
          draggable
          // It can only be dragged. The coordinate field is the way to move it with a keyboard.
          keyboard={false}
          eventHandlers={{
            dragend() {
              const next = markerRef.current?.getLatLng();
              if (next) onChange(next.lat, next.lng);
            },
          }}
        />
      )}
    </BaseMap>
  );
}
