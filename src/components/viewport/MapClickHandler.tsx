'use client';

import { useCallback } from 'react';
import { ThreeEvent } from '@react-three/fiber';
import { useCityStore } from '@/store/cityStore';
import { getBiome, WATER_LEVEL } from '@/engine/types';
import { getElevation } from '@/engine/terrain';

export function useMapClickHandler() {
  const heightMap = useCityStore((s) => s.heightMap);
  const waterLevel = useCityStore((s) => s.waterLevel);
  const hubs = useCityStore((s) => s.hubs);
  const roads = useCityStore((s) => s.roads);
  const setSelectedPoint = useCityStore((s) => s.setSelectedPoint);
  const setAIImageLoading = useCityStore((s) => s.setAIImageLoading);
  const setAIImageError = useCityStore((s) => s.setAIImageError);
  const setAIImage = useCityStore((s) => s.setAIImage);
  const setShowAIModal = useCityStore((s) => s.setShowAIModal);
  const addAIImageToHistory = useCityStore((s) => s.addAIImageToHistory);

  const handleClick = useCallback(
    async (e: ThreeEvent<MouseEvent>) => {
      if (!heightMap) return;
      e.stopPropagation();

      const point = e.point;
      const mapX = point.x + heightMap.width / 2;
      const mapZ = point.z + heightMap.height / 2;

      setSelectedPoint({ x: mapX, z: mapZ });

      const engineWaterLevel = waterLevel / 100;
      const elevation = getElevation(heightMap, mapX, mapZ);
      if (elevation < engineWaterLevel) return;

      const biome = getBiome(elevation, engineWaterLevel);
      const radius = 30;

      // Count nearby hubs and roads
      let hubCount = 0;
      for (const hub of hubs) {
        const dx = hub.x - mapX;
        const dz = hub.z - mapZ;
        if (Math.sqrt(dx * dx + dz * dz) < radius) hubCount++;
      }

      let hasRoads = false;
      for (const road of roads) {
        for (const p of road.path) {
          const dx = p.x - mapX;
          const dz = p.z - mapZ;
          if (Math.sqrt(dx * dx + dz * dz) < radius) {
            hasRoads = true;
            break;
          }
        }
        if (hasRoads) break;
      }

      // Check for nearby water
      let hasWater = false;
      for (let dz = -radius; dz <= radius; dz += 5) {
        for (let dx = -radius; dx <= radius; dx += 5) {
          if (getElevation(heightMap, mapX + dx, mapZ + dz) < engineWaterLevel) {
            hasWater = true;
            break;
          }
        }
        if (hasWater) break;
      }

      setAIImageError(null);
      setAIImageLoading(true);
      setShowAIModal(true);

      try {
        const res = await fetch('/api/generate-image', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            x: mapX,
            z: mapZ,
            radius,
            terrainData: {
              avgElevation: elevation,
              biome,
              hasWater,
              hasRoads,
              hubCount,
            },
          }),
        });

        const data = await res.json();
        if (!res.ok) throw new Error(data.error || 'Failed to generate image');
        setAIImage(data.imageUrl);
        const biomeLabels: Record<string, string> = {
          deep_water: 'Ocean Zone',
          shallow_water: 'Coastal Area',
          beach: 'Beach District',
          grass: 'Green District',
          forest: 'Forest Zone',
          rock: 'Highland Sec.',
          snow: 'Summit Area',
        };
        addAIImageToHistory({
          url: data.imageUrl,
          point: { x: mapX, z: mapZ },
          biome,
          label: biomeLabels[biome] || 'Unknown Zone',
        });
      } catch (err) {
        setAIImageError(err instanceof Error ? err.message : 'Unknown error');
      } finally {
        setAIImageLoading(false);
      }
    },
    [heightMap, waterLevel, hubs, roads, setSelectedPoint, setAIImageLoading, setAIImageError, setAIImage, setShowAIModal, addAIImageToHistory]
  );

  return handleClick;
}
