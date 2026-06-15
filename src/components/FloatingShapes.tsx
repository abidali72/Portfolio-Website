"use client";

import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial } from "@react-three/drei";
import * as THREE from "three";

function Shape({
  geometry,
  color,
  position,
  rotation,
  scale,
  speed,
  distort,
}: {
  geometry: THREE.BufferGeometry;
  color: string;
  position: [number, number, number];
  rotation: [number, number, number];
  scale: number;
  speed: number;
  distort: number;
}) {
  const ref = useRef<THREE.Mesh>(null);
  const mouse = useRef({ x: 0, y: 0 });

  useFrame(({ clock, pointer }) => {
    if (!ref.current) return;
    const t = clock.getElapsedTime();
    ref.current.rotation.x = rotation[0] + t * speed * 0.1;
    ref.current.rotation.y = rotation[1] + t * speed * 0.15;
    ref.current.position.x = position[0] + Math.sin(t * speed * 0.5) * 0.3;
    ref.current.position.y = position[1] + Math.cos(t * speed * 0.4) * 0.3;

    ref.current.position.x += (pointer.x * 0.3 - ref.current.position.x) * 0.01;
    ref.current.position.y += (-pointer.y * 0.3 - ref.current.position.y) * 0.01;
  });

  return (
    <Float speed={speed} rotationIntensity={0.2} floatIntensity={0.5}>
      <mesh
        ref={ref}
        geometry={geometry}
        position={position}
        scale={scale}
      >
        <MeshDistortMaterial
          color={color}
          transparent
          opacity={0.25}
          roughness={0.2}
          metalness={0.3}
          distort={distort}
          speed={2}
        />
      </mesh>
    </Float>
  );
}

function Scene() {
  const shapes = useMemo(
    () => [
      {
        geometry: new THREE.IcosahedronGeometry(1, 0),
        color: "#3B82F6",
        position: [-3.5, 1.5, -3] as [number, number, number],
        rotation: [0.5, 0.8, 0.3] as [number, number, number],
        scale: 0.8,
        speed: 0.3,
        distort: 0.3,
      },
      {
        geometry: new THREE.OctahedronGeometry(1, 0),
        color: "#06B6D4",
        position: [3.8, -1.2, -4] as [number, number, number],
        rotation: [0.2, 0.5, 0.7] as [number, number, number],
        scale: 0.7,
        speed: 0.5,
        distort: 0.4,
      },
      {
        geometry: new THREE.TorusKnotGeometry(0.6, 0.2, 64, 8),
        color: "#8B5CF6",
        position: [-2, -2.5, -5] as [number, number, number],
        rotation: [0.8, 0.3, 0.6] as [number, number, number],
        scale: 0.9,
        speed: 0.4,
        distort: 0.2,
      },
      {
        geometry: new THREE.TorusGeometry(0.7, 0.25, 16, 32),
        color: "#F59E0B",
        position: [2.5, 2.2, -6] as [number, number, number],
        rotation: [0.4, 0.9, 0.1] as [number, number, number],
        scale: 0.6,
        speed: 0.6,
        distort: 0.3,
      },
      {
        geometry: new THREE.DodecahedronGeometry(1, 0),
        color: "#3B82F6",
        position: [4.5, 2.8, -7] as [number, number, number],
        rotation: [0.1, 0.6, 0.4] as [number, number, number],
        scale: 0.5,
        speed: 0.35,
        distort: 0.25,
      },
      {
        geometry: new THREE.IcosahedronGeometry(1, 0),
        color: "#06B6D4",
        position: [-4.2, -2.8, -8] as [number, number, number],
        rotation: [0.7, 0.2, 0.5] as [number, number, number],
        scale: 0.6,
        speed: 0.45,
        distort: 0.35,
      },
    ],
    []
  );

  return (
    <>
      <ambientLight intensity={0.5} />
      <pointLight position={[10, 10, 10]} intensity={0.8} />
      <pointLight position={[-10, -10, -10]} intensity={0.4} />
      <directionalLight position={[0, 5, 5]} intensity={0.5} />
      {shapes.map((shape, i) => (
        <Shape key={i} {...shape} />
      ))}
    </>
  );
}

export default function FloatingShapes() {
  return (
    <div className="absolute inset-0 z-0">
      <Canvas
        camera={{ position: [0, 0, 8], fov: 60 }}
        dpr={[1, 2]}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: "high-performance",
        }}
        style={{ background: "transparent" }}
      >
        <Scene />
      </Canvas>
    </div>
  );
}
