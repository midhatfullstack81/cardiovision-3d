"use client";

import { useGLTF } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import { Box3, Group, Mesh, MeshStandardMaterial, Vector3 } from "three";

const URL = "/models/heart/heart.glb";
// The file includes a display stand, which we hide.
const HIDDEN = ["Stand_Black", "Chrome"];
const BPM = 72;

export default function HeartModel({ playing }: { playing: boolean }) {
  const { scene } = useGLTF(URL);
  const beat = useRef<Group>(null);
  const time = useRef(0);

  const { model, scale, offset } = useMemo(() => {
    const model = scene.clone(true);
    const box = new Box3();
    model.updateMatrixWorld(true);
    model.traverse((o) => {
      if (!(o instanceof Mesh)) return;
      if (HIDDEN.includes((o.material as MeshStandardMaterial).name)) o.visible = false;
      else box.expandByObject(o);
    });
    const size = box.getSize(new Vector3());
    const scale = 2.6 / Math.max(size.x, size.y, size.z);
    const offset = box.getCenter(new Vector3()).multiplyScalar(-1);
    return { model, scale, offset };
  }, [scene]);

  // Illustrative whole-heart pulse, not a simulation of chamber timing.
  useFrame((_, delta) => {
    if (!playing || !beat.current) return;
    time.current += delta;
    const phase = (time.current * (BPM / 60)) % 1;
    const pulse = (at: number) => Math.exp(-(((phase - at) / 0.07) ** 2));
    beat.current.scale.setScalar(1 - 0.025 * pulse(0.15) - 0.055 * pulse(0.38));
  });

  return (
    <group ref={beat}>
      <group scale={scale}>
        <primitive object={model} position={offset} />
      </group>
    </group>
  );
}

useGLTF.preload(URL);
