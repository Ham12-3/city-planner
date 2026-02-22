import { create } from 'zustand';
import * as THREE from 'three';
import {
  HeightMap,
  Hub,
  RoadSegment,
  TerrainConfig,
  CityConfig,
  DEFAULT_TERRAIN_CONFIG,
  DEFAULT_CITY_CONFIG,
} from '../engine/types';
import { generateHeightMap } from '../engine/terrain';
import { placeHubs } from '../engine/infrastructure';
import { buildRoadNetwork } from '../engine/roads';

export interface AIImage {
  id: string;
  url: string;
  point: { x: number; z: number };
  biome: string;
  timestamp: number;
  label: string;
}

export interface InfrastructureLayers {
  residential: boolean;
  industrial: boolean;
  greenSpaces: boolean;
}

interface CityState {
  // Data
  heightMap: HeightMap | null;
  hubs: Hub[];
  roads: RoadSegment[];

  // Config
  terrainConfig: TerrainConfig;
  cityConfig: CityConfig;

  // UI controls
  roughness: number;
  waterLevel: number;
  erosionEnabled: boolean;
  infrastructureLayers: InfrastructureLayers;
  trafficDensity: number;

  // UI state
  isGenerating: boolean;
  generateTime: number | null;
  selectedPoint: { x: number; z: number } | null;
  aiImageUrl: string | null;
  aiImageLoading: boolean;
  aiImageError: string | null;
  showAIModal: boolean;
  aiImageHistory: AIImage[];

  // Camera refs
  cameraRef: THREE.PerspectiveCamera | null;
  controlsRef: any | null;

  // Actions
  setTerrainConfig: (config: Partial<TerrainConfig>) => void;
  setCityConfig: (config: Partial<CityConfig>) => void;
  setRoughness: (v: number) => void;
  setWaterLevel: (v: number) => void;
  setErosionEnabled: (v: boolean) => void;
  setInfrastructureLayer: (layer: keyof InfrastructureLayers, v: boolean) => void;
  setTrafficDensity: (v: number) => void;
  generate: () => void;
  setSelectedPoint: (point: { x: number; z: number } | null) => void;
  setAIImage: (url: string | null) => void;
  setAIImageLoading: (loading: boolean) => void;
  setAIImageError: (error: string | null) => void;
  setShowAIModal: (show: boolean) => void;
  addAIImageToHistory: (image: Omit<AIImage, 'id' | 'timestamp'>) => void;
  setCameraRef: (cam: THREE.PerspectiveCamera | null) => void;
  setControlsRef: (ctrl: any | null) => void;
  zoomIn: () => void;
  zoomOut: () => void;
  resetView: () => void;
}

export const useCityStore = create<CityState>((set, get) => ({
  heightMap: null,
  hubs: [],
  roads: [],
  terrainConfig: DEFAULT_TERRAIN_CONFIG,
  cityConfig: DEFAULT_CITY_CONFIG,

  roughness: 45,
  waterLevel: 72,
  erosionEnabled: true,
  infrastructureLayers: { residential: true, industrial: false, greenSpaces: true },
  trafficDensity: 75,

  isGenerating: false,
  generateTime: null,
  selectedPoint: null,
  aiImageUrl: null,
  aiImageLoading: false,
  aiImageError: null,
  showAIModal: false,
  aiImageHistory: [],

  cameraRef: null,
  controlsRef: null,

  setTerrainConfig: (config) =>
    set((state) => ({ terrainConfig: { ...state.terrainConfig, ...config } })),

  setCityConfig: (config) =>
    set((state) => ({ cityConfig: { ...state.cityConfig, ...config } })),

  setRoughness: (roughness) =>
    set((state) => ({
      roughness,
      terrainConfig: { ...state.terrainConfig, persistence: roughness / 100 },
    })),

  setWaterLevel: (waterLevel) => set({ waterLevel }),

  setErosionEnabled: (erosionEnabled) => set({ erosionEnabled }),

  setInfrastructureLayer: (layer, value) =>
    set((state) => ({
      infrastructureLayers: { ...state.infrastructureLayers, [layer]: value },
    })),

  setTrafficDensity: (trafficDensity) => set({ trafficDensity }),

  generate: () => {
    set({ isGenerating: true });
    const startTime = performance.now();
    setTimeout(() => {
      const { terrainConfig, cityConfig, waterLevel } = get();
      const engineWaterLevel = waterLevel / 100;
      const heightMap = generateHeightMap(terrainConfig);
      const hubs = placeHubs(heightMap, cityConfig, engineWaterLevel);
      const roads = buildRoadNetwork(hubs, heightMap, engineWaterLevel);
      const generateTime = Math.round((performance.now() - startTime) / 100) / 10;
      set({ heightMap, hubs, roads, isGenerating: false, generateTime });
    }, 50);
  },

  setSelectedPoint: (point) => set({ selectedPoint: point }),
  setAIImage: (url) => set({ aiImageUrl: url }),
  setAIImageLoading: (loading) => set({ aiImageLoading: loading }),
  setAIImageError: (error) => set({ aiImageError: error }),
  setShowAIModal: (show) => set({ showAIModal: show }),

  addAIImageToHistory: (image) =>
    set((state) => ({
      aiImageHistory: [
        {
          ...image,
          id: `ai-${Date.now()}`,
          timestamp: Date.now(),
        },
        ...state.aiImageHistory,
      ].slice(0, 12),
    })),

  setCameraRef: (cam) => set({ cameraRef: cam }),
  setControlsRef: (ctrl) => set({ controlsRef: ctrl }),

  zoomIn: () => {
    const { cameraRef, controlsRef } = get();
    if (!cameraRef || !controlsRef) return;
    const dir = new THREE.Vector3();
    cameraRef.getWorldDirection(dir);
    cameraRef.position.addScaledVector(dir, 20);
    controlsRef.update();
  },

  zoomOut: () => {
    const { cameraRef, controlsRef } = get();
    if (!cameraRef || !controlsRef) return;
    const dir = new THREE.Vector3();
    cameraRef.getWorldDirection(dir);
    cameraRef.position.addScaledVector(dir, -20);
    controlsRef.update();
  },

  resetView: () => {
    const { cameraRef, controlsRef } = get();
    if (!cameraRef || !controlsRef) return;
    cameraRef.position.set(150, 120, 150);
    controlsRef.target.set(0, 0, 0);
    controlsRef.update();
  },
}));
