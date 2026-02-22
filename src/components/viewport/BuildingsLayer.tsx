'use client';

import { useMemo } from 'react';
import { useCityStore } from '@/store/cityStore';
import { TERRAIN_HEIGHT_SCALE } from '@/engine/types';
import { getElevation } from '@/engine/terrain';

function seededRng(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807 + 0) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

interface Building {
  x: number;
  y: number;
  z: number;
  width: number;
  height: number;
  depth: number;
  color: string;
}

export default function BuildingsLayer() {
  const heightMap = useCityStore((s) => s.heightMap);
  const hubs = useCityStore((s) => s.hubs);
  const layers = useCityStore((s) => s.infrastructureLayers);

  const buildings = useMemo(() => {
    if (!heightMap) return [];
    const offset = heightMap.width / 2;
    const result: Building[] = [];

    hubs.forEach((hub, hubIdx) => {
      const rng = seededRng(hubIdx * 1000 + 7);

      // Residential: ~10 small colored boxes near hub center
      if (layers.residential) {
        for (let i = 0; i < 10; i++) {
          const angle = rng() * Math.PI * 2;
          const dist = 3 + rng() * 10;
          const bx = hub.x + Math.cos(angle) * dist;
          const bz = hub.z + Math.sin(angle) * dist;
          const elev = getElevation(heightMap, bx, bz);
          const h = 1 + rng() * 3;
          const colors = ['#5b8fa8', '#6ba3b8', '#4a7a91', '#7cb8cc', '#3d6b80'];
          result.push({
            x: bx - offset,
            y: elev * TERRAIN_HEIGHT_SCALE + h / 2,
            z: bz - offset,
            width: 1 + rng() * 1.5,
            height: h,
            depth: 1 + rng() * 1.5,
            color: colors[Math.floor(rng() * colors.length)],
          });
        }
      }

      // Industrial: ~4 larger boxes further out
      if (layers.industrial) {
        for (let i = 0; i < 4; i++) {
          const angle = rng() * Math.PI * 2;
          const dist = 12 + rng() * 8;
          const bx = hub.x + Math.cos(angle) * dist;
          const bz = hub.z + Math.sin(angle) * dist;
          const elev = getElevation(heightMap, bx, bz);
          const h = 2 + rng() * 4;
          result.push({
            x: bx - offset,
            y: elev * TERRAIN_HEIGHT_SCALE + h / 2,
            z: bz - offset,
            width: 2 + rng() * 3,
            height: h,
            depth: 2 + rng() * 3,
            color: '#8b7355',
          });
        }
      }

      // Green spaces: ~3 flat green planes
      if (layers.greenSpaces) {
        for (let i = 0; i < 3; i++) {
          const angle = rng() * Math.PI * 2;
          const dist = 5 + rng() * 12;
          const bx = hub.x + Math.cos(angle) * dist;
          const bz = hub.z + Math.sin(angle) * dist;
          const elev = getElevation(heightMap, bx, bz);
          result.push({
            x: bx - offset,
            y: elev * TERRAIN_HEIGHT_SCALE + 0.15,
            z: bz - offset,
            width: 3 + rng() * 4,
            height: 0.3,
            depth: 3 + rng() * 4,
            color: '#2d8a4e',
          });
        }
      }
    });

    return result;
  }, [heightMap, hubs, layers]);

  if (buildings.length === 0) return null;

  return (
    <group>
      {buildings.map((b, i) => (
        <mesh key={i} position={[b.x, b.y, b.z]} castShadow>
          <boxGeometry args={[b.width, b.height, b.depth]} />
          <meshStandardMaterial color={b.color} />
        </mesh>
      ))}
    </group>
  );
}
