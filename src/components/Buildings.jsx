import { Html } from "@react-three/drei";

function Beacon({ height, color }) {
  return (
    <mesh position={[0, height / 2 + 20, 0]}>
      <cylinderGeometry args={[0.32, 0.32, 44, 8]} />
      <meshBasicMaterial color={color} transparent opacity={0.22} depthWrite={false} />
    </mesh>
  );
}

function Building({ b }) {
  const { x, z, w, d, height, color, roof, beacon, sign } = b;
  return (
    <group position={[x, 0, z]}>
      {/* body */}
      <mesh position={[0, height / 2, 0]} castShadow receiveShadow>
        <boxGeometry args={[w, height, d]} />
        <meshStandardMaterial color={color} roughness={0.9} flatShading />
      </mesh>
      {/* roof slab */}
      <mesh position={[0, height + 0.4, 0]} castShadow>
        <boxGeometry args={[w + 0.7, 0.8, d + 0.7]} />
        <meshStandardMaterial color={roof} roughness={0.9} flatShading />
      </mesh>
      {/* door */}
      <mesh position={[0, 1.4, d / 2 + 0.03]}>
        <boxGeometry args={[1.6, 2.8, 0.15]} />
        <meshStandardMaterial color="#2c2119" roughness={1} />
      </mesh>
      {/* windows */}
      {[-1, 1].map((sx) => (
        <mesh key={sx} position={[sx * (w / 3.2), height * 0.62, d / 2 + 0.03]}>
          <boxGeometry args={[1.1, 1.1, 0.15]} />
          <meshStandardMaterial color="#cdeeff" emissive="#8fc6e6" emissiveIntensity={0.35} roughness={0.6} />
        </mesh>
      ))}
      <Beacon height={height} color={beacon} />
      {/* floating label */}
      <Html position={[0, height + 3.2, 0]} center distanceFactor={20} pointerEvents="none" zIndexRange={[10, 0]}>
        <div className="rw-sign">{sign}</div>
      </Html>
    </group>
  );
}

export default function Buildings({ buildings = [] }) {
  return (
    <group>
      {buildings.map((b) => (
        <Building key={b.id} b={b} />
      ))}
    </group>
  );
}
