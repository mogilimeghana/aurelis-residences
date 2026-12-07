
"use client";

import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import Landscape from "./Landscape";

const FLOOR_COUNT = 20;
const FLOOR_HEIGHT = 1.1;

function Floor({ level }: { level: number }) {
  return (
    <group position={[0, level * FLOOR_HEIGHT, 0]}>

      {/* Main glass structure */}
      <mesh position={[0, 0.5, 0]} castShadow receiveShadow>
        <boxGeometry args={[5, 1, 4]} />
        <meshStandardMaterial
          color="#557783"
          metalness={0.45}
          roughness={0.25}
        />
      </mesh>

      {/* Concrete floor slab */}
      <mesh position={[0, 0.05, 0]} castShadow receiveShadow>
        <boxGeometry args={[5.5, 0.15, 4.5]} />
        <meshStandardMaterial color="#e5dccb" />
      </mesh>

      {/* Front balcony */}
      <mesh position={[0, 0.12, 2.4]} castShadow receiveShadow>
        <boxGeometry args={[4.6, 0.15, 0.8]} />
        <meshStandardMaterial color="#d8c7a5" />
      </mesh>

      {/* Balcony railing */}
      <mesh position={[0, 0.38, 2.75]}>
        <boxGeometry args={[4.6, 0.4, 0.06]} />
        <meshStandardMaterial
          color="#9dbbc5"
          transparent
          opacity={0.65}
        />
      </mesh>

      {/* Vertical facade columns */}
      {[-2.4, -0.8, 0.8, 2.4].map((x) => (
        <mesh
          key={x}
          position={[x, 0.55, 2.04]}
          castShadow
        >
          <boxGeometry args={[0.12, 1.1, 0.15]} />
          <meshStandardMaterial color="#e8dfce" />
        </mesh>
      ))}

    </group>
  );
}

function Tower({
  position,
}: {
  position: [number, number, number];
}) {
  return (
    <group position={position}>

      {/* Generate 20 floors */}
      {Array.from({ length: FLOOR_COUNT }, (_, index) => (
        <Floor key={index} level={index} />
      ))}

      {/* Rooftop slab */}
      <mesh position={[0, 22, 0]} castShadow receiveShadow>
        <boxGeometry args={[5.6, 0.3, 4.6]} />
        <meshStandardMaterial color="#e5dccb" />
      </mesh>

      {/* Rooftop structure */}
      <mesh position={[0, 22.7, 0]} castShadow receiveShadow>
        <boxGeometry args={[3.5, 1.2, 2.8]} />
        <meshStandardMaterial color="#c3ad88" />
      </mesh>

    </group>
  );
}

export default function BuildingScene() {
  return (
    <Canvas
      shadows
      camera={{
        position: [32, 25, 38],
        fov: 45,
      }}
      dpr={[1, 1.5]}
    >
      {/* Scene background */}
      <color attach="background" args={["#b7c9d3"]} />

      {/* General environmental lighting */}
      <ambientLight intensity={1.5} />

      {/* Sunlight and shadows */}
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

      {/* Landscaping, trees and swimming pool */}
      <Landscape />

      {/* Residential towers */}
      <Tower position={[-4.5, 0.4, 0]} />
      <Tower position={[4.5, 0.4, 0]} />

      {/* Interactive camera controls */}
      <OrbitControls
        target={[0, 11, 0]}
        enableDamping
        dampingFactor={0.05}
        enablePan={false}
        minDistance={15}
        maxDistance={80}
        maxPolarAngle={Math.PI / 2.05}
      />
    </Canvas>
  );
}
