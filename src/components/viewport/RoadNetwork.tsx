'use client';

import { useMemo } from 'react';
import * as THREE from 'three';
import { RoadSegment, TERRAIN_HEIGHT_SCALE } from '@/engine/types';

interface RoadNetworkProps {
  roads: RoadSegment[];
  mapSize: number;
}

export default function RoadNetwork({ roads, mapSize }: RoadNetworkProps) {
  const offset = mapSize / 2;

  const roadGeometries = useMemo(() => {
    return roads.map((road) => {
      const points = road.path.map(
        (p) =>
          new THREE.Vector3(
            p.x - offset,
            p.y * TERRAIN_HEIGHT_SCALE + 0.5,
            p.z - offset
          )
      );

      if (points.length < 2) return null;

      const curve = new THREE.CatmullRomCurve3(points, false, 'centripetal', 0.5);
      const tubeGeo = new THREE.TubeGeometry(curve, Math.max(points.length * 2, 10), 0.6, 6, false);
      return tubeGeo;
    });
  }, [roads, offset]);

  return (
    <group>
      {roadGeometries.map(
        (geo, i) =>
          geo && (
            <mesh key={i} geometry={geo}>
              <meshStandardMaterial color="#2c3e50" roughness={0.9} />
            </mesh>
          )
      )}
    </group>
  );
}
