"use client";

import { Environment, Float, OrbitControls, useGLTF } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import { useEffect, useMemo } from "react";
import * as THREE from "three";

export type Vec3 = [number, number, number];

export interface TechModel {
  name: string;
  modelPath: string;
  scale: number | Vec3;
  rotation: Vec3; // 반드시 3개
}

interface TechIconCardExperienceProps {
  model: TechModel;
}

export default function TechIconCardExperience({ model }: TechIconCardExperienceProps) {
  // NOTE: in Next.js, modelPath must point to /public/*
  // e.g. public/models/react_logo-transformed.glb  ->  "/models/react_logo-transformed.glb"
  const gltf = useGLTF(model.modelPath) as unknown as { scene: THREE.Group };

  const whiteMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: "white" }),
    []
  );

  useEffect(() => {
    if (model.name === "Interactive Developer") {
      gltf.scene.traverse((child) => {
        if (child instanceof THREE.Mesh && child.name === "Object_5") {
          child.material = whiteMat;
        }
      });
    }
  }, [gltf, model.name, whiteMat]);

  return (
    <Canvas
      camera={{ position: [0, 0, 3], fov: 45 }}
      gl={{ antialias: true, alpha: true }}
    >
      <ambientLight intensity={0.3} />
      <directionalLight position={[5, 5, 5]} intensity={1} />
      <Environment preset="city" />

      <Float speed={5.5} rotationIntensity={0.5} floatIntensity={0.9}>
        <group scale={model.scale} rotation={model.rotation}>
          <primitive object={gltf.scene} />
        </group>
      </Float>

      <OrbitControls enableZoom={false} enablePan={false} />
    </Canvas>
  );
}

/**
 * ❌ DON'T do this at top-level without a window guard in Next SSR:
 * useGLTF.preload("/models/react_logo-transformed.glb");
 *
 * If you really want preload, do it safely like below.
 */
if (typeof window !== "undefined") {
  // optional: preload frequently used models (safe)
  useGLTF.preload("/models/react_logo-transformed.glb");
  useGLTF.preload("/models/python-transformed.glb");
  useGLTF.preload("/models/node-transformed.glb");
  useGLTF.preload("/models/three.js-transformed.glb");
  useGLTF.preload("/models/git-svg-transformed.glb");
}
