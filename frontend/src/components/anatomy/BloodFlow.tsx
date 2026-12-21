"use client";

import { Pause, Play } from "lucide-react";
import { useEffect, useState } from "react";

const BLUE = "#5b9bff";
const RED = "#ff6b6b";

const STAGES = [
  {
    title: "Blood enters the right side",
    text: "Oxygen-poor blood from the body arrives through the superior and inferior venae cavae into the right atrium, then passes the tricuspid valve into the right ventricle.",
    color: BLUE,
    paths: ["M100 338 H40 V145 H70", "M110 170 V210"],
  },
  {
    title: "Right ventricle to lungs",
    text: "The right ventricle pumps through the pulmonary valve into the pulmonary artery. In the lungs, blood releases carbon dioxide and picks up oxygen.",
    color: BLUE,
    paths: ["M70 240 H55 V30 H100"],
  },
  {
    title: "Blood returns to the left side",
    text: "Oxygen-rich blood flows through the pulmonary veins into the left atrium, then passes the mitral valve into the left ventricle.",
    color: RED,
    paths: ["M220 30 H280 V145 H250", "M210 170 V210"],
  },
  {
    title: "Left ventricle to body",
    text: "The left ventricle pumps through the aortic valve into the aorta, which carries oxygen-rich blood around the body.",
    color: RED,
    paths: ["M250 240 H280 V338 H220"],
  },
];

const BOXES = [
  [100, 10, 120, 40, "Lungs"],
  [70, 120, 80, 50, "R. atrium"],
  [70, 210, 80, 60, "R. ventricle"],
  [170, 120, 80, 50, "L. atrium"],
  [170, 210, 80, 60, "L. ventricle"],
  [100, 318, 120, 40, "Body"],
] as const;

const button =
  "flex min-h-11 items-center gap-2 rounded-md border border-slate-600 px-4 text-sm hover:border-cyan-300";

export default function BloodFlow() {
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(
    () => !window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  const stage = STAGES[step];
  const move = (by: number) => {
    setPlaying(false);
    setStep((s) => (s + by + STAGES.length) % STAGES.length);
  };

  useEffect(() => {
    if (!playing) return;
    const timer = setInterval(() => setStep((s) => (s + 1) % STAGES.length), 6000);
    return () => clearInterval(timer);
  }, [playing]);

  return (
    <div>
      <style>{"@keyframes flow { to { stroke-dashoffset: -24; } }"}</style>
      <svg viewBox="0 0 320 370" className="mx-auto w-full max-w-sm" role="img" aria-label={stage.title}>
        {STAGES.flatMap((s) => s.paths).map((d) => (
          <path key={d} d={d} fill="none" stroke="#33445e" strokeWidth="4" />
        ))}
        {stage.paths.map((d) => (
          <path
            key={d}
            d={d}
            fill="none"
            stroke={stage.color}
            strokeWidth="6"
            strokeDasharray="12 12"
            style={{ animation: playing ? "flow 0.8s linear infinite" : "none" }}
          />
        ))}
        {stage.paths.map((d) => {
          const [, x, y] = d.match(/M(\d+) (\d+)/)!;
          return <circle key={d} cx={x} cy={y} r="5" fill="white" />;
        })}
        {BOXES.map(([x, y, w, h, label]) => (
          <g key={label}>
            <rect x={x} y={y} width={w} height={h} rx="6" fill="#16243b" stroke="#64748b" />
            <text x={x + w / 2} y={y + h / 2 + 4} textAnchor="middle" fontSize="12" fill="#e6eef8">
              {label}
            </text>
          </g>
        ))}
      </svg>
      <p className="text-center text-xs text-slate-400">
        Simplified diagram, seen from the front: the heart’s right side is on your left. The white dot
        marks where each path starts. Blue is oxygen-poor, red is oxygen-rich.
      </p>

      <div aria-live="polite" className="my-3 rounded-md bg-slate-800/60 p-4">
        <h3 className="font-semibold text-cyan-300">
          {step + 1} of {STAGES.length}: {stage.title}
        </h3>
        <p className="mt-2 text-sm">{stage.text}</p>
      </div>

      <div className="flex justify-center gap-2">
        <button className={button} onClick={() => move(-1)}>Previous</button>
        <button className={button} onClick={() => setPlaying((p) => !p)}>
          {playing ? <Pause size={16} /> : <Play size={16} />}
          {playing ? "Pause" : "Play"}
        </button>
        <button className={button} onClick={() => move(1)}>Next</button>
      </div>
    </div>
  );
}
