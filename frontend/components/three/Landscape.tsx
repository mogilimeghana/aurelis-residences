
function Tree({
  position,
}: {
  position: [number, number, number];
}) {
  return (
    <group position={position}>
      {/* Tree trunk */}
      <mesh position={[0, 0.65, 0]} castShadow>
        <cylinderGeometry args={[0.09, 0.14, 1.3, 8]} />
        <meshStandardMaterial color="#72523b" />
      </mesh>

      {/* Lower foliage */}
      <mesh position={[0, 1.65, 0]} castShadow>
        <sphereGeometry args={[0.7, 12, 12]} />
        <meshStandardMaterial color="#426447" />
      </mesh>

      {/* Upper foliage */}
      <mesh position={[0, 2.15, 0]} castShadow>
        <sphereGeometry args={[0.5, 12, 12]} />
        <meshStandardMaterial color="#587b50" />
      </mesh>
    </group>
  );
}

export default function Landscape() {
  const trees: [number, number, number][] = [
    [-10, 0, -6],
    [-10, 0, -2],
    [-10, 0, 2],
    [-10, 0, 6],
    [10, 0, -6],
    [10, 0, -2],
    [10, 0, 2],
    [10, 0, 6],
    [-6, 0, -7],
    [0, 0, -7],
    [6, 0, -7],
  ];

  return (
    <group>
      {/* Main landscape base */}
      <mesh position={[0, -0.5, 0]} receiveShadow>
        <boxGeometry args={[24, 1, 18]} />
        <meshStandardMaterial color="#788b65" />
      </mesh>

      {/* Building podium */}
      <mesh position={[0, 0.2, 0]} receiveShadow>
        <boxGeometry args={[17, 0.4, 9]} />
        <meshStandardMaterial color="#d6cbb8" />
      </mesh>

      {/* Swimming pool deck */}
      <mesh position={[0, 0.08, 6.5]} receiveShadow>
        <boxGeometry args={[9, 0.16, 3.8]} />
        <meshStandardMaterial color="#e3d5bb" />
      </mesh>

      {/* Swimming pool */}
      <mesh position={[0, 0.18, 6.5]}>
        <boxGeometry args={[7.8, 0.06, 2.6]} />
        <meshStandardMaterial
          color="#38a9c4"
          metalness={0.25}
          roughness={0.15}
        />
      </mesh>

      {/* Left pathway */}
      <mesh position={[-8.5, 0.04, 0]} receiveShadow>
        <boxGeometry args={[1.2, 0.08, 15]} />
        <meshStandardMaterial color="#c5b9a3" />
      </mesh>

      {/* Right pathway */}
      <mesh position={[8.5, 0.04, 0]} receiveShadow>
        <boxGeometry args={[1.2, 0.08, 15]} />
        <meshStandardMaterial color="#c5b9a3" />
      </mesh>

      {/* Trees */}
      {trees.map((position, index) => (
        <Tree key={index} position={position} />
      ))}
    </group>
  );
}
