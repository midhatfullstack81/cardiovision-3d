"use client";

import Link from "next/link";
import { ChangeEvent, useState } from "react";
import { DEMO_RATE, parseEcgCsv, syntheticEcg } from "@/lib/ecg";
import { useApi } from "@/services/api";

const builtInDemo = { sample_rate_hz: DEMO_RATE, samples: syntheticEcg() };
const PX_PER_SECOND = 125; // grid: 25 px = 0.2 s
const PX_PER_MV = 100;
const MAX_SECONDS = 30;

export default function EcgPage() {
  const demo = useApi("/ecg/demo", builtInDemo);
  const [data, setData] = useState({ samples: [] as number[], name: "" });
  const [rate, setRate] = useState(DEMO_RATE);
  const [error, setError] = useState("");

  const upload = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    setError("");
    try {
      if (file.size > 5_000_000) throw new Error("The file is larger than 5 MB.");
      setData({ samples: parseEcgCsv(await file.text()), name: file.name });
    } catch (err) {
      setError(err instanceof Error ? err.message : "The file could not be read.");
    }
  };

  const fs = data.name ? rate : demo.sample_rate_hz;
  const shown = (data.name ? data.samples : demo.samples).slice(0, fs * MAX_SECONDS);
  let min = -1;
  let max = 1.5;
  for (const v of shown) {
    min = Math.max(-5, Math.min(min, v));
    max = Math.min(5, Math.max(max, v));
  }
  const width = Math.max(1, (shown.length / fs) * PX_PER_SECOND);
  const height = (max - min) * PX_PER_MV;
  const points = shown
    .map((v, i) => `${(i / fs) * PX_PER_SECOND},${(max - v) * PX_PER_MV}`)
    .join(" ");

  return (
    <main className="mx-auto max-w-5xl p-5">
      <Link href="/heart" className="text-sm underline">Back to the 3D heart</Link>
      <h1 className="mt-3 text-2xl font-semibold">ECG viewer</h1>
      <p className="mt-2 rounded-md border border-amber-400/60 p-3 text-sm">
        {data.name
          ? `Showing your file: ${data.name}. It stays in your browser and is not analyzed.`
          : "SYNTHETIC demonstration data. Not from a patient."}
      </p>

      <div className="mt-4 overflow-x-auto rounded-md border border-slate-700">
        <svg width={width} height={height} role="img" aria-label="ECG waveform">
          <defs>
            <pattern id="grid" width="25" height="50" patternUnits="userSpaceOnUse">
              <path d="M25 0H0V50" fill="none" stroke="#253755" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
          <polyline points={points} fill="none" stroke="#4fd1e8" strokeWidth="1.5" />
        </svg>
      </div>
      <p className="mt-2 text-xs text-slate-400">
        Each vertical grid line is 0.2 s; each horizontal line is 0.5 mV. Up to {MAX_SECONDS} s shown.
      </p>

      <section className="mt-5 text-sm">
        <h2 className="font-semibold">Upload a CSV file</h2>
        <p className="text-slate-400">One voltage in mV per line, or the voltage in the last column.</p>
        <label className="mt-3 block">
          Sampling rate (Hz){" "}
          <input
            type="number"
            min={50}
            max={2000}
            value={rate}
            onChange={(e) => setRate(Math.min(2000, Math.max(1, Number(e.target.value))))}
            className="ml-2 w-24 rounded border border-slate-600 bg-transparent p-2"
          />
        </label>
        <input type="file" accept=".csv,text/csv" onChange={upload} className="mt-3 block" />
        {error && <p role="alert" className="mt-2 text-red-300">{error}</p>}
        {data.name && (
          <button className="mt-3 underline" onClick={() => setData({ samples: [], name: "" })}>
            Show synthetic demo
          </button>
        )}
      </section>

      <section className="mt-5 rounded-md border border-dashed border-slate-600 p-4 text-sm">
        <h2 className="font-semibold">Analysis result</h2>
        <p className="text-slate-400">
          Not available. No validated model is connected, so this app does not detect or rule out any condition.
        </p>
      </section>
    </main>
  );
}
