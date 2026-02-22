import { Hub, RoadSegment, HeightMap } from './types';
import { findPath } from './pathfinding';

interface Edge {
  from: number;
  to: number;
  distance: number;
}

function buildMST(hubs: Hub[]): Edge[] {
  if (hubs.length < 2) return [];

  const n = hubs.length;
  const inMST = new Array(n).fill(false);
  const minEdge = new Array(n).fill(Infinity);
  const minFrom = new Array(n).fill(-1);
  const edges: Edge[] = [];

  minEdge[0] = 0;

  for (let i = 0; i < n; i++) {
    // Find the vertex not in MST with minimum edge weight
    let u = -1;
    for (let v = 0; v < n; v++) {
      if (!inMST[v] && (u === -1 || minEdge[v] < minEdge[u])) u = v;
    }
    if (u === -1) break;
    inMST[u] = true;

    if (minFrom[u] !== -1) {
      edges.push({
        from: minFrom[u],
        to: u,
        distance: minEdge[u],
      });
    }

    for (let v = 0; v < n; v++) {
      if (inMST[v]) continue;
      const dx = hubs[u].x - hubs[v].x;
      const dz = hubs[u].z - hubs[v].z;
      const dist = Math.sqrt(dx * dx + dz * dz);
      if (dist < minEdge[v]) {
        minEdge[v] = dist;
        minFrom[v] = u;
      }
    }
  }

  return edges;
}

export function buildRoadNetwork(hubs: Hub[], heightMap: HeightMap, waterLevel?: number): RoadSegment[] {
  if (hubs.length < 2) return [];

  const mstEdges = buildMST(hubs);

  // Calculate average MST edge length
  const avgEdgeLen = mstEdges.reduce((sum, e) => sum + e.distance, 0) / mstEdges.length;

  // Build set of connected pairs
  const connected = new Set<string>();
  const allEdges: Edge[] = [...mstEdges];

  for (const e of mstEdges) {
    connected.add(`${e.from}-${e.to}`);
    connected.add(`${e.to}-${e.from}`);
  }

  // Add extra edges for redundancy (shorter than 1.5x average MST edge)
  for (let i = 0; i < hubs.length; i++) {
    for (let j = i + 1; j < hubs.length; j++) {
      if (connected.has(`${i}-${j}`)) continue;
      const dx = hubs[i].x - hubs[j].x;
      const dz = hubs[i].z - hubs[j].z;
      const dist = Math.sqrt(dx * dx + dz * dz);
      if (dist < avgEdgeLen * 1.5) {
        allEdges.push({ from: i, to: j, distance: dist });
        connected.add(`${i}-${j}`);
        connected.add(`${j}-${i}`);
      }
    }
  }

  // Find paths for each edge using A*
  const roads: RoadSegment[] = [];
  for (const edge of allEdges) {
    const from = hubs[edge.from];
    const to = hubs[edge.to];
    const path = findPath(heightMap, from.x, from.z, to.x, to.z, 2, waterLevel);
    if (path) {
      roads.push({ from, to, path });
    }
  }

  return roads;
}
