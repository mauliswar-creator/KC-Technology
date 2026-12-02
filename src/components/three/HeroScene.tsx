"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";

/** Central "tech core": glowing icosahedron inside a wireframe shell with orbiting rings. */
function Core({ animate }: { animate: boolean }) {
  const group = useRef<THREE.Group>(null);
  const shell = useRef<THREE.Mesh>(null);
  const rings = useRef<THREE.Group>(null);

  useFrame((state, delta) => {
    if (!group.current) return;
    const { x, y } = state.pointer;
    // Ease the whole object toward the pointer for a subtle parallax tilt.
    group.current.rotation.y = THREE.MathUtils.lerp(group.current.rotation.y, x * 0.5, 0.05);
    group.current.rotation.x = THREE.MathUtils.lerp(group.current.rotation.x, -y * 0.35, 0.05);
    if (!animate) return;
    const t = state.clock.elapsedTime;
    group.current.position.y = Math.sin(t * 0.8) * 0.12;
    if (shell.current) {
      shell.current.rotation.y += delta * 0.18;
      shell.current.rotation.z += delta * 0.06;
    }
    if (rings.current) {
      rings.current.rotation.z += delta * 0.25;
      rings.current.rotation.x = Math.sin(t * 0.3) * 0.3 + 1.1;
    }
  });

  return (
    <group ref={group}>
      <mesh>
        <icosahedronGeometry args={[1.05, 1]} />
        <meshStandardMaterial color="#2455C5" emissive="#2455C5" emissiveIntensity={0.55} metalness={0.6} roughness={0.25} flatShading />
      </mesh>
      <mesh ref={shell}>
        <icosahedronGeometry args={[1.65, 1]} />
        <meshBasicMaterial color="#22D3EE" wireframe transparent opacity={0.35} />
      </mesh>
      <group ref={rings}>
        <mesh>
          <torusGeometry args={[2.3, 0.012, 16, 160]} />
          <meshBasicMaterial color="#3B82F6" transparent opacity={0.8} />
        </mesh>
        <mesh rotation={[0, 0, Math.PI / 3]}>
          <torusGeometry args={[2.7, 0.008, 16, 160]} />
          <meshBasicMaterial color="#22D3EE" transparent opacity={0.5} />
        </mesh>
      </group>
    </group>
  );
}

/** Small floating geometric shapes around the core. */
function Satellites({ animate }: { animate: boolean }) {
  const ref = useRef<THREE.Group>(null);
  const items = useMemo(
    () => [
      { pos: [2.6, 1.3, -0.5], geo: "oct", s: 0.22 },
      { pos: [-2.5, -1.1, 0.2], geo: "box", s: 0.26 },
      { pos: [-2.2, 1.6, -1], geo: "tet", s: 0.24 },
      { pos: [2.1, -1.7, 0.4], geo: "box", s: 0.18 },
    ] as const,
    [],
  );
  useFrame((state) => {
    if (!animate || !ref.current) return;
    const t = state.clock.elapsedTime;
    ref.current.children.forEach((c, i) => {
      c.rotation.x = t * (0.4 + i * 0.1);
      c.rotation.y = t * (0.3 + i * 0.12);
      c.position.y = items[i].pos[1] + Math.sin(t + i) * 0.15;
    });
  });
  return (
    <group ref={ref}>
      {items.map((it, i) => (
        <mesh key={i} position={it.pos as unknown as THREE.Vector3Tuple} scale={it.s}>
          {it.geo === "oct" && <octahedronGeometry args={[1]} />}
          {it.geo === "box" && <boxGeometry args={[1, 1, 1]} />}
          {it.geo === "tet" && <tetrahedronGeometry args={[1]} />}
          <meshStandardMaterial color={i % 2 ? "#22D3EE" : "#3B82F6"} metalness={0.5} roughness={0.3} />
        </mesh>
      ))}
    </group>
  );
}

function Particles({ count, animate }: { count: number; animate: boolean }) {
  const ref = useRef<THREE.Points>(null);
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = 3 + Math.random() * 3.5;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      arr[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      arr[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      arr[i * 3 + 2] = r * Math.cos(phi);
    }
    return arr;
  }, [count]);
  useFrame((_, delta) => {
    if (animate && ref.current) ref.current.rotation.y += delta * 0.03;
  });
  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.035} color="#93C5FD" transparent opacity={0.8} sizeAttenuation depthWrite={false} />
    </points>
  );
}

export default function HeroScene({ reduced = false, compact = false }: { reduced?: boolean; compact?: boolean }) {
  return (
    <Canvas
      camera={{ position: [0, 0, 7], fov: 45 }}
      dpr={[1, compact ? 1.5 : 2]}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      frameloop={reduced ? "demand" : "always"}
      aria-hidden
    >
      <ambientLight intensity={0.5} />
      <pointLight position={[4, 4, 5]} intensity={40} color="#22D3EE" />
      <pointLight position={[-5, -3, 2]} intensity={30} color="#2455C5" />
      <Core animate={!reduced} />
      <Satellites animate={!reduced} />
      <Particles count={compact ? 350 : 800} animate={!reduced} />
    </Canvas>
  );
}
