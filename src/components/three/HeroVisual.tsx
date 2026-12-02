"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";

// three.js is only downloaded on the client and only for the hero, keeping other pages light.
const HeroScene = dynamic(() => import("./HeroScene"), {
  ssr: false,
  loading: () => <CoreFallback />,
});

function CoreFallback() {
  return (
    <div className="grid size-full place-items-center" aria-hidden>
      <div className="relative size-56">
        <div className="absolute inset-0 animate-spin-slow rounded-full border border-cyan/40" />
        <div className="absolute inset-8 rounded-full bg-gradient-to-br from-primary to-cyan opacity-70 blur-2xl" />
      </div>
    </div>
  );
}

function supportsWebGL() {
  try {
    const c = document.createElement("canvas");
    return !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    return false;
  }
}

export function HeroVisual() {
  const reduce = useReducedMotion() ?? false;
  const [state, setState] = useState<{ ready: boolean; webgl: boolean; compact: boolean }>({
    ready: false,
    webgl: false,
    compact: false,
  });

  useEffect(() => {
    setState({ ready: true, webgl: supportsWebGL(), compact: window.innerWidth < 768 });
  }, []);

  if (!state.ready || !state.webgl) return <CoreFallback />;
  return <HeroScene reduced={reduce} compact={state.compact} />;
}
