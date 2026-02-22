'use client';

import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useCityStore } from '@/store/cityStore';
import { TERRAIN_HEIGHT_SCALE } from '@/engine/types';

const MAX_DOTS = 200;
const dummy = new THREE.Object3D();

export default function TrafficLayer() {
  const meshRef = useRef<THREE.InstancedMesh>(null);
  const roads = useCityStore((s) => s.roads);
  const trafficDensity = useCityStore((s) => s.trafficDensity);
  const heightMap = useCityStore((s) => s.heightMap);

  // Pre-compute dot assignments: which road, offset along it
  const dotAssignments = useMemo(() => {
    if (!heightMap || roads.length === 0 || trafficDensity === 0) return [];
    const offset = heightMap.width / 2;
    const assignments: { roadIdx: number; pathPoints: THREE.Vector3[]; phase: number }[] = [];

    for (let ri = 0; ri < roads.length; ri++) {
      const road = roads[ri];
      if (road.path.length < 2) continue;

      const points = road.path.map(
        (p) => new THREE.Vector3(p.x - offset, p.y * TERRAIN_HEIGHT_SCALE + 1, p.z - offset)
      );

      const dotsPerRoad = Math.max(1, Math.min(5, Math.floor(trafficDensity / 20)));
      for (let d = 0; d < dotsPerRoad; d++) {
        if (assignments.length >= MAX_DOTS) break;
        assignments.push({
          roadIdx: ri,
          pathPoints: points,
          phase: d / dotsPerRoad,
        });
      }
      if (assignments.length >= MAX_DOTS) break;
    }

    return assignments;
  }, [roads, trafficDensity, heightMap]);

  useFrame(({ clock }) => {
    if (!meshRef.current || dotAssignments.length === 0) return;

    const time = clock.getElapsedTime();

    for (let i = 0; i < dotAssignments.length; i++) {
      const { pathPoints, phase } = dotAssignments[i];
      const segCount = pathPoints.length - 1;

      // Progress along path (loop)
      const t = ((time * 0.15 + phase) % 1);
      const segF = t * segCount;
      const segIdx = Math.min(Math.floor(segF), segCount - 1);
      const segT = segF - segIdx;

      const p0 = pathPoints[segIdx];
      const p1 = pathPoints[segIdx + 1];

      dummy.position.lerpVectors(p0, p1, segT);
      dummy.scale.setScalar(0.6);
      dummy.updateMatrix();
      meshRef.current.setMatrixAt(i, dummy.matrix);
    }

    // Hide unused instances
    for (let i = dotAssignments.length; i < MAX_DOTS; i++) {
      dummy.position.set(0, -1000, 0);
      dummy.scale.setScalar(0);
      dummy.updateMatrix();
      meshRef.current.setMatrixAt(i, dummy.matrix);
    }

    meshRef.current.instanceMatrix.needsUpdate = true;
  });

  if (!heightMap || roads.length === 0 || trafficDensity === 0) return null;

  return (
    <instancedMesh ref={meshRef} args={[undefined, undefined, MAX_DOTS]}>
      <sphereGeometry args={[0.5, 6, 6]} />
      <meshStandardMaterial
        color="#f5c542"
        emissive="#f5c542"
        emissiveIntensity={0.6}
      />
    </instancedMesh>
  );
}
