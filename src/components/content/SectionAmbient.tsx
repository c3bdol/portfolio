"use client";

import { useMemo } from "react";

export type AmbientKind =
  | "leaf" | "spore" | "rain" | "ash" | "crystal" | "essence" | "void" | "petal" | "mote";

/** deterministic PRNG so server and client render identical particles */
function mulberry32(seed: number) {
  return () => {
    seed |= 0; seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const STYLES: Record<AmbientKind, { colors: string[]; shape: (s: number) => React.CSSProperties; cls: string; dur: [number, number] }> = {
  leaf: { colors: ["#8fd05a", "#5a9e3c", "#c8e07a"], cls: "amb-fall", dur: [7, 12], shape: (s) => ({ width: s, height: s * 0.6, borderRadius: "70% 30% 60% 40%", background: "currentColor" }) },
  petal: { colors: ["#f4faf0", "#d8e6dc"], cls: "amb-fall", dur: [9, 14], shape: (s) => ({ width: s, height: s * 0.7, borderRadius: "60% 40% 55% 45%", background: "currentColor" }) },
  spore: { colors: ["#d8f0b8", "#a8e08a"], cls: "amb-rise", dur: [9, 15], shape: (s) => ({ width: s, height: s, boxShadow: "0 0 8px 2px currentColor", background: "currentColor" }) },
  essence: { colors: ["#e8f0ff", "#c8d8f0"], cls: "amb-rise", dur: [10, 16], shape: (s) => ({ width: s, height: s, boxShadow: "0 0 10px 3px currentColor", background: "currentColor" }) },
  rain: { colors: ["#8fb4d8", "#b8d4ec"], cls: "amb-rain", dur: [0.9, 1.5], shape: (s) => ({ width: Math.max(1, s * 0.22), height: s * 9, borderRadius: 2, background: "currentColor" }) },
  ash: { colors: ["#e8b478", "#b8895a", "#8a6844"], cls: "amb-fall", dur: [6, 11], shape: (s) => ({ width: s, height: s * 0.8, borderRadius: "40% 60% 50% 50%", background: "currentColor" }) },
  crystal: { colors: ["#8ae8f4", "#e0fbff"], cls: "amb-float", dur: [5, 9], shape: (s) => ({ width: s, height: s, transform: "rotate(45deg)", boxShadow: "0 0 6px 1px currentColor", background: "currentColor" }) },
  void: { colors: ["#3a4260", "#8a94b8"], cls: "amb-rise", dur: [8, 14], shape: (s) => ({ width: s, height: s, boxShadow: "0 0 0 0.5px rgba(232,244,255,0.35)", background: "currentColor" }) },
  mote: { colors: ["#cfe3f5", "#e8f4ff"], cls: "amb-float", dur: [6, 11], shape: (s) => ({ width: s, height: s, background: "currentColor" }) },
};

/**
 * Lightweight per-section environmental particles (CSS only, deterministic,
 * reduced-motion safe via the global media query).
 */
export default function SectionAmbient({ kind, count = 14, seed = 7 }: { kind: AmbientKind; count?: number; seed?: number }) {
  const parts = useMemo(() => {
    const rnd = mulberry32(seed * 1000 + count);
    const st = STYLES[kind];
    return Array.from({ length: count }, (_, i) => {
      const s = 2 + rnd() * 3.4;
      return {
        id: i,
        left: rnd() * 100,
        top: rnd() * 100,
        size: s,
        color: st.colors[i % st.colors.length],
        dur: st.dur[0] + rnd() * (st.dur[1] - st.dur[0]),
        delay: -rnd() * 12,
        op: 0.25 + rnd() * 0.45,
      };
    });
  }, [kind, count, seed]);

  const st = STYLES[kind];

  return (
    <div className="ambient" aria-hidden>
      {parts.map((p) => (
        <span
          key={p.id}
          className={st.cls}
          style={{
            ...st.shape(p.size),
            left: `${p.left}%`,
            top: `${p.top}%`,
            color: p.color,
            animationDuration: `${p.dur}s`,
            animationDelay: `${p.delay}s`,
            "--amb-op": p.op,
          } as React.CSSProperties}
        />
      ))}
    </div>
  );
}
