export interface HeightMap {
  width: number;
  height: number;
  data: Float32Array;
}

export interface Hub {
  id: string;
  x: number;
  z: number;
  elevation: number;
  score: number;
}

export interface RoadSegment {
  from: Hub;
  to: Hub;
  path: { x: number; z: number; y: number }[];
}

export interface TerrainConfig {
  size: number;
  seed: number;
  octaves: number;
  persistence: number;
  lacunarity: number;
  scale: number;
}

export interface CityConfig {
  hubCount: number;
  minHubSpacing: number;
}

export const DEFAULT_TERRAIN_CONFIG: TerrainConfig = {
  size: 256,
  seed: 42,
  octaves: 6,
  persistence: 0.5,
  lacunarity: 2.0,
  scale: 200,
};

export const DEFAULT_CITY_CONFIG: CityConfig = {
  hubCount: 6,
  minHubSpacing: 30,
};

export type Biome = 'deep_water' | 'shallow_water' | 'beach' | 'grass' | 'forest' | 'rock' | 'snow';

export function getBiome(elevation: number, waterLevel: number = WATER_LEVEL): Biome {
  if (elevation < waterLevel * 0.67) return 'deep_water';
  if (elevation < waterLevel) return 'shallow_water';
  if (elevation < waterLevel + 0.05) return 'beach';
  if (elevation < 0.55) return 'grass';
  if (elevation < 0.7) return 'forest';
  if (elevation < 0.85) return 'rock';
  return 'snow';
}

export function getBiomeColor(elevation: number, waterLevel: number = WATER_LEVEL): [number, number, number] {
  if (elevation < waterLevel * 0.67) return [0.05, 0.1, 0.4];     // deep water
  if (elevation < waterLevel) return [0.1, 0.3, 0.6];              // shallow water
  if (elevation < waterLevel + 0.05) return [0.76, 0.7, 0.5];     // beach/sand
  if (elevation < 0.55) return [0.2, 0.55, 0.15];                  // grass
  if (elevation < 0.7) return [0.1, 0.38, 0.08];                   // forest
  if (elevation < 0.85) return [0.45, 0.4, 0.35];                  // rock
  return [0.9, 0.9, 0.95];                                          // snow
}

export const WATER_LEVEL = 0.3;
export const TERRAIN_HEIGHT_SCALE = 30;
