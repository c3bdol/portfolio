"use client";

import type { Palette } from "@/lib/types";
import ParallaxLayer from "@/components/world/ParallaxLayer";

/**
 * Layer 01–03 + 07 — The Hive, original recreation of the golden comb-city:
 * hexagonal architecture of every size, translucent amber walls, honey
 * dripping from the cells, warm light pooling through the wax. Composition
 * notes: hollowknight.wiki/w/The_Hive (CC BY-SA text, paraphrased) — no game
 * art reproduced. Center-right kept open for the hive knight.
 */

/** Pointy-top hexagon polygon points (vertex at 12 o'clock). */
function hexPoints(cx: number, cy: number, r: number): string {
  const pts: string[] = [];
  for (let i = 0; i < 6; i++) {
    const a = (Math.PI / 180) * (60 * i - 90);
    pts.push(`${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`);
  }
  return pts.join(" ");
}

interface HexSpec { x: number; y: number; r: number; fill: number; stroke: number; cap?: boolean }

/** Main-layer left comb wall + scattered cells. fill/stroke = opacity values. */
const COMB_MAIN: HexSpec[] = [
  { x: 130, y: 300, r: 84, fill: 0.14, stroke: 0.5 },
  { x: 268, y: 222, r: 70, fill: 0.1, stroke: 0.45 },
  { x: 268, y: 378, r: 70, fill: 0.18, stroke: 0.55, cap: true },
  { x: 386, y: 292, r: 62, fill: 0.12, stroke: 0.5 },
  { x: 392, y: 446, r: 56, fill: 0.16, stroke: 0.5 },
  { x: 480, y: 366, r: 66, fill: 0.2, stroke: 0.6, cap: true },
  { x: 480, y: 510, r: 52, fill: 0.12, stroke: 0.45 },
  { x: 96, y: 470, r: 56, fill: 0.1, stroke: 0.4 },
  { x: 214, y: 530, r: 58, fill: 0.14, stroke: 0.5 },
  { x: 332, y: 586, r: 48, fill: 0.1, stroke: 0.4 },
  { x: 448, y: 632, r: 44, fill: 0.12, stroke: 0.42 },
  { x: 560, y: 560, r: 38, fill: 0.1, stroke: 0.38 },
  { x: 570, y: 440, r: 34, fill: 0.08, stroke: 0.34 },
  { x: 170, y: 640, r: 44, fill: 0.1, stroke: 0.36 },
];

/** Far-layer faint comb texture across the whole wall. */
const COMB_FAR: Array<{ x: number; y: number; r: number }> = [
  { x: 140, y: 130, r: 40 }, { x: 250, y: 92, r: 34 }, { x: 356, y: 140, r: 38 },
  { x: 470, y: 96, r: 32 }, { x: 580, y: 150, r: 36 }, { x: 700, y: 104, r: 30 },
  { x: 820, y: 150, r: 34 }, { x: 940, y: 100, r: 30 }, { x: 1060, y: 148, r: 34 },
  { x: 1180, y: 96, r: 30 }, { x: 1300, y: 144, r: 36 }, { x: 1420, y: 100, r: 32 },
  { x: 1520, y: 160, r: 34 }, { x: 200, y: 214, r: 30 }, { x: 700, y: 208, r: 28 },
  { x: 900, y: 214, r: 26 }, { x: 1240, y: 210, r: 28 }, { x: 1480, y: 230, r: 26 },
];

/** Foreground wax drips: [x, topY, length, width, opacity]. */
const DRIPS: Array<[number, number, number, number, number]> = [
  [386, 348, 44, 9, 0.5],
  [480, 556, 38, 8, 0.55],
  [332, 628, 30, 7, 0.4],
  [268, 442, 34, 8, 0.45],
];

