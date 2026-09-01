import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Float, Text, Billboard, Sparkles, Edges } from "@react-three/drei";
import * as THREE from "three";
import { content } from "../content.js";
import { playerState } from "../state.js";

const CYAN = "#7dd3fc";
const FONT = `${import.meta.env.BASE_URL}fonts/Orbitron-700.woff`;

/* A small glowing holographic label (cyan text + border on a transparent chip). */
function chipTexture(label) {
  const c = document.createElement("canvas");
  c.width = 320; c.height = 96;
  const g = c.getContext("2d");
  g.clearRect(0, 0, c.width, c.height);
  g.fillStyle = "rgba(18,40,60,0.35)";
  g.strokeStyle = "rgba(125,211,252,0.9)";
  g.lineWidth = 4;
  const r = 16;
  g.beginPath();
  g.moveTo(10 + r, 10); g.arcTo(310, 10, 310, 86, r); g.arcTo(310, 86, 10, 86, r);
  g.arcTo(10, 86, 10, 10, r); g.arcTo(10, 10, 310, 10, r); g.closePath();
  g.fill(); g.stroke();
  g.fillStyle = "#dff3ff";
  g.textAlign = "center"; g.textBaseline = "middle";
  let fs = 42;
  do { g.font = `700 ${fs}px Orbitron, system-ui, sans-serif`; fs -= 2; }
  while (fs > 20 && g.measureText(label).width > 288);
  g.fillText(label, 160, 52);
  const t = new THREE.CanvasTexture(c);
  t.anisotropy = 4;
  return t;
}

/* Holographic stat-chips that orbit the core. */
function StatChips({ items, radius = 2.4, y = 0 }) {
  const group = useRef();
  const textures = useMemo(() => items.map((l) => chipTexture(l)), [items]);
  useFrame((state) => {
    const t = state.clock.elapsedTime;
    const g = group.current;
    if (!g || !g.visible) return;
    for (let i = 0; i < g.children.length; i++) {
      const a = (i / g.children.length) * Math.PI * 2 + t * 0.35;
      const child = g.children[i];
      child.position.set(Math.cos(a) * radius, y + Math.sin(t * 1.2 + i) * 0.15, Math.sin(a) * radius);
    }
  });
  return (
    <group ref={group}>
      {textures.map((tex, i) => (
        <Billboard key={i}>
          <mesh>
            <planeGeometry args={[1.9, 0.57]} />
            <meshBasicMaterial map={tex} transparent depthWrite={false} toneMapped={false} />
          </mesh>
        </Billboard>
      ))}
    </group>
  );
}

/* The dark room liner that turns the bright building interior into a holo-chamber. */
function Chamber({ w, d, height, wallT }) {
  const iw = w - wallT * 2, id = d - wallT * 2;
  const dark = <meshStandardMaterial color="#080c16" emissive="#0a1a2a" emissiveIntensity={0.25} roughness={1} side={THREE.DoubleSide} />;
  return (
    <group>
      <mesh position={[0, 0.17, 0]} rotation-x={-Math.PI / 2}><planeGeometry args={[iw, id]} />{dark}</mesh>
      <mesh position={[0, height - 0.05, 0]} rotation-x={Math.PI / 2}><planeGeometry args={[iw, id]} />{dark}</mesh>
      <mesh position={[0, height / 2, -d / 2 + wallT + 0.02]}><planeGeometry args={[iw, height]} />{dark}</mesh>
      <mesh position={[-w / 2 + wallT + 0.02, height / 2, 0]} rotation-y={Math.PI / 2}><planeGeometry args={[id, height]} />{dark}</mesh>
      <mesh position={[w / 2 - wallT - 0.02, height / 2, 0]} rotation-y={-Math.PI / 2}><planeGeometry args={[id, height]} />{dark}</mesh>
      {/* glowing floor grid */}
      <gridHelper args={[Math.min(iw, id), 8, CYAN, "#1b6fa0"]} position={[0, 0.2, 0]} />
    </group>
  );
}

export default function HoloInterior({ building, kind = "identity" }) {
  const { w, d, height, wallT = 0.6 } = building;
  const root = useRef();
  const core = useRef();
  const cy = Math.min(height * 0.5, 3.4); // holo vertical center

  // Proximity gate: only animate/show when the player is nearby (scales to many rooms).
  useFrame(() => {
    const g = root.current;
    if (!g) return;
    const dx = playerState.x - building.x, dz = playerState.z - building.z;
    const near = dx * dx + dz * dz < 34 * 34;
    g.visible = near;
    if (near && core.current) {
      core.current.rotation.y += 0.006;
      core.current.rotation.x += 0.003;
    }
  });

  const stats = ["M.S. CS", "GPA 4.0", "SJSU", "LLMs · Agents · AWS"];

  return (
    <group ref={root}>
      <Chamber w={w} d={d} height={height} wallT={wallT} />

      {/* the hologram sits toward the back wall so it frames well as you enter */}
      <group position={[0, 0, -1.4]}>
      {/* emitter pedestal + upward light-cone beam */}
      <mesh position={[0, 0.35, 0]}>
        <cylinderGeometry args={[1.3, 1.5, 0.4, 24]} />
        <meshStandardMaterial color="#0c1522" emissive="#0e2a3a" emissiveIntensity={0.4} roughness={0.8} />
      </mesh>
      <mesh position={[0, 0.62, 0]} rotation-x={Math.PI / 2}>
        <ringGeometry args={[1.15, 1.35, 32]} />
        <meshBasicMaterial color={CYAN} transparent opacity={0.8} side={THREE.DoubleSide} toneMapped={false} />
      </mesh>
      <mesh position={[0, cy * 0.6 + 0.6, 0]}>
        <cylinderGeometry args={[cy * 0.7, 0.5, cy * 1.1, 28, 1, true]} />
        <meshBasicMaterial color={CYAN} transparent opacity={0.07} side={THREE.DoubleSide} depthWrite={false} blending={THREE.AdditiveBlending} toneMapped={false} />
      </mesh>

      {/* floating holo-core */}
      <Float speed={2} rotationIntensity={0} floatIntensity={0.6} floatingRange={[-0.15, 0.15]}>
        <group position={[0, cy, 0]}>
          <mesh ref={core}>
            <icosahedronGeometry args={[1.15, 1]} />
            <meshBasicMaterial color={CYAN} transparent opacity={0.08} toneMapped={false} />
            <Edges color={CYAN} />
          </mesh>
          <points>
            <icosahedronGeometry args={[1.15, 1]} />
            <pointsMaterial color="#e6f7ff" size={0.09} transparent depthWrite={false} toneMapped={false} />
          </points>
        </group>
      </Float>

      <StatChips items={stats} radius={2.5} y={cy} />

      {/* title */}
      <Billboard position={[0, cy + 2.4, 0]}>
        <Text font={FONT} fontSize={0.7} color={CYAN} anchorX="center" anchorY="middle" outlineWidth={0.012} outlineColor="#0a3a52">
          {content.firstName.toUpperCase()}
        </Text>
        <Text font={FONT} fontSize={0.26} color="#bfe9ff" anchorX="center" anchorY="middle" position={[0, -0.6, 0]} letterSpacing={0.25}>
          ABOUT
        </Text>
      </Billboard>

      <Sparkles count={45} scale={[4, cy * 1.8, 4]} position={[0, cy, 0]} color={CYAN} size={3} speed={0.3} opacity={0.7} />
      <pointLight position={[0, cy, 1.5]} color={CYAN} intensity={6} distance={9} />
      </group>
    </group>
  );
}
