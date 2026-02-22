'use client';

import { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { ThreeEvent } from '@react-three/fiber';
import { HeightMap, getBiomeColor, TERRAIN_HEIGHT_SCALE } from '@/engine/types';

interface TerrainMeshProps {
  heightMap: HeightMap;
  waterLevel?: number;
  onClick?: (e: ThreeEvent<MouseEvent>) => void;
}

export default function TerrainMesh({ heightMap, waterLevel = 0.3, onClick }: TerrainMeshProps) {
  const meshRef = useRef<THREE.Mesh>(null);

  const geometry = useMemo(() => {
    const { width, height, data } = heightMap;
    const geo = new THREE.PlaneGeometry(width, height, width - 1, height - 1);
    geo.rotateX(-Math.PI / 2);

    const positions = geo.attributes.position;
    const colors = new Float32Array(positions.count * 3);

    for (let i = 0; i < positions.count; i++) {
      const x = Math.round(positions.getX(i) + width / 2);
      const z = Math.round(positions.getZ(i) + height / 2);
      const idx = z * width + x;
      const elevation = idx >= 0 && idx < data.length ? data[idx] : 0;

      // Displace Y
      positions.setY(i, elevation * TERRAIN_HEIGHT_SCALE);

      // Set vertex color
      const [r, g, b] = getBiomeColor(elevation, waterLevel);
      colors[i * 3] = r;
      colors[i * 3 + 1] = g;
      colors[i * 3 + 2] = b;
    }

    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    geo.computeVertexNormals();
    return geo;
  }, [heightMap, waterLevel]);

  return (
    <mesh ref={meshRef} geometry={geometry} receiveShadow onClick={onClick}>
      <meshStandardMaterial vertexColors flatShading />
    </mesh>
  );
}
