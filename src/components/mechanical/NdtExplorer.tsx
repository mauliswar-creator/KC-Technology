"use client";

import { useState } from "react";
import { ndtMethods } from "@/data/mechanical";
import { cn } from "@/lib/utils";

/** Simple schematic per method: probe/source, test piece, flaw and the signal path. */
function Diagram({ code }: { code: string }) {
  const piece = <rect x="20" y="70" width="260" height="60" rx="4" className="fill-slate-200 stroke-slate-400" />;
  const flaw = <path d="M150 85 l6 12 -4 10 6 12" className="stroke-red-500" strokeWidth="2.5" fill="none" />;
  const common = { viewBox: "0 0 300 160", className: "h-auto w-full", role: "img" as const };
  switch (code) {
    case "VT":
      return (
        <svg {...common} aria-label="Visual testing: inspector's eye views a surface flaw">
          {piece}{flaw}
          <circle cx="150" cy="25" r="12" className="fill-white stroke-mech" strokeWidth="2" />
          <circle cx="150" cy="25" r="4" className="fill-mech" />
          <path d="M150 37 L150 82" className="ndt-wave stroke-lime" strokeWidth="2" strokeDasharray="5 5" />
        </svg>
      );
    case "PT":
      return (
        <svg {...common} aria-label="Penetrant testing: dye seeps into a surface crack and bleeds out through developer">
          {piece}
          <rect x="20" y="62" width="260" height="8" className="fill-white stroke-slate-300" />
          <path d="M150 70 l4 14 -3 10" className="stroke-red-600" strokeWidth="5" fill="none" />
          <ellipse cx="150" cy="60" rx="18" ry="7" className="ndt-pulse fill-red-500/70" />
          <text x="20" y="55" className="fill-slate-500 text-[10px]">developer layer</text>
        </svg>
      );
    case "MT":
      return (
        <svg {...common} aria-label="Magnetic particle testing: flux leaks at a crack and attracts particles">
          {piece}{flaw}
          <path d="M30 100 H140 M162 100 H270" className="stroke-secondary" strokeWidth="1.5" strokeDasharray="4 4" />
          <path d="M140 100 Q151 55 162 100" className="ndt-wave stroke-secondary" strokeWidth="1.5" fill="none" />
          {[0, 1, 2, 3, 4].map((i) => <circle key={i} cx={142 + i * 4} cy={64 - (i % 2) * 3} r="2" className="ndt-pulse fill-slate-800" />)}
          <text x="20" y="150" className="fill-slate-500 text-[10px]">N</text><text x="272" y="150" className="fill-slate-500 text-[10px]">S</text>
        </svg>
      );
    case "UT":
      return (
        <svg {...common} aria-label="Ultrasonic testing: probe sends a sound pulse that reflects from an internal flaw">
          {piece}
          <rect x="135" y="104" width="30" height="6" className="fill-red-500" />
          <rect x="132" y="52" width="36" height="18" rx="3" className="fill-mech" />
          <path d="M150 70 V104 M150 104 V70" className="ndt-wave stroke-lime" strokeWidth="2.5" strokeDasharray="6 4" />
          <polyline points="200,40 215,40 218,15 221,40 245,40 248,25 251,40 280,40" className="stroke-secondary" strokeWidth="2" fill="none" />
          <text x="200" y="55" className="fill-slate-500 text-[10px]">A-scan echo</text>
        </svg>
      );
    case "RT":
      return (
        <svg {...common} aria-label="Radiographic testing: radiation passes through the part onto a film, showing a flaw">
          <circle cx="150" cy="18" r="9" className="fill-amber-400" />
          {[-60, -30, 0, 30, 60].map((dx) => <path key={dx} d={`M150 27 L${150 + dx} 70`} className="ndt-wave stroke-amber-500" strokeWidth="1.5" strokeDasharray="4 4" />)}
          {piece}
          <circle cx="150" cy="100" r="7" className="fill-slate-50 stroke-red-500" strokeWidth="2" />
          <rect x="20" y="138" width="260" height="14" className="fill-slate-800" />
          <circle cx="150" cy="145" r="4" className="ndt-pulse fill-white" />
        </svg>
      );
    default:
      return (
        <svg {...common} aria-label="Eddy current testing: a coil induces eddy currents that are disturbed by a flaw">
          {piece}{flaw}
          <rect x="128" y="40" width="44" height="20" rx="4" className="fill-mech" />
          {[0, 1, 2].map((i) => <ellipse key={i} cx="150" cy="82" rx={20 + i * 14} ry={6 + i * 3} className="ndt-pulse stroke-secondary" fill="none" strokeWidth="1.5" style={{ animationDelay: `${i * 0.3}s` }} />)}
        </svg>
      );
  }
}

export function NdtExplorer() {
  const [active, setActive] = useState(0);
  const m = ndtMethods[active];
  return (
    <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
      <div role="tablist" aria-label="NDT methods" className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {ndtMethods.map((n, i) => (
          <button
            key={n.code}
            role="tab"
            id={`ndt-tab-${n.code}`}
            aria-selected={active === i}
            aria-controls="ndt-panel"
            onClick={() => setActive(i)}
            className={cn(
              "group rounded-2xl border p-4 text-left transition duration-300",
              active === i ? "border-mech bg-mech text-white shadow-lg" : "border-slate-200 bg-white hover:-translate-y-1 hover:border-mech/40 hover:shadow-soft",
            )}
          >
            <span className={cn("font-display text-2xl font-extrabold", active === i ? "text-lime" : "text-mech")}>{n.code}</span>
            <span className={cn("mt-1 block text-sm font-medium", active === i ? "text-slate-100" : "text-slate-600")}>{n.name}</span>
          </button>
        ))}
      </div>
      <div id="ndt-panel" role="tabpanel" aria-labelledby={`ndt-tab-${m.code}`} key={m.code} className="anim-fade-up card p-6 sm:p-8">
        <div className="rounded-2xl bg-light/60 p-4"><Diagram code={m.code} /></div>
        <h3 className="mt-6 text-2xl font-bold">{m.code} – {m.name}</h3>
        <dl className="mt-4 space-y-3 text-sm">
          <div><dt className="font-semibold text-mech">Principle</dt><dd className="mt-1 text-muted">{m.principle}</dd></div>
          <div><dt className="font-semibold text-mech">Typically detects</dt><dd className="mt-1 text-muted">{m.detects}</dd></div>
        </dl>
        <p className="mt-4 text-xs text-slate-400">Schematic illustration for learning purposes.</p>
      </div>
    </div>
  );
}
