import { divIcon, type Marker as LeafletMarker } from "leaflet";
import { useEffect, useRef } from "react";
import { Marker, Tooltip } from "react-leaflet";

const icon = divIcon({ className: "map-marker", iconSize: [28, 28] });
const activeIcon = divIcon({ className: "map-marker map-marker-active", iconSize: [28, 28] });

type UmkmMarkerProps = {
  name: string;
  position: [number, number];
  isActive: boolean;
  onSelect: () => void;
};

export function UmkmMarker({ name, position, isActive, onSelect }: UmkmMarkerProps) {
  const markerRef = useRef<LeafletMarker>(null);

  // Leaflet names a marker through `title`, which would add a second, native tooltip.
  useEffect(() => {
    markerRef.current?.getElement()?.setAttribute("aria-label", name);
  }, [name]);

  return (
    <Marker
      ref={markerRef}
      position={position}
      icon={isActive ? activeIcon : icon}
      zIndexOffset={isActive ? 1000 : 0}
      eventHandlers={{ click: onSelect }}
    >
      <Tooltip direction="top" offset={[0, -14]} opacity={1}>
        {name}
      </Tooltip>
    </Marker>
  );
}
