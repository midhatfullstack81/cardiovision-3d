"use client";

import { useState } from "react";
import AnatomyPanel from "./AnatomyPanel";
import BloodFlow from "./BloodFlow";

export default function SidePanel() {
  const [tab, setTab] = useState<"Anatomy" | "Blood flow">("Anatomy");

  return (
    <aside className="border-t border-slate-700 p-5 lg:w-96 lg:overflow-y-auto lg:border-l lg:border-t-0">
      <div className="mb-4 flex gap-2">
        {(["Anatomy", "Blood flow"] as const).map((name) => (
          <button
            key={name}
            aria-pressed={tab === name}
            onClick={() => setTab(name)}
            className="min-h-11 flex-1 rounded-md border border-slate-600 text-sm aria-pressed:border-cyan-300 aria-pressed:bg-cyan-950"
          >
            {name}
          </button>
        ))}
      </div>
      {tab === "Anatomy" ? <AnatomyPanel /> : <BloodFlow />}
    </aside>
  );
}
