"use client";

import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Sparkles } from "@react-three/drei";
import type { Mesh } from "three";

function CoreIcosahedron() {
  const outerRef = useRef<Mesh>(null);
  const innerRef = useRef<Mesh>(null);

  useFrame((_, delta) => {
    if (outerRef.current) {
      outerRef.current.rotation.y += delta * 0.12;
      outerRef.current.rotation.x += delta * 0.05;
    }
    if (innerRef.current) {
      innerRef.current.rotation.y -= delta * 0.2;
      innerRef.current.rotation.x -= delta * 0.09;
    }
  });

  return (
    <group>
      <mesh ref={outerRef}>
        <icosahedronGeometry args={[2.1, 1]} />
        <meshBasicMaterial color="#8347ff" wireframe transparent opacity={0.55} />
      </mesh>
      <mesh ref={innerRef}>
        <icosahedronGeometry args={[1.3, 0]} />
        <meshBasicMaterial color="#c3aaff" wireframe transparent opacity={0.4} />
      </mesh>
    </group>
  );
}

export default function HeroScene() {
  return (
    <Canvas
      dpr={[1, 1.5]}
      camera={{ position: [0, 0, 6.2], fov: 45 }}
      gl={{ antialias: true, alpha: true }}
    >
      <Float speed={1.4} rotationIntensity={0.5} floatIntensity={1.1}>
        <CoreIcosahedron />
      </Float>
      <Sparkles count={60} scale={[6, 6, 4]} size={2.4} speed={0.25} color="#a37bff" opacity={0.6} />
    </Canvas>
  );
}
