import type { Coordinates } from "@/features/umkm/lib/location";

export type MapPoint<T> = {
  id: string;
  item: T;
  position: Coordinates;
};

export type MapCluster<T> =
  | { kind: "single"; point: MapPoint<T> }
  | {
      kind: "cluster";
      id: string;
      points: MapPoint<T>[];
      position: Coordinates;
      bounds: { south: number; west: number; north: number; east: number };
    };

/** Projects latitude/longitude into Web Mercator pixel space at a given zoom level. */
function project(position: Coordinates, zoom: number): [number, number] {
  const scale = 256 * 2 ** zoom;
  const x = ((position[1] + 180) / 360) * scale;
  const sinLat = Math.sin((position[0] * Math.PI) / 180);
  const clamped = Math.min(Math.max(sinLat, -0.9999), 0.9999);
  const y = (0.5 - Math.log((1 + clamped) / (1 - clamped)) / (4 * Math.PI)) * scale;
  return [x, y];
}

function makeCluster<T>(group: MapPoint<T>[]): MapCluster<T> {
  const lats = group.map((p) => p.position[0]);
  const lngs = group.map((p) => p.position[1]);
  const avgLat = lats.reduce((sum, n) => sum + n, 0) / group.length;
  const avgLng = lngs.reduce((sum, n) => sum + n, 0) / group.length;

  return {
    kind: "cluster",
    id: `cluster-${group.map((p) => p.id).join("-")}`,
    points: group,
    position: [avgLat, avgLng],
    bounds: {
      south: Math.min(...lats),
      west: Math.min(...lngs),
      north: Math.max(...lats),
      east: Math.max(...lngs),
    },
  };
}

type NeighborContext<T> = {
  startIndex: number;
  points: MapPoint<T>[];
  projected: [number, number][];
  visited: Set<number>;
  radiusPx: number;
  pinnedIds?: Set<string>;
};

function collectNeighbors<T>({
  startIndex,
  points,
  projected,
  visited,
  radiusPx,
  pinnedIds,
}: NeighborContext<T>) {
  const anchor = points[startIndex];
  const group: MapPoint<T>[] = anchor ? [anchor] : [];
  const [ax, ay] = projected[startIndex] ?? [0, 0];

  for (let j = startIndex + 1; j < points.length; j += 1) {
    if (visited.has(j)) continue;
    const candidate = points[j];
    if (!candidate || pinnedIds?.has(candidate.id)) continue;

    const [bx, by] = projected[j] ?? [0, 0];
    if (Math.hypot(ax - bx, ay - by) <= radiusPx) {
      visited.add(j);
      group.push(candidate);
    }
  }
  return group;
}

/**
 * Deterministic pixel-radius clusterer. Keeps single pins untouched at high zoom (`>= 17`)
 * or when a point is currently selected/hovered so the active pin is always directly visible.
 */
export function clusterPoints<T>(
  points: MapPoint<T>[],
  zoom: number,
  options?: { radiusPx?: number; pinnedIds?: Set<string> },
): MapCluster<T>[] {
  const radiusPx = options?.radiusPx ?? 44;
  const pinnedIds = options?.pinnedIds;

  if (zoom >= 17 || points.length <= 1) {
    return points.map((point) => ({ kind: "single", point }));
  }

  const visited = new Set<number>();
  const clusters: MapCluster<T>[] = [];
  const projected = points.map((point) => project(point.position, zoom));

  for (let i = 0; i < points.length; i += 1) {
    if (visited.has(i)) continue;
    const anchor = points[i];
    if (!anchor) continue;
    visited.add(i);

    if (pinnedIds?.has(anchor.id)) {
      clusters.push({ kind: "single", point: anchor });
      continue;
    }

    const group = collectNeighbors({
      startIndex: i,
      points,
      projected,
      visited,
      radiusPx,
      pinnedIds,
    });
    clusters.push(group.length === 1 ? { kind: "single", point: anchor } : makeCluster(group));
  }

  return clusters;
}
