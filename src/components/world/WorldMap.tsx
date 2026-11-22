"use client";

import { useState } from "react";
import { REGION_BY_SLUG } from "@/data/regions";
import { useTravel } from "@/components/world/TransitionDirector";
import { useAudio } from "@/lib/audio/AudioProvider";

/**
 * Minimal world map (redesign §2): exactly eight primary destinations —
 * one per main portfolio category. Canonical spatial relationships retained;
 * original drawing, no game map imagery.
 */
const DESTINATIONS = [
  { slug: "dirtmouth", category: "Home", desc: "Main identity" },
  { slug: "greenpath", category: "About", desc: "Personal profile" },
  { slug: "crystal-peak", category: "Skills", desc: "Technical skills & tools" },
  { slug: "forgotten-crossroads", category: "Blog", desc: "Articles & writeups" },
  { slug: "white-palace", category: "Projects", desc: "Projects & case studies" },
  { slug: "ancient-basin", category: "ForensIQ / DFIR", desc: "Graduation project" },
  { slug: "city-of-tears", category: "Research", desc: "Security research" },
  { slug: "kingdoms-edge", category: "Contact", desc: "Contact & external profiles" },
] as const;

// canonical-ish positions for the eight destinations (fractions)
const POS: Record<string, { x: number; y: number }> = {
  "dirtmouth": { x: 0.47, y: 0.2 },
  "greenpath": { x: 0.2, y: 0.44 },
  "crystal-peak": { x: 0.72, y: 0.12 },
  "forgotten-crossroads": { x: 0.44, y: 0.36 },
  "white-palace": { x: 0.48, y: 0.86 },
  "ancient-basin": { x: 0.54, y: 0.66 },
  "city-of-tears": { x: 0.64, y: 0.38 },
  "kingdoms-edge": { x: 0.86, y: 0.5 },
};

// thin illustrated paths between adjacent destinations
const LINKS: Array<[string, string, "solid" | "dotted" | "dream"]> = [
  ["dirtmouth", "forgotten-crossroads", "solid"],
  ["dirtmouth", "crystal-peak", "dotted"],
  ["forgotten-crossroads", "greenpath", "solid"],
  ["forgotten-crossroads", "city-of-tears", "solid"],
  ["city-of-tears", "kingdoms-edge", "solid"],
  ["city-of-tears", "ancient-basin", "solid"],
  ["ancient-basin", "white-palace", "dream"],
];

