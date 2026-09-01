import { useMemo } from "react";
import * as THREE from "three";
import { Html } from "@react-three/drei";
import { content } from "../content.js";
import HoloInterior from "./HoloInterior.jsx";

/* A readable "poster" drawn to a canvas and hung on the interior back wall. */
function posterTexture(title, lines) {
  const c = document.createElement("canvas");
  c.width = 512; c.height = 320;
  const g = c.getContext("2d");
  // card
  g.fillStyle = "#ffffff"; roundRect(g, 8, 8, 496, 304, 22); g.fill();
  g.strokeStyle = "#0a95e8"; g.lineWidth = 8; roundRect(g, 8, 8, 496, 304, 22); g.stroke();
  // accent bar
  g.fillStyle = "#0a95e8"; roundRect(g, 34, 40, 90, 12, 6); g.fill();
  // title
  g.fillStyle = "#16293b"; g.font = "700 54px Fredoka, system-ui, sans-serif";
  g.fillText(clip(g, title, 440), 34, 118);
  // lines
  g.font = "600 26px Nunito, system-ui, sans-serif"; g.fillStyle = "#51697e";
  let y = 168;
  for (const ln of lines.slice(0, 4)) { g.fillText(clip(g, ln, 448), 34, y); y += 38; }
  const t = new THREE.CanvasTexture(c);
  t.anisotropy = 4;
  return t;
}
function roundRect(g, x, y, w, h, r) {
  g.beginPath();
  g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r);
  g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath();
}
function clip(g, s, max) {
  s = String(s); if (g.measureText(s).width <= max) return s;
  while (s.length && g.measureText(s + "…").width > max) s = s.slice(0, -1);
  return s + "…";
}

function posterContent(b) {
  if (b.section === "about") return ["About", [content.role, content.location]];
  if (b.section === "experience") { const e = content.experience[b.expIndex]; return [e.role, [e.org, e.period]]; }
  if (b.section === "project") { const p = content.projects[b.projIndex]; return [p.title, [p.award, p.tech.slice(0, 3).join(" · ")]]; }
  if (b.section === "skills") return ["Skills", [content.skills.map((s) => s.group).slice(0, 3).join(" · "), "…and more inside"]];
  if (b.section === "awards") return ["Trophies", ["Hackathon wins, scholarships,", "and research recognition"]];
  if (b.section === "contact") return ["Contact", [content.email]];
  return [b.sign, []];
}

function Building({ b }) {
  const { x, z, w, d, height, color, roof, beacon, sign } = b;
  const poster = useMemo(() => { const [t, l] = posterContent(b); return posterTexture(t, l); }, [b]);
  const posterH = Math.min(height - 1.5, 3.0);
  const posterW = Math.min(w - 1.8, 6.2);

  return (
    <group position={[x, 0, z]}>
      {/* walls (match the colliders exactly) */}
      {b.walls.map((wl, i) => (
        <mesh key={i} position={[wl.x - x, height / 2, wl.z - z]} castShadow receiveShadow>
          <boxGeometry args={[wl.w, height, wl.d]} />
          <meshStandardMaterial color={color} roughness={0.9} flatShading />
        </mesh>
      ))}
      {/* floor */}
      <mesh position={[0, 0.08, 0]} receiveShadow>
        <boxGeometry args={[w - 0.4, 0.16, d - 0.4]} />
        <meshStandardMaterial color="#d9c6a6" roughness={1} />
      </mesh>
      {/* roof slab */}
      <mesh position={[0, height + 0.4, 0]} castShadow>
        <boxGeometry args={[w + 0.7, 0.8, d + 0.7]} />
        <meshStandardMaterial color={roof} roughness={0.9} flatShading />
      </mesh>
      {/* door: a proper opening (doorH tall) closed off above by a lintel, with a frame */}
      <mesh position={[0, (b.doorH + height) / 2, d / 2 - b.wallT / 2]} castShadow>
        <boxGeometry args={[b.doorW, height - b.doorH, b.wallT]} />
        <meshStandardMaterial color={color} roughness={0.9} flatShading />
      </mesh>
      {[-1, 1].map((sx) => (
        <mesh key={`post${sx}`} position={[(sx * (b.doorW + 0.25)) / 2, b.doorH / 2, d / 2 + 0.04]} castShadow>
          <boxGeometry args={[0.25, b.doorH + 0.25, 0.35]} />
          <meshStandardMaterial color="#2c2119" roughness={1} />
        </mesh>
      ))}
      <mesh position={[0, b.doorH + 0.12, d / 2 + 0.04]} castShadow>
        <boxGeometry args={[b.doorW + 0.5, 0.25, 0.35]} />
        <meshStandardMaterial color="#2c2119" roughness={1} />
      </mesh>
      {/* windows on the two front segments */}
      {b.walls.filter((wl) => wl.side === "front").map((wl, i) => (
        <mesh key={`win${i}`} position={[wl.x - x, height * 0.6, d / 2 + 0.02]}>
          <boxGeometry args={[Math.min(wl.w * 0.6, 1.1), 1.1, 0.12]} />
          <meshStandardMaterial color="#cdeeff" emissive="#8fc6e6" emissiveIntensity={0.35} roughness={0.6} />
        </mesh>
      ))}
      {/* interior: holographic display (hero building) or the wall poster (others) */}
      {b.id === "about" ? (
        <HoloInterior building={b} kind="identity" />
      ) : (
        <mesh position={[0, Math.min(height * 0.5, 2.4), -d / 2 + b.wallT + 0.03]}>
          <planeGeometry args={[posterW, posterH]} />
          <meshBasicMaterial map={poster} toneMapped={false} />
        </mesh>
      )}
      {/* navigation beacon — starts above the roof so it never fills the room */}
      <mesh position={[0, height + 22, 0]}>
        <cylinderGeometry args={[0.32, 0.32, 44, 8]} />
        <meshBasicMaterial color={beacon} transparent opacity={0.22} depthWrite={false} />
      </mesh>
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
