'use client';

import { useRef, useEffect } from 'react';
import { Canvas, useThree } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import { useCityStore } from '@/store/cityStore';
import TerrainMesh from './TerrainMesh';
import CityHubs from './CityHubs';
import RoadNetwork from './RoadNetwork';
import BuildingsLayer from './BuildingsLayer';
import TrafficLayer from './TrafficLayer';
import { useMapClickHandler } from './MapClickHandler';
import * as THREE from 'three';

function CameraCapture() {
  const { camera } = useThree();
  const setCameraRef = useCityStore((s) => s.setCameraRef);
  useEffect(() => {
    setCameraRef(camera as THREE.PerspectiveCamera);
    return () => setCameraRef(null);
  }, [camera, setCameraRef]);
  return null;
}

function ControlsCapture() {
  const controlsRef = useRef<any>(null);
  const setControlsRef = useCityStore((s) => s.setControlsRef);

  useEffect(() => {
    if (controlsRef.current) {
      setControlsRef(controlsRef.current);
    }
    return () => setControlsRef(null);
  }, [setControlsRef]);

  return (
    <OrbitControls
      ref={controlsRef}
      enableDamping
      dampingFactor={0.1}
      maxPolarAngle={Math.PI / 2.1}
      minDistance={20}
      maxDistance={500}
    />
  );
}

function Scene() {
  const heightMap = useCityStore((s) => s.heightMap);
  const hubs = useCityStore((s) => s.hubs);
  const roads = useCityStore((s) => s.roads);
  const waterLevel = useCityStore((s) => s.waterLevel);
  const handleClick = useMapClickHandler();

  const engineWaterLevel = waterLevel / 100;

  return (
    <>
      <CameraCapture />
      <color attach="background" args={['#101e23']} />
      <ambientLight intensity={0.4} />
      <directionalLight
        position={[100, 80, 50]}
        intensity={1.2}
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        shadow-camera-far={500}
        shadow-camera-left={-200}
        shadow-camera-right={200}
        shadow-camera-top={200}
        shadow-camera-bottom={-200}
      />
      <hemisphereLight args={['#87ceeb', '#362907', 0.3]} />

      {heightMap && (
        <>
          <TerrainMesh heightMap={heightMap} waterLevel={engineWaterLevel} onClick={handleClick} />
          <CityHubs hubs={hubs} mapSize={heightMap.width} />
          <RoadNetwork roads={roads} mapSize={heightMap.width} />
          <BuildingsLayer />
          <TrafficLayer />
        </>
      )}

      <ControlsCapture />
    </>
  );
}

export default function Viewport() {
  return (
    <div className="w-full h-full">
      <Canvas
        camera={{ position: [150, 120, 150], fov: 50, near: 1, far: 2000 }}
        shadows
      >
        <Scene />
      </Canvas>
    </div>
  );
}
