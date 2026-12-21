"use client";

import Link from "next/link";
import { useState } from "react";
import { Condition, conditions as builtIn, healthy as builtInHealthy } from "@/lib/diseases";
import { useApi } from "@/services/api";

const BUILT_IN = [builtInHealthy, ...builtIn];

const FIELDS = [
  ["description", "Description"],
  ["anatomy", "Relevant anatomy"],
  ["risks", "Common risk factors"],
  ["symptoms", "Typical symptoms"],
  ["explanation", "How it works"],
] as const;

function Card({ item }: { item: Condition }) {
  return (
    <article className="rounded-md border border-slate-700 p-5">
      <h2 className="text-lg font-semibold text-cyan-300">{item.name}</h2>
      {FIELDS.map(([key, label]) => (
        <div key={key} className="mt-3 text-sm">
          <h3 className="text-slate-400">{label}</h3>
          <p>{item[key]}</p>
        </div>
      ))}
      <h3 className="mt-3 text-sm text-slate-400">Sources</h3>
      {item.sources.map((s) => (
        <a key={s.url} href={s.url} target="_blank" rel="noreferrer" className="block text-sm underline">
          {s.label}
        </a>
      ))}
      <p className="mt-4 rounded-md border border-dashed border-slate-600 p-3 text-sm text-slate-400">
        {item.id === "healthy"
          ? "3D view: see the general exterior model on the heart page."
          : "Placeholder: no validated 3D model for this condition yet."}
      </p>
    </article>
  );
}

export default function DiseasesPage() {
  const [healthy, ...conditions] = useApi("/diseases", BUILT_IN);
  const [id, setId] = useState(builtIn[0].id);
  const selected = conditions.find((c) => c.id === id)!;

  return (
    <main className="mx-auto max-w-5xl p-5">
      <Link href="/heart" className="text-sm underline">Back to the 3D heart</Link>
      <h1 className="mt-3 text-2xl font-semibold">Disease library</h1>
      <p className="mt-1 text-sm text-slate-400">
        Educational summaries, not medical advice. Chest pain or sudden breathlessness needs emergency care.
      </p>
      <div className="my-5 flex flex-wrap gap-2">
        {conditions.map((c) => (
          <button
            key={c.id}
            aria-pressed={c.id === id}
            onClick={() => setId(c.id)}
            className="min-h-11 rounded-md border border-slate-600 px-3 text-sm aria-pressed:border-cyan-300 aria-pressed:bg-cyan-950"
          >
            {c.name}
          </button>
        ))}
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        <Card item={healthy} />
        <Card item={selected} />
      </div>
    </main>
  );
}
