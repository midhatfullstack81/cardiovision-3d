"use client";

import { Html, OrbitControls } from "@react-three/drei";
import Link from "next/link";
import { Canvas } from "@react-three/fiber";
import { Maximize, Pause, Play, RotateCcw } from "lucide-react";
import { Component, ReactNode, Suspense, useRef, useState, ComponentRef } from "react";
import SidePanel from "../anatomy/SidePanel";
import HeartModel from "./HeartModel";

class ModelBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    if (!this.state.failed) return this.props.children;
    return (
      <p className="p-6">
        The heart could not be displayed. Check that public/models/heart/heart.glb exists and that
        your browser supports WebGL, then reload.
      </p>
    );
  }
}

const VIEWS: Record<string, [number, number, number]> = {
  Front: [0, 0, 5],
  Back: [0, 0, -5],
  Side: [5, 0, 0],
  Top: [0, 5, 0.01],
};

const button =
  "flex min-h-11 items-center gap-2 rounded-md border border-slate-600 px-4 text-sm hover:border-cyan-300";

export default function HeartViewer() {
  const [playing, setPlaying] = useState(
    () => !window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  const controls = useRef<ComponentRef<typeof OrbitControls>>(null);
  const stage = useRef<HTMLElement>(null);

  const show = (name: string) => {
    const c = controls.current;
    if (!c) return;
    c.object.position.set(...VIEWS[name]);
    c.target.set(0, 0, 0);
    c.update();
  };

  const toggleFullscreen = () => {
    if (document.fullscreenElement) document.exitFullscreen();
    else stage.current?.requestFullscreen();
  };

  return (
    <main ref={stage} className="flex min-h-dvh flex-col overflow-y-auto bg-[#0a1424] lg:h-dvh lg:flex-row">
      <div className="flex h-dvh shrink-0 flex-col lg:h-full lg:min-w-0 lg:flex-1">
      <header className="px-5 py-4">
        <h1 className="text-xl font-semibold">CardioVision 3D</h1>
        <Link href="/diseases" className="text-sm underline">Disease library</Link>
        <Link href="/ecg" className="ml-4 text-sm underline">ECG viewer</Link>
        <p className="text-sm text-slate-400">
          Drag to rotate, scroll or pinch to zoom. Educational visualization, not for diagnosis.
        </p>
      </header>

      <div className="min-h-0 flex-1">
        <ModelBoundary>
          <Canvas camera={{ position: VIEWS.Front, fov: 40 }} dpr={[1, 2]}>
            <ambientLight intensity={0.8} />
            <directionalLight position={[3, 4, 5]} intensity={2.5} />
            <directionalLight position={[-4, 1, -3]} intensity={1.5} color="#8fdcff" />
            <Suspense fallback={<Html center>Loading heart…</Html>}>
              <HeartModel playing={playing} />
            </Suspense>
            <OrbitControls ref={controls} enablePan={false} minDistance={2.5} maxDistance={9} />
          </Canvas>
        </ModelBoundary>
      </div>

      <div className="flex flex-wrap justify-center gap-2 px-5 py-4">
        <button className={button} onClick={() => setPlaying((p) => !p)}>
          {playing ? <Pause size={16} /> : <Play size={16} />}
          {playing ? "Pause" : "Play"}
        </button>
        {Object.keys(VIEWS).map((name) => (
          <button key={name} className={button} onClick={() => show(name)}>
            {name}
          </button>
        ))}
        <button className={button} onClick={() => show("Front")}>
          <RotateCcw size={16} /> Reset
        </button>
        <button className={button} onClick={toggleFullscreen}>
          <Maximize size={16} /> Fullscreen
        </button>
      </div>
      <p className="px-5 pb-3 text-center text-xs text-slate-400">
        Model: “Anatomical Heart” by{" "}
        <a className="underline" href="https://vinish.dev/free-3d-models/">vinish.dev</a>, CC BY 4.0.
        Display stand hidden.
      </p>
      </div>
      <SidePanel />
    </main>
  );
}
