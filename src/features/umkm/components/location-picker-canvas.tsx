"use client";

import { divIcon, type Marker as LeafletMarker } from "leaflet";
import { useEffect, useRef } from "react";
import { Marker, useMap, useMapEvents } from "react-leaflet";

import { siteConfig } from "@/config/site";
import { BaseMap } from "@/features/umkm/components/base-map";
import { prefersReducedMotion } from "@/lib/motion";

type LocationPickerCanvasProps = {
  position: [number, number] | null;
  onChange: (latitude: number, longitude: number) => void;
};

const villageZoom = 17;
const pickerIcon = divIcon({ className: "map-marker map-marker-active", iconSize: [28, 28] });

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
    <BaseMap
      center={position ?? siteConfig.mapCenter}
      zoom={position ? villageZoom : siteConfig.mapZoom}
      picking
    >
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
    </BaseMap>
  );
}
