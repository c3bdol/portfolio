"use client";

import type { Palette } from "@/lib/types";
import ParallaxLayer from "@/components/world/ParallaxLayer";

/**
 * Layer 01–03 + 07 — White Palace, original recreation of the dream-palace
 * composition: pale white architecture with elegant geometric patterns,
 * floating platforming structures, buzz-saw hazards, and bright interior
 * light falling from above in white and gold. The Kingsmould guards the
 * mid-left floor (scene position x30 y55 — kept clear).
 * Composition notes: hollowknight.wiki/w/White_Palace
 * (CC BY-SA text, paraphrased) — no game art reproduced.
 */

/** Star-polygon path for a buzz-saw blade (alternating outer/inner radius). */
function sawPath(cx: number, cy: number, rOuter: number, rInner: number): string {
  const pts: string[] = [];
  for (let i = 0; i < 16; i += 1) {
    const a = (i * Math.PI) / 8;
    const r = i % 2 === 0 ? rOuter : rInner;
    const x = cx + r * Math.cos(a);
    const y = cy + r * Math.sin(a);
    pts.push(`${x.toFixed(1)} ${y.toFixed(1)}`);
  }
  return `M${pts.join(" L")} Z`;
}

export default function WhitePalaceScene({ palette }: { palette: Palette }) {
  return (
    <>
      {/* L01 bright interior — light from above */}
      <ParallaxLayer depth={0.08} z={5}>
        <svg className="scene-svg" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice" aria-hidden>
          <defs>
            <linearGradient id="wp-sky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#fffdf4" />
              <stop offset="0.35" stopColor="#f4ecd8" />
              <stop offset="0.7" stopColor="#cfc4a8" />
              <stop offset="1" stopColor="#8a8272" />
            </linearGradient>
            <radialGradient id="wp-well" cx="0.5" cy="0.05" r="0.55">
              <stop offset="0" stopColor={palette.glow} stopOpacity="0.9" />
              <stop offset="0.5" stopColor={palette.glow} stopOpacity="0.25" />
              <stop offset="1" stopColor={palette.glow} stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="1600" height="900" fill="url(#wp-sky)" />
          <rect width="1600" height="900" fill="url(#wp-well)" />
          {/* the great light well above */}
          <g>
            <path d="M700 0 L900 0 L900 140 Q800 186 700 140 Z" fill="#fffef4" />
            <path d="M800 0 L800 168 M740 0 L740 152 M860 0 L860 152" stroke="#e2d6b4" strokeWidth="6" />
            <ellipse cx="800" cy="120" rx="200" ry="110" fill={palette.glow} opacity="0.35" className="boss-pulse" />
          </g>
          {/* distant upper frieze bands */}
          <g stroke={palette.accent} strokeWidth="2" fill="none" opacity="0.35">
            <path d="M0 230 L1600 230" />
            <path d="M0 244 L1600 244" />
          </g>
        </svg>
      </ParallaxLayer>

      {/* L02 pale architecture + platforming + saws (boss clears x 405–555, y 380–620) */}
      <ParallaxLayer depth={0.22} z={10}>
        <svg className="scene-svg" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice" aria-hidden>
          {/* back wall panels with hairline gold framing */}
          <g fill="#e6dfcc" stroke={palette.accent} strokeOpacity="0.28">
            <rect x="240" y="270" width="300" height="220" />
            <rect x="600" y="240" width="380" height="250" />
            <rect x="1030" y="270" width="320" height="220" />
          </g>
          {/* geometric pattern — diamond row */}
          <g fill={palette.accent} opacity="0.4">
            {[300, 425, 550, 675, 800, 925, 1050, 1175, 1300].map((x) => (
              <path key={`dia-${x}`} d={`M${x} 246 L${x + 13} 260 L${x} 274 L${x - 13} 260 Z`} />
            ))}
          </g>
          <g stroke={palette.accent} strokeWidth="2" opacity="0.45">
            <path d="M240 316 L540 316 M600 300 L980 300 M1030 316 L1350 316" />
            <path d="M240 448 L540 448 M600 452 L980 452 M1030 448 L1350 448" />
          </g>
          {/* chevrons between panels */}
          <g stroke={palette.accent} strokeWidth="3" fill="none" opacity="0.4">
            <path d="M560 330 l14 12 l14 -12 M560 360 l14 12 l14 -12" />
            <path d="M1000 340 l14 12 l14 -12 M1000 370 l14 12 l14 -12" />
          </g>
          {/* flanking columns */}
          <g>
            <rect x="96" y="200" width="70" height="520" fill="#e2dbc6" />
            <rect x="88" y="200" width="86" height="26" fill="#d8d0b8" />
            <rect x="88" y="694" width="86" height="26" fill="#d8d0b8" />
            {[280, 380, 480, 580].map((y) => (
              <rect key={`band-l-${y}`} x="92" y={y} width="78" height="10" fill={palette.accent} opacity="0.5" />
            ))}
            <rect x="1434" y="200" width="70" height="520" fill="#e2dbc6" />
            <rect x="1426" y="200" width="86" height="26" fill="#d8d0b8" />
            <rect x="1426" y="694" width="86" height="26" fill="#d8d0b8" />
            {[280, 380, 480, 580].map((y) => (
              <rect key={`band-r-${y}`} x="1430" y={y} width="78" height="10" fill={palette.accent} opacity="0.5" />
            ))}
          </g>
          {/* buzz-saw, half sunk in the floor (drawn before the floor covers it) */}
          <g
            style={{
              transformBox: "fill-box",
              transformOrigin: "center",
              animation: "wp-spin 11s linear infinite",
            }}
          >
            <path d={sawPath(180, 690, 42, 34)} fill="#f4f0e2" stroke="#8a8272" strokeWidth="2" />
            <circle cx="180" cy="690" r="12" fill="#c8b878" />
            <circle cx="180" cy="690" r="4" fill="#8a8272" />
          </g>
          {/* pale floor with gold inlay */}
          <path d="M0 900 L0 700 L1600 700 L1600 900 Z" fill="#d3cbb5" />
          <path d="M0 700 L1600 700 L1600 712 L0 712 Z" fill="#c2b896" />
          <g stroke={palette.accent} strokeWidth="1.6" opacity="0.35">
            <path d="M0 760 L1600 760 M0 830 L1600 830" />
            <path d="M200 712 L100 900 M500 712 L400 900 M800 712 L800 900 M1100 712 L1200 900 M1400 712 L1500 900" />
          </g>
          {/* floating platforming slabs */}
          <g>
            <path d="M620 505 L820 505 L808 521 L632 521 Z" fill="#f4f0e2" stroke={palette.accent} strokeOpacity="0.5" />
            <path d="M632 521 L808 521 L800 533 L640 533 Z" fill="#b8ae90" opacity="0.8" />
            <path d="M950 425 L1120 425 L1110 439 L960 439 Z" fill="#f4f0e2" stroke={palette.accent} strokeOpacity="0.5" />
            <path d="M960 439 L1110 439 L1103 449 L967 449 Z" fill="#b8ae90" opacity="0.8" />
            <path d="M1230 505 L1390 505 L1381 519 L1239 519 Z" fill="#f4f0e2" stroke={palette.accent} strokeOpacity="0.5" />
            <path d="M1239 519 L1381 519 L1375 529 L1245 529 Z" fill="#b8ae90" opacity="0.8" />
            <path d="M220 645 L380 645 L372 658 L228 658 Z" fill="#f4f0e2" stroke={palette.accent} strokeOpacity="0.5" />
          </g>
          {/* wall-mounted buzz-saws, right hall (interactable x76 y40) */}
          <g
            style={{
              transformBox: "fill-box",
              transformOrigin: "center",
              animation: "wp-spin 9s linear infinite",
            }}
          >
            <path d={sawPath(1160, 330, 56, 46)} fill="#f4f0e2" stroke="#8a8272" strokeWidth="2" />
            <circle cx="1160" cy="330" r="14" fill="#c8b878" />
            <circle cx="1160" cy="330" r="5" fill="#8a8272" />
          </g>
          <g
            style={{
              transformBox: "fill-box",
              transformOrigin: "center",
              animation: "wp-spin 13s linear infinite reverse",
            }}
          >
            <path d={sawPath(1440, 560, 48, 40)} fill="#f4f0e2" stroke="#8a8272" strokeWidth="2" />
            <circle cx="1440" cy="560" r="12" fill="#c8b878" />
            <circle cx="1440" cy="560" r="4" fill="#8a8272" />
          </g>
          <style>{`@keyframes wp-spin { to { transform: rotate(360deg); } }`}</style>
        </svg>
      </ParallaxLayer>

      {/* L03 atmosphere — gold haze, drifting pale motes */}
      <ParallaxLayer depth={0.34} z={14}>
        <svg className="scene-svg" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice" aria-hidden>
          <defs>
            <linearGradient id="wp-haze" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor={palette.glow} stopOpacity="0" />
              <stop offset="1" stopColor={palette.glow} stopOpacity="0.28" />
            </linearGradient>
          </defs>
          {/* light shafts from the well */}
          <path d="M700 0 L900 0 L1120 900 L520 900 Z" fill="#fffbe8" opacity="0.05" />
          <path d="M740 0 L860 0 L960 640 L700 640 Z" fill="#fffbe8" opacity="0.08" />
          <rect x="0" y="560" width="1600" height="220" fill="url(#wp-haze)" opacity="0.6" />
          <g fill="#fffbe8">
            <circle cx="360" cy="300" r="2" opacity="0.7" className="boss-pulse" />
            <circle cx="620" cy="220" r="1.6" opacity="0.6" className="boss-pulse" />
            <circle cx="980" cy="360" r="2.2" opacity="0.7" className="boss-pulse" />
            <circle cx="1240" cy="260" r="1.8" opacity="0.6" className="boss-pulse" />
            <circle cx="1440" cy="420" r="2" opacity="0.65" className="boss-pulse" />
            <circle cx="500" cy="480" r="1.6" opacity="0.5" className="boss-pulse" />
          </g>
        </svg>
      </ParallaxLayer>

      {/* L07 foreground — pale balustrade silhouettes */}
      <ParallaxLayer depth={0.85} z={25}>
        <svg className="scene-svg" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice" aria-hidden>
          <g fill="#3a3830">
            {/* rail + plinth */}
            <rect x="0" y="828" width="1600" height="14" />
            <rect x="0" y="862" width="1600" height="38" />
            {/* balusters */}
            {[60, 190, 320, 450, 580, 710, 840, 970, 1100, 1230, 1360, 1490].map((x) => (
              <path key={`bal-${x}`} d={`M${x} 842 L${x + 10} 842 L${x + 8} 862 L${x + 2} 862 Z`} />
            ))}
            {/* corner urn finials */}
            <path d="M40 828 q10 -18 22 0 Z" />
            <path d="M1538 828 q10 -18 22 0 Z" />
          </g>
          <rect x="0" y="826" width="1600" height="3" fill={palette.accent} opacity="0.45" />
        </svg>
      </ParallaxLayer>
    </>
  );
}
