"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";

function Terrain({ low }: { low: boolean }) {
  const geometry = useMemo(() => {
    const segments = low ? 44 : 76;
    const plane = new THREE.PlaneGeometry(150, 150, segments, segments);
    const position = plane.attributes.position as THREE.BufferAttribute;
    for (let i = 0; i < position.count; i += 1) {
      const x = position.getX(i);
      const y = position.getY(i);
      const falloff = Math.min(1, Math.hypot(x, y) / 36);
      const ridge = Math.sin(x * 0.075) * Math.cos(y * 0.062) * 2.7;
      const detail = Math.sin((x + y) * 0.115) * 1.25 + Math.cos(y * 0.21) * 0.5;
      position.setZ(i, (ridge + detail) * falloff);
    }
    plane.computeVertexNormals();
    return plane;
  }, [low]);

  return (
    <group rotation={[-Math.PI / 2.3, 0, 0]} position={[0, -8.4, -2]}>
      <mesh geometry={geometry}>
        <meshStandardMaterial
          color="#0c1711"
          roughness={1}
          metalness={0}
          flatShading
        />
      </mesh>
      <mesh geometry={geometry} position={[0, 0, 0.06]}>
        <meshBasicMaterial color="#8ba268" wireframe transparent opacity={0.16} />
      </mesh>
    </group>
  );
}

function Globe({ low }: { low: boolean }) {
  const group = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    if (group.current) group.current.rotation.y += delta * 0.055;
  });

  const markers = useMemo(() => {
    const points: THREE.Vector3[] = [];
    const count = low ? 10 : 18;
    for (let i = 0; i < count; i += 1) {
      const phi = Math.acos(1 - (2 * (i + 0.5)) / count);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      points.push(
        new THREE.Vector3(
          Math.sin(phi) * Math.cos(theta),
          Math.cos(phi),
          Math.sin(phi) * Math.sin(theta),
        ).multiplyScalar(5.05),
      );
    }
    return points;
  }, [low]);

  return (
    <group ref={group} position={[9.6, 1.6, -4]}>
      <mesh>
        <sphereGeometry args={[5, low ? 24 : 40, low ? 18 : 28]} />
        <meshBasicMaterial color="#0f1e16" transparent opacity={0.92} />
      </mesh>
      <mesh>
        <sphereGeometry args={[5.05, low ? 24 : 40, low ? 18 : 28]} />
        <meshBasicMaterial color="#93aa6d" wireframe transparent opacity={0.22} />
      </mesh>
      {markers.map((position, index) => (
        <mesh key={index} position={position}>
          <octahedronGeometry args={[0.075, 0]} />
          <meshBasicMaterial color="#dfe9cf" />
        </mesh>
      ))}
      <mesh rotation={[Math.PI / 2.45, 0.32, 0]}>
        <torusGeometry args={[7.15, 0.012, 2, 160]} />
        <meshBasicMaterial color="#8ba268" transparent opacity={0.5} />
      </mesh>
      <mesh rotation={[Math.PI / 2.1, -0.5, 0.35]}>
        <torusGeometry args={[8.15, 0.008, 2, 160]} />
        <meshBasicMaterial color="#c9d7b4" transparent opacity={0.22} />
      </mesh>
    </group>
  );
}

function Dust({ low }: { low: boolean }) {
  const count = low ? 260 : 700;
  const geometry = useMemo(() => {
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i += 1) {
      positions[i * 3] = (Math.random() - 0.5) * 46;
      positions[i * 3 + 1] = Math.random() * 20 - 3;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 34 - 4;
    }
    const buffer = new THREE.BufferGeometry();
    buffer.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    return buffer;
  }, [count]);

  const points = useRef<THREE.Points>(null);
  useFrame((state) => {
    if (points.current) {
      points.current.rotation.y = state.clock.elapsedTime * 0.012;
    }
  });

  return (
    <points ref={points} geometry={geometry}>
      <pointsMaterial
        color="#dce7cb"
        size={0.07}
        sizeAttenuation
        transparent
        opacity={0.5}
        depthWrite={false}
      />
    </points>
  );
}

function Rig() {
  const { camera, pointer } = useThree();

  useFrame(() => {
    const scroll = typeof window !== "undefined" ? window.scrollY : 0;
    const depth = Math.min(scroll / 700, 1);
    camera.position.x += (pointer.x * 1.5 - camera.position.x) * 0.035;
    camera.position.y += (1.4 + pointer.y * 0.5 - depth * 1.8 - camera.position.y) * 0.045;
    camera.lookAt(0, -0.4 - depth, 0);
  });

  return null;
}

export default function HeroCanvas({ active }: { active: boolean }) {
  const low =
    typeof window !== "undefined" &&
    (window.innerWidth < 820 ||
      (navigator.hardwareConcurrency !== undefined && navigator.hardwareConcurrency <= 4));

  return (
    <Canvas
      dpr={[1, low ? 1.15 : 1.6]}
      frameloop={active ? "always" : "never"}
      camera={{ position: [0, 1.4, 18], fov: 44 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      style={{ pointerEvents: "none" }}
      aria-hidden="true"
    >
      <fog attach="fog" args={["#0d1a13", 22, 62]} />
      <ambientLight intensity={0.9} />
      <directionalLight position={[-8, 14, 6]} intensity={1.4} color="#e9f0dd" />
      <directionalLight position={[10, 6, -8]} intensity={0.6} color="#8ba268" />
      <Terrain low={low} />
      <Globe low={low} />
      <Dust low={low} />
      <Rig />
    </Canvas>
  );
}
