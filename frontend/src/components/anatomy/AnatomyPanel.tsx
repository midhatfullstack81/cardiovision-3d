"use client";

import { useState } from "react";
import { structures as builtIn } from "@/lib/anatomy";
import { useApi } from "@/services/api";

const GROUPS = ["Chamber", "Great vessel", "Valve", "Wall"] as const;

export default function AnatomyPanel() {
  const [id, setId] = useState<string | null>(null);
  const structures = useApi("/anatomy", builtIn);
  const selected = structures.find((s) => s.id === id);

  return (
    <div>
      <h2 className="text-lg font-semibold">Anatomy</h2>
      <p className="mt-1 text-sm text-slate-400">
        Choose a structure to read about it. This model is one piece, so parts are not highlighted.
      </p>

      <div aria-live="polite" className="my-4 rounded-md bg-slate-800/60 p-4">
        {selected ? (
          <>
            <h3 className="font-semibold text-cyan-300">{selected.name}</h3>
            <p className="mt-2 text-sm">{selected.description}</p>
            <h4 className="mt-3 text-sm font-semibold">Role in circulation</h4>
            <p className="text-sm">{selected.role}</p>
            <button className="mt-3 min-h-11 text-sm underline" onClick={() => setId(null)}>
              Clear selection
            </button>
          </>
        ) : (
          <p className="text-sm text-slate-400">No structure selected.</p>
        )}
      </div>

      {GROUPS.map((group) => (
        <section key={group} className="mb-4">
          <h3 className="mb-2 text-sm text-slate-400">{group}</h3>
          <div className="flex flex-wrap gap-2">
            {structures
              .filter((s) => s.group === group)
              .map((s) => (
                <button
                  key={s.id}
                  aria-pressed={s.id === id}
                  onClick={() => setId(s.id)}
                  className="min-h-11 rounded-md border border-slate-600 px-3 text-sm hover:border-cyan-300 aria-pressed:border-cyan-300 aria-pressed:bg-cyan-950"
                >
                  {s.name}
                </button>
              ))}
          </div>
        </section>
      ))}
    </div>
  );
}
