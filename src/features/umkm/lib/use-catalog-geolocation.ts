import { useMemo, useState } from "react";

import { toast } from "@/components/ui/toast";
import { type Coordinates, distanceMeters, getCoordinates } from "@/features/umkm/lib/location";
import type { Umkm } from "@/features/umkm/types";

/** Manages opt-in browser geolocation and sorts the catalog by distance when active. */
export function useCatalogGeolocation(items: Umkm[], onLocated: () => void) {
  const [userLocation, setUserLocation] = useState<Coordinates | null>(null);
  const [locating, setLocating] = useState(false);

  const { sorted, distances } = useMemo(() => {
    const map = new Map<string, number>();
    if (!userLocation) return { sorted: items, distances: map };

    for (const item of items) {
      const coords = getCoordinates(item);
      if (coords) map.set(item.id, distanceMeters(userLocation, coords));
    }

    const byNearest = items.toSorted((a, b) => {
      const da = map.get(a.id) ?? Number.POSITIVE_INFINITY;
      const db = map.get(b.id) ?? Number.POSITIVE_INFINITY;
      return da - db;
    });

    return { sorted: byNearest, distances: map };
  }, [items, userLocation]);

  function toggle() {
    if (userLocation) {
      setUserLocation(null);
      return;
    }

    if (!("geolocation" in navigator)) {
      toast.error("Browser tidak mendukung lokasi");
      return;
    }

    setLocating(true);
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        setUserLocation([coords.latitude, coords.longitude]);
        setLocating(false);
        onLocated();
      },
      () => {
        setLocating(false);
        toast.error("Izin lokasi ditolak atau tidak tersedia");
      },
      { enableHighAccuracy: false, timeout: 8000, maximumAge: 60_000 },
    );
  }

  return { userLocation, locating, sorted, distances, toggle };
}
