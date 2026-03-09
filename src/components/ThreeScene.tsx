"use client";

import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial } from "@react-three/drei";
import * as THREE from "three";

/* ── Flowing wireframe wave grid (digital ocean / terrain) ── */
function WaveField() {
  const geoRef = useRef<THREE.PlaneGeometry>(null!);

  useFrame((state) => {
    if (!geoRef.current) return;
    const t = state.clock.elapsedTime;
    const pos = geoRef.current.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const y = pos.getY(i);
      pos.setZ(
        i,
        Math.sin(x * 0.3 + t * 0.5) * 0.8 +
          Math.cos(y * 0.4 + t * 0.3) * 0.6 +
          Math.sin((x + y) * 0.2 + t * 0.7) * 0.4,
      );
    }
    pos.needsUpdate = true;
  });

  return (
    <mesh rotation={[-Math.PI / 3, 0, 0]} position={[0, -2, -5]}>
      <planeGeometry ref={geoRef} args={[30, 30, 40, 40]} />
      <meshBasicMaterial color="#00d4aa" wireframe transparent opacity={0.07} />
    </mesh>
  );
}

/* ── Connected constellation nodes (neural-network feel) ── */
function ConstellationNodes() {
  const groupRef = useRef<THREE.Group>(null!);

  const { nodes, linePositions, nodeColors } = useMemo(() => {
    const count = 30;
    const positions: [number, number, number][] = [];
    const palette = ["#a855f7", "#00d4aa", "#0984e3"];
    const colors: string[] = [];

    for (let i = 0; i < count; i++) {
      positions.push([
        (Math.random() - 0.5) * 14,
        (Math.random() - 0.5) * 10,
        (Math.random() - 0.5) * 8 - 2,
      ]);
      colors.push(palette[i % 3]);
    }

    const connections: number[] = [];
    for (let i = 0; i < count; i++) {
      for (let j = i + 1; j < count; j++) {
        const dx = positions[i][0] - positions[j][0];
        const dy = positions[i][1] - positions[j][1];
        const dz = positions[i][2] - positions[j][2];
        if (Math.sqrt(dx * dx + dy * dy + dz * dz) < 4) {
          connections.push(
            positions[i][0], positions[i][1], positions[i][2],
            positions[j][0], positions[j][1], positions[j][2],
          );
        }
      }
    }

    return {
      nodes: positions,
      linePositions: new Float32Array(connections),
      nodeColors: colors,
    };
  }, []);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = state.clock.elapsedTime * 0.02;
      groupRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.015) * 0.1;
    }
  });

  return (
    <group ref={groupRef}>
      <lineSegments>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[linePositions, 3]} />
        </bufferGeometry>
        <lineBasicMaterial color="#0984e3" transparent opacity={0.08} />
      </lineSegments>
      {nodes.map((pos, i) => (
        <mesh key={i} position={pos}>
          <sphereGeometry args={[0.04, 8, 8]} />
          <meshBasicMaterial color={nodeColors[i]} transparent opacity={0.6} />
        </mesh>
      ))}
    </group>
  );
}

/* ── Particles flowing along curved paths (data streams) ── */
function DataStream({
  curve,
  color,
  count = 50,
}: {
  curve: THREE.CatmullRomCurve3;
  color: string;
  count?: number;
}) {
  const ref = useRef<THREE.Points>(null!);
  const offsets = useMemo(() => Array.from({ length: count }, () => Math.random()), [count]);
  const positions = useMemo(() => new Float32Array(count * 3), [count]);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    for (let i = 0; i < count; i++) {
      const progress = (offsets[i] + t * 0.08) % 1;
      const point = curve.getPointAt(progress);
      positions[i * 3] = point.x;
      positions[i * 3 + 1] = point.y;
      positions[i * 3 + 2] = point.z;
    }
    if (ref.current) {
      ref.current.geometry.attributes.position.needsUpdate = true;
    }
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial color={color} size={0.04} transparent opacity={0.8} sizeAttenuation />
    </points>
  );
}

/* ── Central morphing torusKnot ── */
function CentralOrb() {
  const ref = useRef<THREE.Mesh>(null!);

  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.x = state.clock.elapsedTime * 0.08;
      ref.current.rotation.y = state.clock.elapsedTime * 0.12;
      ref.current.rotation.z = state.clock.elapsedTime * 0.05;
    }
  });

  return (
    <Float speed={0.8} rotationIntensity={0.2} floatIntensity={1}>
      <mesh ref={ref} scale={1.8}>
        <torusKnotGeometry args={[1, 0.3, 128, 16, 2, 3]} />
        <MeshDistortMaterial
          color="#00d4aa"
          transparent
          opacity={0.06}
          wireframe
          distort={0.3}
          speed={2}
        />
      </mesh>
    </Float>
  );
}

/* ── Ambient background particles ── */
function AmbientParticles() {
  const ref = useRef<THREE.Points>(null!);
  const count = 200;

  const [positions, colors] = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const palette = [
      new THREE.Color("#00d4aa"),
      new THREE.Color("#0984e3"),
      new THREE.Color("#a855f7"),
    ];
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 20;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 16;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 10 - 3;
      const c = palette[Math.floor(Math.random() * palette.length)];
      col[i * 3] = c.r;
      col[i * 3 + 1] = c.g;
      col[i * 3 + 2] = c.b;
    }
    return [pos, col];
  }, []);

  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.y = state.clock.elapsedTime * 0.008;
    }
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.02} vertexColors transparent opacity={0.5} sizeAttenuation />
    </points>
  );
}

/* ── Scene root ── */
export default function ThreeScene() {
  const curves = useMemo(() => {
    const c1 = new THREE.CatmullRomCurve3(
      [[-8, 3, -2], [-3, 1, 0], [0, -1, 1], [4, 0, -1], [8, 2, -3]].map(
        (p) => new THREE.Vector3(...p),
      ),
      true,
    );
    const c2 = new THREE.CatmullRomCurve3(
      [[-6, -3, -1], [-1, -1, 2], [3, 2, 0], [7, -1, -2], [2, -4, -1]].map(
        (p) => new THREE.Vector3(...p),
      ),
      true,
    );
    const c3 = new THREE.CatmullRomCurve3(
      [[-5, 0, -3], [0, 3, -1], [5, 1, 1], [3, -3, -2], [-3, -2, 0]].map(
        (p) => new THREE.Vector3(...p),
      ),
      true,
    );
    return [c1, c2, c3];
  }, []);

  return (
    <div className="absolute inset-0 -z-10">
      <Canvas
        camera={{ position: [0, 0, 8], fov: 55 }}
        style={{ background: "transparent" }}
        gl={{ alpha: true, antialias: true }}
      >
        <WaveField />
        <ConstellationNodes />
        <CentralOrb />
        <DataStream curve={curves[0]} color="#00d4aa" count={60} />
        <DataStream curve={curves[1]} color="#a855f7" count={45} />
        <DataStream curve={curves[2]} color="#f97316" count={35} />
        <AmbientParticles />
      </Canvas>
    </div>
  );
}
