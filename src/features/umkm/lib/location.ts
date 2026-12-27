import type { Umkm } from "@/features/umkm/types";

export type Coordinates = [latitude: number, longitude: number];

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

function toRadians(deg: number) {
  return (deg * Math.PI) / 180;
}

/** Great-circle distance in meters using the Haversine formula. */
export function distanceMeters(from: Coordinates, to: Coordinates): number {
  const earthRadius = 6_371_000;
  const dLat = toRadians(to[0] - from[0]);
  const dLon = toRadians(to[1] - from[1]);
  const lat1 = toRadians(from[0]);
  const lat2 = toRadians(to[0]);
  const a = Math.sin(dLat / 2) ** 2 + Math.cos(lat1) * Math.cos(lat2) * Math.sin(dLon / 2) ** 2;
  return 2 * earthRadius * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

const kmFormatter = new Intl.NumberFormat("id-ID", {
  maximumFractionDigits: 1,
  minimumFractionDigits: 1,
});

/** Formats a meter distance concisely for cards and details: "240 m" or "1,4 km". */
export function formatDistance(meters: number): string {
  if (meters < 1000) return `${Math.max(10, Math.round(meters / 10) * 10)} m`;
  return `${kmFormatter.format(meters / 1000)} km`;
}
