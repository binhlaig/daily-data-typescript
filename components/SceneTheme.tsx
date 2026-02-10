"use client";

import { useEffect } from "react";
import { useThree } from "@react-three/fiber";
import { useTheme } from "next-themes";
import * as THREE from "three";

export function SceneTheme() {
  const { resolvedTheme } = useTheme();
  const { scene } = useThree();

  useEffect(() => {
    scene.background =
      resolvedTheme === "dark"
        ? new THREE.Color("#050505")
        : new THREE.Color("#f6f6f6");
  }, [resolvedTheme, scene]);

  return (
    <>
      <ambientLight intensity={resolvedTheme === "dark" ? 0.4 : 1.0} />
      <directionalLight
        position={[5, 8, 5]}
        intensity={resolvedTheme === "dark" ? 0.8 : 1.6}
      />
    </>
  );
}
