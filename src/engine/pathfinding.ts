import { HeightMap, WATER_LEVEL } from './types';
import { getElevation } from './terrain';

interface Node {
  x: number;
  z: number;
  g: number;
  h: number;
  f: number;
  parent: Node | null;
}

const DIRECTIONS = [
  { dx: -1, dz: 0, cost: 1 },
  { dx: 1, dz: 0, cost: 1 },
  { dx: 0, dz: -1, cost: 1 },
  { dx: 0, dz: 1, cost: 1 },
  { dx: -1, dz: -1, cost: Math.SQRT2 },
  { dx: 1, dz: -1, cost: Math.SQRT2 },
  { dx: -1, dz: 1, cost: Math.SQRT2 },
  { dx: 1, dz: 1, cost: Math.SQRT2 },
];

function heuristic(ax: number, az: number, bx: number, bz: number): number {
  return Math.sqrt((bx - ax) ** 2 + (bz - az) ** 2);
}

export function findPath(
  heightMap: HeightMap,
  startX: number,
  startZ: number,
  endX: number,
  endZ: number,
  stepSize: number = 2,
  waterLevel: number = WATER_LEVEL
): { x: number; z: number; y: number }[] | null {
  const sx = Math.round(startX / stepSize);
  const sz = Math.round(startZ / stepSize);
  const ex = Math.round(endX / stepSize);
  const ez = Math.round(endZ / stepSize);
  const maxW = Math.ceil(heightMap.width / stepSize);
  const maxH = Math.ceil(heightMap.height / stepSize);

  const key = (x: number, z: number) => `${x},${z}`;

  const openSet = new Map<string, Node>();
  const closedSet = new Set<string>();

  const startNode: Node = { x: sx, z: sz, g: 0, h: heuristic(sx, sz, ex, ez), f: 0, parent: null };
  startNode.f = startNode.g + startNode.h;
  openSet.set(key(sx, sz), startNode);

  let iterations = 0;
  const maxIterations = 50000;

  while (openSet.size > 0 && iterations < maxIterations) {
    iterations++;

    // Find node with lowest f
    let current: Node | null = null;
    for (const node of openSet.values()) {
      if (!current || node.f < current.f) current = node;
    }
    if (!current) break;

    if (current.x === ex && current.z === ez) {
      // Reconstruct path
      const path: { x: number; z: number; y: number }[] = [];
      let node: Node | null = current;
      while (node) {
        const realX = node.x * stepSize;
        const realZ = node.z * stepSize;
        const elev = getElevation(heightMap, realX, realZ);
        path.unshift({ x: realX, z: realZ, y: elev });
        node = node.parent;
      }
      return path;
    }

    openSet.delete(key(current.x, current.z));
    closedSet.add(key(current.x, current.z));

    for (const dir of DIRECTIONS) {
      const nx = current.x + dir.dx;
      const nz = current.z + dir.dz;

      if (nx < 0 || nx >= maxW || nz < 0 || nz >= maxH) continue;
      if (closedSet.has(key(nx, nz))) continue;

      const realX = nx * stepSize;
      const realZ = nz * stepSize;
      const elev = getElevation(heightMap, realX, realZ);

      // Cannot path through water
      if (elev < waterLevel) continue;

      const currentElev = getElevation(heightMap, current.x * stepSize, current.z * stepSize);
      const heightDiff = Math.abs(elev - currentElev);
      const slopeCost = heightDiff * 20;

      const g = current.g + dir.cost + slopeCost;
      const existing = openSet.get(key(nx, nz));

      if (existing && g >= existing.g) continue;

      const h = heuristic(nx, nz, ex, ez);
      const node: Node = { x: nx, z: nz, g, h, f: g + h, parent: current };
      openSet.set(key(nx, nz), node);
    }
  }

  return null; // No path found
}
