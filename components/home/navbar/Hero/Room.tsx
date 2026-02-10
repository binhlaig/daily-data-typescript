"use client";

import React, { useMemo, useRef, useEffect, useState } from "react";
import { useGLTF, useTexture } from "@react-three/drei";
import { EffectComposer, SelectiveBloom } from "@react-three/postprocessing";
import * as THREE from "three";
import { GLTF } from "three-stdlib";

/* -----------------------------
   GLTF typing (important)
-------------------------------- */
type RoomGLTF = GLTF & {
  nodes: {
    _________6_blinn1_0: THREE.Mesh;
    body1_blinn1_0: THREE.Mesh;
    table_blinn1_0: THREE.Mesh;
    radiator_blinn1_0: THREE.Mesh;
    pillows_blinn1_0: THREE.Mesh;
    chair_body_blinn1_0: THREE.Mesh;
    emis_lambert1_0: THREE.Mesh;
  };
  materials: {
    lambert1: THREE.Material;
  };
};

/* -----------------------------
   Props typing
-------------------------------- */
type RoomProps = JSX.IntrinsicElements["group"];

export function Room(props: RoomProps) {
  const { nodes, materials } = useGLTF(
      "/models/optimized-room.glb"
  ) as unknown as RoomGLTF;

  /* -----------------------------
     Refs & state
  -------------------------------- */
  const screenRef = useRef<THREE.Mesh | null>(null);
  const [selection, setSelection] = useState<THREE.Object3D[]>([]);

  const matcap = useTexture(
    "/images/textures/mat1.png"
  ) as THREE.Texture;

  useEffect(() => {
    if (screenRef.current) {
      setSelection([screenRef.current]);
    }
  }, []);

  /* -----------------------------
     Materials (memoized)
  -------------------------------- */
  const curtainMaterial = useMemo(
    () => new THREE.MeshPhongMaterial({ color: "#d90429" }),
    []
  );

  const bodyMaterial = useMemo(
    () => new THREE.MeshMatcapMaterial({ matcap }),
    [matcap]
  );

  const tableMaterial = useMemo(
    () => new THREE.MeshPhongMaterial({ color: "#582f0e" }),
    []
  );

  const radiatorMaterial = useMemo(
    () => new THREE.MeshPhongMaterial({ color: "#ffffff" }),
    []
  );

  const compMaterial = useMemo(
    () => new THREE.MeshStandardMaterial({ color: "#ffffff" }),
    []
  );

  const pillowMaterial = useMemo(
    () => new THREE.MeshPhongMaterial({ color: "#8338ec" }),
    []
  );

  const chairMaterial = useMemo(
    () => new THREE.MeshPhongMaterial({ color: "#000000" }),
    []
  );

  /* -----------------------------
     JSX
  -------------------------------- */
  return (
    <group {...props} dispose={null}>
      <EffectComposer>
        <SelectiveBloom
          selection={selection}
          intensity={1.5}
          luminanceThreshold={0.2}
          luminanceSmoothing={0.9}
        />
      </EffectComposer>

      <mesh
        geometry={nodes._________6_blinn1_0.geometry}
        material={curtainMaterial}
      />

      <mesh
        geometry={nodes.body1_blinn1_0.geometry}
        material={bodyMaterial}
      />

      <mesh
        geometry={nodes.table_blinn1_0.geometry}
        material={tableMaterial}
      />

      <mesh
        geometry={nodes.radiator_blinn1_0.geometry}
        material={radiatorMaterial}
      />

      <mesh
        geometry={nodes.pillows_blinn1_0.geometry}
        material={pillowMaterial}
      />

      <mesh
        geometry={nodes.chair_body_blinn1_0.geometry}
        material={chairMaterial}
      />

      {/* Screen (Bloom target) */}
      <mesh
        ref={screenRef}
        geometry={nodes.emis_lambert1_0.geometry}
        material={materials.lambert1}
      />
    </group>
  );
}

useGLTF.preload("/models/optimized-room.glb");
