import type { Umkm } from "@/features/umkm/types";

type Coordinates = [latitude: number, longitude: number];

export function getCoordinates({
  latitude,
  longitude,
}: Pick<Umkm, "latitude" | "longitude">): Coordinates | null {
  return latitude === null || longitude === null ? null : [latitude, longitude];
}

export function directionsLink([latitude, longitude]: Coordinates) {
  return `https://www.google.com/maps/dir/?api=1&destination=${latitude},${longitude}`;
}
