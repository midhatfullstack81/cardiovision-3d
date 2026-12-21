export const DEMO_RATE = 250; // samples per second

// Synthetic waveform built from bell curves. It is not patient data.
export function syntheticEcg(seconds = 6, bpm = 72): number[] {
  const waves = [
    // [position in beat, width, height in mV]
    [0.18, 0.025, 0.12],
    [0.33, 0.008, -0.1],
    [0.36, 0.011, 1.0],
    [0.39, 0.009, -0.22],
    [0.62, 0.045, 0.3],
  ];
  return Array.from({ length: seconds * DEMO_RATE }, (_, i) => {
    const phase = ((i / DEMO_RATE) * (bpm / 60)) % 1;
    return waves.reduce((v, [at, w, h]) => v + h * Math.exp(-(((phase - at) / w) ** 2) / 2), 0);
  });
}

// Accepts one number per line, or comma-separated rows where the last column is the voltage.
export function parseEcgCsv(text: string): number[] {
  const values: number[] = [];
  for (const line of text.split(/\r?\n/)) {
    const cell = line.split(",").pop()?.trim();
    if (!cell) continue;
    const value = Number(cell);
    if (Number.isFinite(value)) values.push(value);
    else if (values.length > 0) throw new Error(`“${cell.slice(0, 20)}” is not a number.`);
  }
  if (values.length < 2) throw new Error("The file has no voltage values.");
  return values;
}
