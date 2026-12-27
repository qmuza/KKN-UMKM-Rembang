import { describe, expect, test } from "bun:test";

import { clusterPoints, type MapPoint } from "@/features/umkm/lib/cluster";

describe("clusterPoints", () => {
  const nearby: MapPoint<string>[] = [
    { id: "a", item: "A", position: [-6.745, 111.425] },
    { id: "b", item: "B", position: [-6.7451, 111.4251] },
    { id: "c", item: "C", position: [-6.8, 111.5] },
  ];

  test("clusters nearby markers at lower zoom levels", () => {
    const result = clusterPoints(nearby, 13);
    expect(result).toHaveLength(2);
    expect(result[0]?.kind).toBe("cluster");
    expect(result[1]?.kind).toBe("single");
  });

  test("keeps all markers individual at village zoom (>= 17)", () => {
    const result = clusterPoints(nearby, 17);
    expect(result).toHaveLength(3);
    expect(result.every((entry) => entry.kind === "single")).toBe(true);
  });

  test("keeps pinned (selected/hovered) markers unclustered", () => {
    const result = clusterPoints(nearby, 13, { pinnedIds: new Set(["a"]) });
    expect(result.every((entry) => entry.kind === "single")).toBe(true);
  });
});
