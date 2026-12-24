import { useEffect } from "react";
import { useMap } from "react-leaflet";

import { villageZoom } from "@/features/umkm/lib/location";
import { prefersReducedMotion } from "@/lib/motion";

/** Moves the map to a point, on load and whenever the point changes. */
export function MapFocus({ latitude, longitude }: { latitude: number; longitude: number }) {
  const map = useMap();

  useEffect(() => {
    map.flyTo([latitude, longitude], Math.max(map.getZoom(), villageZoom), {
      animate: !prefersReducedMotion(),
      duration: 0.5,
    });
  }, [map, latitude, longitude]);

  return null;
}
