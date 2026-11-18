"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useRef } from "react";
import * as THREE from "three";

function GlobeGroup() {
  const group = useRef<THREE.Group>(null);
  const ring = useRef<THREE.Mesh>(null);

  useFrame((_, delta) => {
    if (group.current) group.current.rotation.y += delta * 0.16;
    if (ring.current) ring.current.rotation.z += delta * 0.08;
  });

  return (
    <group ref={group} rotation={[0.32, 0, 0.18]}>
      <mesh>
        <sphereGeometry args={[2.35, 32, 24]} />
        <meshBasicMaterial color="#132a1d" />
      </mesh>
      <mesh>
        <sphereGeometry args={[2.4, 32, 24]} />
        <meshBasicMaterial color="#93aa6d" wireframe transparent opacity={0.42} />
      </mesh>
      <mesh ref={ring} rotation={[Math.PI / 2.2, 0.2, 0]}>
        <torusGeometry args={[3.25, 0.012, 2, 120]} />
        <meshBasicMaterial color="#c9d7b4" transparent opacity={0.55} />
      </mesh>
      <mesh position={[1.5, 1.1, 1.1]}>
        <octahedronGeometry args={[0.06, 0]} />
        <meshBasicMaterial color="#f4f6f2" />
      </mesh>
      <mesh position={[-1.1, -1.4, 1.4]}>
        <octahedronGeometry args={[0.045, 0]} />
        <meshBasicMaterial color="#f4f6f2" opacity={0.7} transparent />
      </mesh>
    </group>
  );
}

export default function GlobeCanvas({ active }: { active: boolean }) {
  return (
    <Canvas
      dpr={[1, 1.5]}
      frameloop={active ? "always" : "never"}
      camera={{ position: [0, 0, 8], fov: 38 }}
      gl={{ antialias: true, alpha: true }}
      style={{ pointerEvents: "none" }}
      aria-hidden="true"
    >
      <ambientLight intensity={1.2} />
      <GlobeGroup />
    </Canvas>
  );
}
