
"use client";

import { useState } from "react";

export const FLOOR_COUNT = 20;
export const FLOOR_HEIGHT = 1.1;

export type TowerId = "A" | "B";

export type FloorSelection = {
  tower: TowerId;
  floor: number;
};

type FloorProps = {
  level: number;
  selected: boolean;
  onSelect: () => void;
};

function Floor({
  level,
  selected,
  onSelect,
}: FloorProps) {
  const [hovered, setHovered] = useState(false);

  const active = selected || hovered;

  return (
    <group
      position={[0, level * FLOOR_HEIGHT, 0]}
      onClick={(event) => {
        event.stopPropagation();
        onSelect();
      }}
      onPointerOver={(event) => {
        event.stopPropagation();
        setHovered(true);
      }}
      onPointerOut={() => setHovered(false)}
    >
      {/* Main building structure */}
      <mesh
        position={[0, 0.5, 0]}
        castShadow
        receiveShadow
      >
        <boxGeometry args={[5, 1, 4]} />
        <meshStandardMaterial
          color={active ? "#d4af67" : "#cfc5b4"}
          roughness={0.55}
          emissive={active ? "#b58b36" : "#000000"}
          emissiveIntensity={active ? 0.2 : 0}
        />
      </mesh>

      {/* Concrete floor slab */}
      <mesh
        position={[0, 0.06, 0]}
        castShadow
        receiveShadow
      >
        <boxGeometry args={[5.6, 0.14, 4.6]} />
        <meshStandardMaterial
          color={active ? "#f1cf83" : "#eee5d4"}
        />
      </mesh>

      {/* Front and rear windows */}
      {[-1, 1].map((side) => (
        <group key={side}>
          {[-1.8, -0.6, 0.6, 1.8].map((x) => (
            <mesh
              key={x}
              position={[x, 0.57, side * 2.02]}
            >
              <boxGeometry args={[1.02, 0.78, 0.06]} />
              <meshStandardMaterial
                color={active ? "#f2d18a" : "#527e90"}
                metalness={0.3}
                roughness={0.22}
              />
            </mesh>
          ))}

          {/* Balcony slab */}
          <mesh
            position={[0, 0.12, side * 2.4]}
            castShadow
          >
            <boxGeometry args={[4.7, 0.13, 0.8]} />
            <meshStandardMaterial color="#e6d8bd" />
          </mesh>

          {/* Glass balcony railing */}
          <mesh position={[0, 0.38, side * 2.76]}>
            <boxGeometry args={[4.7, 0.4, 0.05]} />
            <meshStandardMaterial
              color="#a6c6cf"
              transparent
              opacity={0.55}
              depthWrite={false}
            />
          </mesh>

          {/* Champagne gold railing top */}
          <mesh position={[0, 0.6, side * 2.76]}>
            <boxGeometry args={[4.7, 0.045, 0.07]} />
            <meshStandardMaterial
              color="#c3a36c"
              metalness={0.5}
              roughness={0.3}
            />
          </mesh>
        </group>
      ))}

      {/* Left and right windows */}
      {[-1, 1].map((side) => (
        <group key={side}>
          {[-1.3, 0, 1.3].map((z) => (
            <mesh
              key={z}
              position={[side * 2.52, 0.57, z]}
            >
              <boxGeometry args={[0.06, 0.78, 1.1]} />
              <meshStandardMaterial
                color={active ? "#f2d18a" : "#527e90"}
                metalness={0.3}
                roughness={0.22}
              />
            </mesh>
          ))}
        </group>
      ))}

      {/* Balcony partitions */}
      {[-1, 1].map((side) => (
        <mesh
          key={side}
          position={[0, 0.5, side * 2.4]}
        >
          <boxGeometry args={[0.07, 0.8, 0.7]} />
          <meshStandardMaterial color="#e8dfce" />
        </mesh>
      ))}
    </group>
  );
}

type TowerProps = {
  id: TowerId;
  position: [number, number, number];
  selectedFloor: FloorSelection | null;
  onFloorSelect: (selection: FloorSelection) => void;
};

export default function Tower({
  id,
  position,
  selectedFloor,
  onFloorSelect,
}: TowerProps) {
  return (
    <group position={position}>
      {/* Generate residential floors */}
      {Array.from({ length: FLOOR_COUNT }, (_, index) => (
        <Floor
          key={index}
          level={index}
          selected={
            selectedFloor?.tower === id &&
            selectedFloor?.floor === index + 1
          }
          onSelect={() =>
            onFloorSelect({
              tower: id,
              floor: index + 1,
            })
          }
        />
      ))}

      {/* Rooftop slab */}
      <mesh position={[0, 22, 0]} castShadow>
        <boxGeometry args={[5.8, 0.25, 4.8]} />
        <meshStandardMaterial color="#e5dccb" />
      </mesh>

      {/* Premium rooftop structure */}
      <mesh position={[0, 22.65, 0]} castShadow>
        <boxGeometry args={[3.8, 1.1, 3]} />
        <meshStandardMaterial color="#c3ad88" />
      </mesh>

      {/* Rooftop decorative crown */}
      <mesh position={[0, 23.25, 0]} castShadow>
        <boxGeometry args={[4.2, 0.15, 3.4]} />
        <meshStandardMaterial
          color="#d4b77c"
          metalness={0.4}
          roughness={0.35}
        />
      </mesh>

      {/* Rooftop garden */}
      <mesh position={[0, 22.16, 1.9]}>
        <boxGeometry args={[4.8, 0.08, 0.65]} />
        <meshStandardMaterial color="#647d50" />
      </mesh>
    </group>
  );
}
