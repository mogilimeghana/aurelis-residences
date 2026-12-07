
"use client";

import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";

import Landscape from "./Landscape";
import Tower, { type FloorSelection } from "./Tower";

type BuildingSceneProps = {
  selectedFloor: FloorSelection | null;
  onFloorSelect: (selection: FloorSelection) => void;
};

export default function BuildingScene({
  selectedFloor,
  onFloorSelect,
}: BuildingSceneProps) {
  return (
    <Canvas
      shadows
      camera={{
        position: [38, 29, 45],
        fov: 45,
      }}
      dpr={[1, 1.5]}
    >
      <color attach="background" args={["#b7c9d3"]} />

      <ambientLight intensity={1.5} />

      <directionalLight
        position={[15, 30, 20]}
        intensity={2.5}
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
        shadow-camera-left={-20}
        shadow-camera-right={20}
        shadow-camera-top={30}
        shadow-camera-bottom={-20}
        shadow-camera-far={100}
        shadow-normalBias={0.02}
      />

      <Landscape />

      <Tower
        id="A"
        position={[-4.5, 0.4, 0]}
        selectedFloor={selectedFloor}
        onFloorSelect={onFloorSelect}
      />

      <Tower
        id="B"
        position={[4.5, 0.4, 0]}
        selectedFloor={selectedFloor}
        onFloorSelect={onFloorSelect}
      />

      <OrbitControls
        target={[0, 10, 0]}
        enableDamping
        dampingFactor={0.05}
        enablePan={false}
        minDistance={15}
        maxDistance={90}
        maxPolarAngle={Math.PI / 2.05}
      />
    </Canvas>
  );
}
