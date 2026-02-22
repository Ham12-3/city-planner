import { createNoise2D } from 'simplex-noise';
import { HeightMap, TerrainConfig, DEFAULT_TERRAIN_CONFIG } from './types';

function seededRandom(seed: number): () => number {
  let s = seed;
  return () => {
    s = (s * 16807 + 0) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

export function generateHeightMap(config: Partial<TerrainConfig> = {}): HeightMap {
  const cfg = { ...DEFAULT_TERRAIN_CONFIG, ...config };
  const { size, seed, octaves, persistence, lacunarity, scale } = cfg;

  const rng = seededRandom(seed);
  const noise2D = createNoise2D(rng);

  const data = new Float32Array(size * size);
  const cx = size / 2;
  const cz = size / 2;
  const maxDist = Math.sqrt(cx * cx + cz * cz);

  for (let z = 0; z < size; z++) {
    for (let x = 0; x < size; x++) {
      let amplitude = 1;
      let frequency = 1;
      let noiseVal = 0;
      let maxAmplitude = 0;

      for (let o = 0; o < octaves; o++) {
        const sx = (x / scale) * frequency;
        const sz = (z / scale) * frequency;
        noiseVal += noise2D(sx, sz) * amplitude;
        maxAmplitude += amplitude;
        amplitude *= persistence;
        frequency *= lacunarity;
      }

      // Normalize to 0..1
      noiseVal = (noiseVal / maxAmplitude + 1) / 2;

      // Island mask — radial falloff to create shorelines
      const dx = x - cx;
      const dz = z - cz;
      const dist = Math.sqrt(dx * dx + dz * dz) / maxDist;
      const falloff = 1 - Math.pow(dist * 1.4, 2.5);
      noiseVal = Math.max(0, Math.min(1, noiseVal * Math.max(0, falloff)));

      data[z * size + x] = noiseVal;
    }
  }

  return { width: size, height: size, data };
}

export function getElevation(heightMap: HeightMap, x: number, z: number): number {
  const ix = Math.floor(x);
  const iz = Math.floor(z);
  if (ix < 0 || ix >= heightMap.width || iz < 0 || iz >= heightMap.height) return 0;
  return heightMap.data[iz * heightMap.width + ix];
}

export function getGradient(heightMap: HeightMap, x: number, z: number, radius: number = 1): number {
  const h = getElevation(heightMap, x, z);
  let maxDiff = 0;
  for (let dz = -radius; dz <= radius; dz++) {
    for (let dx = -radius; dx <= radius; dx++) {
      if (dx === 0 && dz === 0) continue;
      const nh = getElevation(heightMap, x + dx, z + dz);
      maxDiff = Math.max(maxDiff, Math.abs(nh - h));
    }
  }
  return maxDiff;
}
