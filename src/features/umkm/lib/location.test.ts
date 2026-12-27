import { describe, expect, test } from "bun:test";

import {
  directionsLink,
  distanceMeters,
  formatDistance,
  getCoordinates,
  parseCoordinates,
} from "@/features/umkm/lib/location";

describe("location helpers", () => {
  test("reads coordinates only when both latitude and longitude are present", () => {
    expect(getCoordinates({ latitude: -6.74, longitude: 111.41 })).toEqual([-6.74, 111.41]);
    expect(getCoordinates({ latitude: -6.74, longitude: null })).toBeNull();
    expect(getCoordinates({ latitude: null, longitude: 111.41 })).toBeNull();
  });

  test("parses Google Maps coordinate strings with or without brackets", () => {
    expect(parseCoordinates("-6.7405, 111.4142")).toEqual([-6.7405, 111.4142]);
    expect(parseCoordinates("(-6.7405, 111.4142)")).toEqual([-6.7405, 111.4142]);
    expect(parseCoordinates("95, 111.4142")).toBeNull();
    expect(parseCoordinates("-6.7405, 200")).toBeNull();
    expect(parseCoordinates("not coords")).toBeNull();
  });

  test("builds Google Maps directions URL", () => {
    expect(directionsLink([-6.74, 111.41])).toBe(
      "https://www.google.com/maps/dir/?api=1&destination=-6.74,111.41",
    );
  });

  test("computes Haversine distance and formats meters vs kilometers", () => {
    expect(distanceMeters([-6.745, 111.425], [-6.745, 111.425])).toBe(0);
    const shortHop = distanceMeters([-6.745, 111.425], [-6.746, 111.425]);
    expect(shortHop).toBeGreaterThan(100);
    expect(shortHop).toBeLessThan(125);

    expect(formatDistance(4)).toBe("10 m");
    expect(formatDistance(244)).toBe("240 m");
    expect(formatDistance(1450)).toBe("1,5 km");
  });
});
