import { Suspense, useEffect, useRef } from "react";
import { Canvas } from "@react-three/fiber";
import { Sky, AdaptiveDpr, Preload } from "@react-three/drei";

import Ground from "./components/Ground.jsx";
import Roads from "./components/Roads.jsx";
import Nature from "./components/Nature.jsx";
import Decor from "./components/Decor.jsx";
import Buildings from "./components/Buildings.jsx";
import Player from "./components/Player.jsx";

export default function Scene({ city }) {
  const { spawn } = city;
  const createdRef = useRef(false);

  // R3F only builds its WebGL root once the container reports a non-zero size.
  // When the Canvas mounts into an already-laid-out page (e.g. returning from the
  // flat view), the first ResizeObserver notification can be dropped, leaving a
  // blank canvas. Nudge a window resize until onCreated fires, then stop.
  useEffect(() => {
    if (createdRef.current) return undefined;
    let ticks = 0;
    const id = setInterval(() => {
      if (createdRef.current || ++ticks > 60) { clearInterval(id); return; }
      window.dispatchEvent(new Event("resize"));
    }, 120);
    window.dispatchEvent(new Event("resize"));
    return () => clearInterval(id);
  }, []);

  return (
    <Canvas
      shadows
      dpr={[1, 1.75]}
      gl={{ antialias: true, powerPreference: "high-performance", preserveDrawingBuffer: import.meta.env.DEV }}
      camera={{ fov: 70, near: 0.1, far: 700, position: [spawn.x, 6, spawn.z + 8] }}
      onCreated={(s) => { createdRef.current = true; if (import.meta.env.DEV) window.__r3f = s; }}
    >
      <color attach="background" args={["#8fd6ff"]} />
      <fog attach="fog" args={["#bfe6ff", 60, 260]} />

      <hemisphereLight args={["#cfeaff", "#7a9a55", 1.0]} />
      <ambientLight intensity={0.5} />
      <directionalLight
        castShadow
        position={[45, 65, 25]}
        intensity={1.1}
        shadow-mapSize={[2048, 2048]}
        shadow-camera-near={1}
        shadow-camera-far={220}
        shadow-camera-left={-100}
        shadow-camera-right={100}
        shadow-camera-top={100}
        shadow-camera-bottom={-100}
        shadow-bias={-0.0004}
      />
      <Sky sunPosition={[45, 40, 25]} turbidity={5} rayleigh={1.1} mieCoefficient={0.006} mieDirectionalG={0.8} />

      <Suspense fallback={null}>
        <Ground />
        <Roads roads={city.roads} />
        <Nature trees={city.trees} />
        <Decor coins={city.coins} clouds={city.clouds} />
        <Buildings buildings={city.buildings} />
        <Player colliders={city.colliders} buildings={city.buildings} spawn={spawn} />
        <Preload all />
      </Suspense>

      <AdaptiveDpr pixelated />
    </Canvas>
  );
}
