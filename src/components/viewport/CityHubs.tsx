'use client';

import { Hub, TERRAIN_HEIGHT_SCALE } from '@/engine/types';

interface CityHubsProps {
  hubs: Hub[];
  mapSize: number;
}

export default function CityHubs({ hubs, mapSize }: CityHubsProps) {
  const offset = mapSize / 2;

  return (
    <group>
      {hubs.map((hub) => (
        <group
          key={hub.id}
          position={[
            hub.x - offset,
            hub.elevation * TERRAIN_HEIGHT_SCALE + 1.5,
            hub.z - offset,
          ]}
        >
          {/* Base cylinder */}
          <mesh castShadow>
            <cylinderGeometry args={[1.5, 2, 3, 8]} />
            <meshStandardMaterial color="#e74c3c" />
          </mesh>
          {/* Top sphere */}
          <mesh position={[0, 2.5, 0]} castShadow>
            <sphereGeometry args={[1, 8, 8]} />
            <meshStandardMaterial color="#f39c12" emissive="#f39c12" emissiveIntensity={0.3} />
          </mesh>
        </group>
      ))}
    </group>
  );
}
