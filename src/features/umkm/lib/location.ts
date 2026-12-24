import type { Umkm } from "@/features/umkm/types";

type Coordinates = [latitude: number, longitude: number];

/** Close enough to tell the houses of a village apart. */
export const villageZoom = 17;

export function getCoordinates({
  latitude,
  longitude,
}: Pick<Umkm, "latitude" | "longitude">): Coordinates | null {
  return latitude === null || longitude === null ? null : [latitude, longitude];
}

/** Reads "-6.7405, 111.4142", the format Google Maps copies, also in brackets. */
export function parseCoordinates(text: string): Coordinates | null {
  const match = /^\(?(-?\d+(?:\.\d+)?)[\s,]+(-?\d+(?:\.\d+)?)\)?$/.exec(text.trim());
  if (!match) return null;

  const latitude = Number(match[1]);
  const longitude = Number(match[2]);
  return Math.abs(latitude) <= 90 && Math.abs(longitude) <= 180 ? [latitude, longitude] : null;
}

export function directionsLink([latitude, longitude]: Coordinates) {
  return `https://www.google.com/maps/dir/?api=1&destination=${latitude},${longitude}`;
}