export default function TheHiveScene({ palette }: { palette: Palette }) {
  return (
    <>
      {/* L01 warm dark + faint far comb */}
      <ParallaxLayer depth={0.08} z={5}>
        <svg className="scene-svg" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice" aria-hidden>
          <defs>
            <linearGradient id="hv-sky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#241704" />
              <stop offset="0.55" stopColor={palette.deep} />
              <stop offset="1" stopColor="#1a1204" />
            </linearGradient>
            <linearGradient id="hv-shaft" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor={palette.glow} stopOpacity="0.1" />
              <stop offset="1" stopColor={palette.glow} stopOpacity="0" />
            </linearGradient>
            <radialGradient id="hv-warm" cx="0.5" cy="0.6" r="0.6">
              <stop offset="0" stopColor={palette.accent} stopOpacity="0.1" />
              <stop offset="1" stopColor={palette.accent} stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="1600" height="900" fill="url(#hv-sky)" />
          <rect width="1600" height="900" fill="url(#hv-warm)" />
          {/* slanting shafts of warm light through the comb */}
          <g transform="rotate(14 800 200)">
            <rect x="520" y="-40" width="60" height="560" fill="url(#hv-shaft)" opacity="0.8" />
            <rect x="900" y="-40" width="34" height="480" fill="url(#hv-shaft)" opacity="0.6" />
            <rect x="1240" y="-40" width="46" height="520" fill="url(#hv-shaft)" opacity="0.5" />
          </g>
          {/* distant comb texture — the city goes back a long way */}
          <g fill="none" stroke="#6b5214" strokeWidth="2" opacity="0.12">
            {COMB_FAR.map((h, i) => (
              <polygon key={`hvfar${i}`} points={hexPoints(h.x, h.y, h.r)} />
            ))}
          </g>
        </svg>
      </ParallaxLayer>

      {/* L02 the comb walls, cells, drips, honey floor */}
      <ParallaxLayer depth={0.22} z={10}>
        <svg className="scene-svg" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice" aria-hidden>
          {/* wax floor */}
          <path d="M0 900 L0 742 L400 712 L900 726 L1400 706 L1600 716 L1600 900 Z" fill="#1c1204" />
          <path d="M0 742 L400 712 L900 726 L1400 706 L1600 716" stroke="#3a2a08" strokeWidth="3" fill="none" opacity="0.7" />
          {/* pooled honey catching the light */}
          <ellipse cx="620" cy="762" rx="150" ry="16" fill={palette.accent} opacity="0.16" />
          <ellipse cx="1080" cy="748" rx="120" ry="13" fill={palette.accent} opacity="0.12" />
          <ellipse cx="640" cy="758" rx="90" ry="9" fill={palette.glow} opacity="0.14" />

          {/* the great comb wall — translucent amber cells of varying size */}
          <g>
            {COMB_MAIN.map((h, i) => (
              <g key={`hvmain${i}`}>
                <polygon
                  points={hexPoints(h.x, h.y, h.r)}
                  fill={palette.base}
                  fillOpacity={h.fill}
                  stroke="#a87818"
                  strokeOpacity={h.stroke}
                  strokeWidth={h.r > 60 ? 3 : 2}
                />
                {h.cap && (
                  <polygon points={hexPoints(h.x, h.y, h.r * 0.62)} fill={palette.accent} fillOpacity="0.22" stroke={palette.glow} strokeOpacity="0.3" strokeWidth="1.5" />
                )}
              </g>
            ))}
          </g>

          {/* honey drips from the heavier cells */}
          <g fill={palette.accent}>
            {DRIPS.map(([dx, dy, len, w, op], i) => (
              <g key={`hvdrip${i}`} opacity={op}>
                <rect x={dx - w / 2} y={dy} width={w} height={len} rx={w / 2} />
                <circle cx={dx} cy={dy + len + w * 0.7} r={w * 0.62} />
              </g>
            ))}
          </g>

          {/* a lone cell floating near the mid wall, still being built */}
          <polygon points={hexPoints(864, 540, 46)} fill={palette.base} fillOpacity="0.14" stroke="#a87818" strokeOpacity="0.55" strokeWidth="2.4" />
          <rect x="860" y="580" width="8" height="30" rx="4" fill={palette.accent} opacity="0.5" />
          <circle cx="864" cy="615" r="5" fill={palette.accent} opacity="0.5" />

          {/* upper-right comb shelf behind the watcher */}
          <g opacity="0.8">
            <polygon points={hexPoints(1352, 300, 72)} fill={palette.base} fillOpacity="0.12" stroke="#a87818" strokeOpacity="0.45" strokeWidth="2.4" />
            <polygon points={hexPoints(1352, 300, 44)} fill={palette.accent} fillOpacity="0.18" stroke={palette.glow} strokeOpacity="0.26" strokeWidth="1.4" />
            <polygon points={hexPoints(1470, 388, 56)} fill={palette.base} fillOpacity="0.1" stroke="#a87818" strokeOpacity="0.4" strokeWidth="2" />
            <polygon points={hexPoints(1250, 392, 48)} fill={palette.base} fillOpacity="0.1" stroke="#a87818" strokeOpacity="0.38" strokeWidth="2" />
            <rect x="1348" y="366" width="8" height="34" rx="4" fill={palette.accent} opacity="0.45" />
            <circle cx="1352" cy="406" r="5" fill={palette.accent} opacity="0.45" />
          </g>

          {/* stray worker bees tending the far cells */}
          <g fill="#2a1c06">
            <g className="boss-pulse" style={{ animationDelay: "0.4s" }}>
              <ellipse cx="700" cy="330" rx="7" ry="4.5" fill={palette.accent} fillOpacity="0.8" />
              <ellipse cx="714" cy="330" rx="2.4" ry="4.5" fill="#2a1c06" />
            </g>
            <g className="boss-pulse" style={{ animationDelay: "1.6s" }}>
              <ellipse cx="1180" cy="480" rx="6" ry="4" fill={palette.accent} fillOpacity="0.7" />
              <ellipse cx="1192" cy="480" rx="2" ry="4" fill="#2a1c06" />
            </g>
          </g>
        </svg>
      </ParallaxLayer>

      {/* L03 golden haze + drifting motes */}
      <ParallaxLayer depth={0.35} z={14}>
        <svg className="scene-svg" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice" aria-hidden>
          <defs>
            <radialGradient id="hv-glow" cx="0.5" cy="0.5" r="0.5">
              <stop offset="0" stopColor={palette.glow} stopOpacity="0.1" />
              <stop offset="1" stopColor={palette.glow} stopOpacity="0" />
            </radialGradient>
            <linearGradient id="hv-haze" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor={palette.accent} stopOpacity="0" />
              <stop offset="1" stopColor={palette.accent} stopOpacity="0.12" />
            </linearGradient>
          </defs>
          <ellipse cx="400" cy="300" rx="360" ry="220" fill="url(#hv-glow)" />
          <ellipse cx="1300" cy="480" rx="320" ry="200" fill="url(#hv-glow)" opacity="0.8" />
          <rect y="640" width="1600" height="220" fill="url(#hv-haze)" />
          {/* slow honey-thick motes drifting through the warm air */}
          <g fill={palette.glow} className="boss-pulse">
            <circle cx="520" cy="240" r="2.4" opacity="0.5" />
            <circle cx="760" cy="180" r="1.8" opacity="0.4" />
            <circle cx="1020" cy="300" r="2.2" opacity="0.45" />
            <circle cx="1380" cy="240" r="1.8" opacity="0.4" />
            <circle cx="300" cy="420" r="2" opacity="0.4" />
          </g>
          {/* falling honey strings, stretched by the warm updraft */}
          <g stroke={palette.accent} strokeWidth="2" strokeLinecap="round" opacity="0.3" className="boss-sway" style={{ transformOrigin: "640px 200px" }}>
            <path d="M640 180 q6 40 0 84" />
            <path d="M980 240 q-5 34 0 70" />
            <path d="M1240 160 q5 30 0 62" />
          </g>
        </svg>
      </ParallaxLayer>

      {/* L07 foreground wax columns + comb silhouette */}
      <ParallaxLayer depth={0.85} z={25}>
        <svg className="scene-svg" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice" aria-hidden>
          <g fill="#0f0a02">
            <path d="M0 900 L0 618 L58 596 L108 640 L148 700 L168 900 Z" />
            <path d="M1600 900 L1600 604 L1544 586 L1494 632 L1454 694 L1436 900 Z" />
            <polygon points={hexPoints(240, 980, 170)} />
            <polygon points={hexPoints(1420, 1000, 150)} />
          </g>
          {/* faint cell rims on the near wax */}
          <g fill="none" stroke="#3a2a08" strokeWidth="2" opacity="0.5">
            <polygon points={hexPoints(70, 720, 40)} />
            <polygon points={hexPoints(1560, 700, 38)} />
          </g>
          {/* heavy drips off the foreground columns */}
          <g fill={palette.accent} opacity="0.5">
            <rect x="96" y="700" width="9" height="42" rx="4.5" />
            <circle cx="100.5" cy="750" r="6" />
            <rect x="1528" y="690" width="8" height="36" rx="4" />
            <circle cx="1532" cy="734" r="5.4" />
          </g>
        </svg>
      </ParallaxLayer>
    </>
  );
}
