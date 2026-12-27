import { divIcon, type Marker as LeafletMarker } from "leaflet";
import { useEffect, useRef } from "react";
import { Marker, Tooltip } from "react-leaflet";

const icon = divIcon({ className: "map-marker", iconSize: [28, 28] });
const activeIcon = divIcon({ className: "map-marker map-marker-active", iconSize: [28, 28] });
const hoveredIcon = divIcon({ className: "map-marker map-marker-hover", iconSize: [28, 28] });

type UmkmMarkerProps = {
  name: string;
  position: [number, number];
  isActive: boolean;
  isHovered?: boolean;
  onSelect: () => void;
  onHover?: (hovered: boolean) => void;
};

function resolveIcon(isActive: boolean, isHovered: boolean) {
  if (isActive) return activeIcon;
  if (isHovered) return hoveredIcon;
  return icon;
}

function resolveZIndex(isActive: boolean, isHovered: boolean) {
  if (isActive) return 1000;
  if (isHovered) return 500;
  return 0;
}

export function UmkmMarker({
  name,
  position,
  isActive,
  isHovered = false,
  onSelect,
  onHover,
}: UmkmMarkerProps) {
  const markerRef = useRef<LeafletMarker>(null);

  // Leaflet names a marker through `title`, which would add a second, native tooltip.
  useEffect(() => {
    markerRef.current?.getElement()?.setAttribute("aria-label", name);
  }, [name]);

  return (
    <Marker
      ref={markerRef}
      position={position}
      icon={resolveIcon(isActive, isHovered)}
      zIndexOffset={resolveZIndex(isActive, isHovered)}
      eventHandlers={{
        click: onSelect,
        mouseover: () => onHover?.(true),
        mouseout: () => onHover?.(false),
      }}
    >
      <Tooltip direction="top" offset={[0, -14]} opacity={1}>
        {name}
      </Tooltip>
    </Marker>
  );
}