export default function WorldMap({ onClose }: { onClose: () => void }) {
  const { travel } = useTravel();
  const { playNavigationClick } = useAudio();
  const [hovered, setHovered] = useState<string | null>(null);

  const px = (f: number) => f * 920 + 40;
  const py = (f: number) => f * 560 + 40;

  return (
    <div className="fixed inset-0 z-[95] overflow-auto" style={{ background: "rgba(4,6,10,0.95)" }} role="dialog" aria-label="World map — eight destinations">
      <div className="hk-container py-10">
        <div className="flex items-baseline justify-between gap-4">
          <h2 className="region-title !text-2xl md:!text-3xl">World Map</h2>
          <div className="flex items-center gap-3">
            <button
              onClick={() => { playNavigationClick(); travel("/dirtmouth"); onClose(); }}
              className="hk-frame px-4 py-2 font-display text-[11.5px] tracking-[0.18em] hover:bg-white/5 transition-colors"
              style={{ color: "var(--bone)" }}
            >
              ← BACK TO HOME
            </button>
            <button onClick={onClose} className="text-sm tracking-[0.2em] uppercase" style={{ color: "var(--dim)" }} aria-label="Close map">
              close ✕
            </button>
          </div>
        </div>
        <p className="prose-hk text-sm mt-2 mb-6 measure-tight">
          Eight destinations, one kingdom. Hover a marker for its category; click to travel.
        </p>

        <div className="grid lg:grid-cols-[1.2fr_0.8fr] gap-6 items-start">
          <svg viewBox="0 0 1000 640" className="w-full hk-frame" style={{ background: "rgba(8,11,16,0.55)" }}>
            {/* soft kingdom silhouette (original) */}
            <path
              d="M220 90 Q300 40 420 55 Q540 25 660 50 Q790 40 850 100 Q920 160 890 250 Q950 330 890 410 Q920 500 820 540 Q700 600 560 580 Q430 620 320 580 Q200 560 170 480 Q110 420 130 340 Q90 250 140 180 Q160 120 220 90 Z"
              fill="rgba(20,27,38,0.7)" stroke="rgba(240,237,228,0.14)" strokeWidth="1.5"
            />
            {/* paths */}
            {LINKS.map(([a, b, kind]) => {
              const ra = POS[a]; const rb = POS[b];
              if (!ra || !rb) return null;
              return (
                <line
                  key={`${a}-${b}`}
                  x1={px(ra.x)} y1={py(ra.y)} x2={px(rb.x)} y2={py(rb.y)}
                  stroke={kind === "dream" ? "rgba(200,180,90,0.45)" : kind === "dotted" ? "rgba(140,200,216,0.5)" : "rgba(240,237,228,0.28)"}
                  strokeDasharray={kind === "dream" ? "3 6" : kind === "dotted" ? "1 7" : undefined}
                  strokeWidth={kind === "solid" ? 1.4 : 2}
                  strokeLinecap="round"
                />
              );
            })}
            {/* markers */}
            {DESTINATIONS.map((d) => {
              const r = REGION_BY_SLUG[d.slug];
              const p = POS[d.slug];
              if (!r || !p) return null;
              const active = hovered === d.slug;
              return (
                <g
                  key={d.slug}
                  transform={`translate(${px(p.x)}, ${py(p.y)})`}
                  className="cursor-pointer"
                  onMouseEnter={() => setHovered(d.slug)}
                  onMouseLeave={() => setHovered(null)}
                  onClick={() => { playNavigationClick(); onClose(); travel(`/${d.slug}`); }}
                  role="button"
                  aria-label={`${r.name} — ${d.category}`}
                >
                  <circle r="26" fill="transparent" />
                  <circle r={active ? 11 : 8} fill={r.palette.accent} opacity={active ? 1 : 0.85} stroke="rgba(0,0,0,0.55)" strokeWidth="1.5"
                    style={{ transition: "r 0.3s var(--ease-out), opacity 0.3s" }} />
                  <circle r={active ? 17 : 13} fill="none" stroke={r.palette.accent} strokeOpacity={active ? 0.7 : 0.3} strokeWidth="1" />
                  <text y="30" textAnchor="middle" fontSize="15" fontFamily="var(--font-display, serif)" fill="rgba(240,237,228,0.94)"
                    style={{ paintOrder: "stroke", stroke: "rgba(0,0,0,0.75)", strokeWidth: 3 }}>
                    {r.name}
                  </text>
                  <text y="46" textAnchor="middle" fontSize="10" letterSpacing="2" fontFamily="var(--font-mono, monospace)" fill={active ? r.palette.accent : "rgba(119,115,106,0.9)"}
                    style={{ paintOrder: "stroke", stroke: "rgba(0,0,0,0.75)", strokeWidth: 3, textTransform: "uppercase" }}>
                    {d.category.toUpperCase()}
                  </text>
                </g>
              );
            })}
          </svg>

          {/* destination list — hover syncs with map, click travels */}
          <div className="hk-frame p-5">
            <p className="landing-eyebrow mb-3">Destinations</p>
            <ul className="space-y-1.5">
              {DESTINATIONS.map((d) => {
                const r = REGION_BY_SLUG[d.slug];
                if (!r) return null;
                const active = hovered === d.slug;
                return (
                  <li key={d.slug}>
                    <button
                      className="w-full text-left px-3 py-2.5 border transition-colors"
                      style={{
                        borderColor: active ? "var(--hairline-strong)" : "var(--hairline)",
                        background: active ? "rgba(240,237,228,0.04)" : "transparent",
                      }}
                      onMouseEnter={() => setHovered(d.slug)}
                      onMouseLeave={() => setHovered(null)}
                      onClick={() => { playNavigationClick(); onClose(); travel(`/${d.slug}`); }}
                    >
                      <span className="flex items-baseline justify-between gap-3">
                        <span className="font-display text-[14.5px] tracking-[0.05em]" style={{ color: "var(--bone)" }}>{r.name}</span>
                        <span className="font-mono-hk text-[10px] tracking-[0.18em] uppercase" style={{ color: r.palette.accent }}>{d.category}</span>
                      </span>
                      <span className="block text-[12px] mt-0.5" style={{ color: "var(--dim)" }}>{d.desc}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        <p className="mt-4 text-[11.5px]" style={{ color: "var(--dim)" }}>
          Original schematic — geography simplified; relationships follow the canonical map. The map stays secondary: the homepage leads.
        </p>
      </div>
    </div>
  );
}
