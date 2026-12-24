"use client";

import type { Map as LeafletMap } from "leaflet";
import { useState } from "react";
import { MapContainer, TileLayer } from "react-leaflet";

import { MapControls } from "@/features/umkm/components/map-controls";

type BaseMapProps = {
  center: [number, number];
  zoom: number;
  /** Shows a crosshair, for maps where a click picks a point. */
  picking?: boolean;
  children: React.ReactNode;
};

/**
 * The map every screen builds on. Leaflet draws only the tiles and markers. The controls and credit
 * sit beside it rather than inside, so using them never counts as a click on the map.
 */
export function BaseMap({ center, zoom, picking = false, children }: BaseMapProps) {
  const [map, setMap] = useState<LeafletMap | null>(null);

  return (
    <div className="relative isolate h-full w-full">
      <MapContainer
        ref={setMap}
        center={center}
        zoom={zoom}
        scrollWheelZoom
        zoomControl={false}
        attributionControl={false}
        className={picking ? "map-picking h-full w-full" : "h-full w-full"}
      >
        <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" maxZoom={19} />
        {children}
      </MapContainer>

      {map && <MapControls map={map} />}
      <a
        href="https://www.openstreetmap.org/copyright"
        target="_blank"
        rel="noopener noreferrer"
        className="absolute right-3 bottom-2 rounded-sm bg-background/80 px-1.5 py-0.5 text-xs text-muted-foreground transition-colors duration-150 hover:text-foreground"
      >
        © OpenStreetMap
      </a>
    </div>
  );
}
