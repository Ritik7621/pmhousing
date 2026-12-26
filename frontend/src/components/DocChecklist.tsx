"use client";
import { useState } from "react";
import type { DocGroup } from "@/lib/documentGuides";

// Tick the papers you already have. Nothing is saved or sent anywhere.
export default function DocChecklist({ groups, label = "ready" }: { groups: DocGroup[]; label?: string }) {
  const [done, setDone] = useState<Record<string, boolean>>({});
  const total = groups.reduce((a, g) => a + g.items.length, 0);
  const count = Object.values(done).filter(Boolean).length;
  return (
    <div>
      <div className="flex items-center gap-3 text-sm">
        <div role="progressbar" aria-label={`Items ${label}`} aria-valuemin={0} aria-valuemax={total} aria-valuenow={count} className="h-2 flex-1 overflow-hidden rounded-full bg-slate-200">
          <div className="h-full rounded-full bg-emerald-500 transition-all" style={{ width: `${total ? (count / total) * 100 : 0}%` }} />
        </div>
        <span className="shrink-0 font-semibold text-slate-700">{count} of {total} {label}</span>
      </div>
      <p className="mt-1 text-xs text-slate-500">Tick what applies to you. This stays on your screen only; nothing is saved.</p>
      <div className="mt-5 space-y-5">
        {groups.map((g, gi) => (
          <fieldset key={g.title} className="rounded-2xl border border-slate-200 bg-white p-5">
            <legend className="px-1 text-base font-bold text-navy-900">{g.title}</legend>
            {g.hint && <p className="-mt-1 mb-2 text-sm text-slate-500">{g.hint}</p>}
            <ul className="space-y-2.5">
              {g.items.map((it, ii) => {
                const id = `doc-${gi}-${ii}`;
                return (
                  <li key={id} className="flex items-start gap-3">
                    <input id={id} type="checkbox" checked={!!done[id]} onChange={(e) => setDone((d) => ({ ...d, [id]: e.target.checked }))} className="mt-1 h-4 w-4 shrink-0 rounded border-slate-300 accent-blue-700" />
                    <label htmlFor={id} className="cursor-pointer text-[15px] leading-snug text-slate-800">
                      <span className={done[id] ? "text-slate-500 line-through" : "font-medium"}>{it.t}</span>
                      {it.n && <span className="block text-sm text-slate-500">{it.n}</span>}
                    </label>
                  </li>
                );
              })}
            </ul>
          </fieldset>
        ))}
      </div>
    </div>
  );
}
