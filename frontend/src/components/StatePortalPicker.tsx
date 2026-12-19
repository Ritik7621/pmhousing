"use client";
import { useState } from "react";
import { ExternalLink } from "lucide-react";
import { NATIONAL_LINKS, STATE_PORTALS } from "@/lib/certificates";

const sel = "h-11 w-full rounded-xl border border-slate-300 bg-white px-3 text-sm outline-none focus:border-blue-600 focus:ring-4 focus:ring-blue-100";

// Pick your state, get the official portal link
export default function StatePortalPicker() {
  const [state, setState] = useState("");
  const hit = STATE_PORTALS.find((p) => p.state === state);
  return (
    <div>
      <label htmlFor="state-pick" className="mb-1.5 block text-sm font-semibold text-slate-800">Your state</label>
      <select id="state-pick" value={state} onChange={(e) => setState(e.target.value)} className={sel}>
        <option value="">Choose your state</option>
        {STATE_PORTALS.map((p) => <option key={p.state} value={p.state}>{p.state}</option>)}
        <option value="other">Another state or UT</option>
      </select>
      <div aria-live="polite" className="mt-4">
        {hit && (
          <div className="rounded-xl bg-blue-50 p-4">
            <p className="text-sm text-slate-600">Official portal for {hit.state}</p>
            <p className="font-bold text-navy-900">{hit.portal}</p>
            <a href={hit.url} target="_blank" rel="noopener noreferrer" className="btn-primary mt-3 w-full">Open official portal <ExternalLink size={16} /></a>
            <p className="mt-2 break-all text-xs text-slate-500">{hit.url.replace("https://", "")}</p>
          </div>
        )}
        {state === "other" && (
          <div className="rounded-xl bg-slate-50 p-4 text-sm text-slate-700">
            <p>We have not listed your state yet. Two safe ways to find the official site:</p>
            <ul className="mt-2 list-disc space-y-1 pl-5">
              <li>Open the National Portal of India and search for the service.</li>
              <li>Search for your state name with &quot;e-District&quot; and open only a site that ends in .gov.in or .nic.in.</li>
            </ul>
            {NATIONAL_LINKS.map((l) => <a key={l.url} href={l.url} target="_blank" rel="noopener noreferrer" className="btn-ghost mt-3 w-full">{l.label} <ExternalLink size={16} /></a>)}
          </div>
        )}
      </div>
    </div>
  );
}
