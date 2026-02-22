import { HeightMap, Hub, WATER_LEVEL, CityConfig, DEFAULT_CITY_CONFIG } from './types';
import { getElevation, getGradient } from './terrain';

export function placeHubs(heightMap: HeightMap, config: Partial<CityConfig> = {}, waterLevel: number = WATER_LEVEL): Hub[] {
  const cfg = { ...DEFAULT_CITY_CONFIG, ...config };
  const { hubCount, minHubSpacing } = cfg;
  const { width, height } = heightMap;

  const step = 4; // sample every 4th cell for performance
  const candidates: { x: number; z: number; score: number; elevation: number }[] = [];

  for (let z = 20; z < height - 20; z += step) {
    for (let x = 20; x < width - 20; x += step) {
      const elev = getElevation(heightMap, x, z);

      // Must be on land
      if (elev <= waterLevel || elev > 0.7) continue;

      // Flatness score: lower gradient = flatter = better
      const gradient = getGradient(heightMap, x, z, 10);
      const flatness = Math.max(0, 1 - gradient * 10);

      // Water proximity: find distance to nearest water cell
      let minWaterDist = Infinity;
      const searchRadius = 30;
      for (let dz = -searchRadius; dz <= searchRadius; dz += 3) {
        for (let dx = -searchRadius; dx <= searchRadius; dx += 3) {
          const nx = x + dx;
          const nz = z + dz;
          if (nx < 0 || nx >= width || nz < 0 || nz >= height) continue;
          if (getElevation(heightMap, nx, nz) < waterLevel) {
            const dist = Math.sqrt(dx * dx + dz * dz);
            minWaterDist = Math.min(minWaterDist, dist);
          }
        }
      }
      const waterProximity = minWaterDist < searchRadius ? 1 - minWaterDist / searchRadius : 0;

      const score = flatness * 0.6 + waterProximity * 0.4;
      if (score > 0.3) {
        candidates.push({ x, z, score, elevation: elev });
      }
    }
  }

  // Sort by score descending
  candidates.sort((a, b) => b.score - a.score);

  // Pick top hubs with minimum spacing
  const hubs: Hub[] = [];
  for (const c of candidates) {
    if (hubs.length >= hubCount) break;

    const tooClose = hubs.some(h => {
      const dx = h.x - c.x;
      const dz = h.z - c.z;
      return Math.sqrt(dx * dx + dz * dz) < minHubSpacing;
    });
    if (tooClose) continue;

    hubs.push({
      id: `hub-${hubs.length}`,
      x: c.x,
      z: c.z,
      elevation: c.elevation,
      score: c.score,
    });
  }

  return hubs;
}
