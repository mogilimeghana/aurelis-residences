
"use client";

import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";

const FLOOR_COUNT = 20;
const FLOOR_HEIGHT = 1.1;

function Floor({ level }: { level: number }) {
  return (
    <group position={[0, level * FLOOR_HEIGHT, 0]}>

      {/* Main glass structure */}
      <mesh position={[0, 0.5, 0]}>
        <boxGeometry args={[5, 1, 4]} />
        <meshStandardMaterial
          color="#557783"
          metalness={0.45}
          roughness={0.25}
        />
      </mesh>

      {/* Concrete floor slab */}
      <mesh position={[0, 0.05, 0]}>
        <boxGeometry args={[5.5, 0.15, 4.5]} />
        <meshStandardMaterial color="#e5dccb" />
      </mesh>

      {/* Front balcony */}
      <mesh position={[0, 0.12, 2.4]}>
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
        <mesh key={x} position={[x, 0.55, 2.04]}>
          <boxGeometry args={[0.12, 1.1, 0.15]} />
          <meshStandardMaterial color="#e8dfce" />
        </mesh>
      ))}

    </group>
  );
}

function Tower({ position }: {
  position: [number, number, number];
}) {
  return (
    <group position={position}>

      {/* Generate 20 floors */}
      {Array.from({ length: FLOOR_COUNT }, (_, index) => (
        <Floor key={index} level={index} />
      ))}

      {/* Rooftop slab */}
      <mesh position={[0, 22, 0]}>
        <boxGeometry args={[5.6, 0.3, 4.6]} />
        <meshStandardMaterial color="#e5dccb" />
      </mesh>

      {/* Rooftop structure */}
      <mesh position={[0, 22.7, 0]}>
        <boxGeometry args={[3.5, 1.2, 2.8]} />
        <meshStandardMaterial color="#c3ad88" />
      </mesh>

    </group>
  );
}

function Ground() {
  return (
    <group>

      {/* Landscape base */}
      <mesh position={[0, -0.5, 0]}>
        <boxGeometry args={[24, 1, 18]} />
        <meshStandardMaterial color="#65785c" />
      </mesh>

      {/* Building podium */}
      <mesh position={[0, 0.2, 0]}>
        <boxGeometry args={[17, 0.4, 9]} />
        <meshStandardMaterial color="#bdb5a5" />
      </mesh>

    </group>
  );
}

export default function BuildingScene() {
  return (
    <Canvas
      camera={{
        position: [32, 25, 38],
        fov: 45,
      }}
      dpr={[1, 1.5]}
    >
      <color attach="background" args={["#b7c9d3"]} />

      <ambientLight intensity={1.5} />

      <directionalLight
        position={[15, 30, 20]}
        intensity={2.5}
      />

      <Ground />

      <Tower position={[-4.5, 0.4, 0]} />
      <Tower position={[4.5, 0.4, 0]} />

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
