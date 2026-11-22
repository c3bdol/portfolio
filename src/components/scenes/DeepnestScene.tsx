"use client";

import type { Palette } from "@/lib/types";
import ParallaxLayer from "@/components/world/ParallaxLayer";

/**
 * Layer 01–03 + 07 — Deepnest, original recreation of the dark depths:
 * near-black tunnels, webs strung across the paths, organic egg clusters,
 * far-off creature silhouettes, a concealed trap door and a toothy nook.
 * Composition notes after hollowknight.wiki/w/Deepnest (CC BY-SA, paraphrased)
 * — no game art reproduced.
 */
export default function DeepnestScene({ palette }: { palette: Palette }) {
  return (
    <>
      {/* L01 near-black depth + far creature silhouettes */}
      <ParallaxLayer depth={0.08} z={5}>
        <svg className="scene-svg" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice" aria-hidden>
          <defs>
            <linearGradient id="dn-depth" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#050409" />
              <stop offset="0.55" stopColor={palette.deep} />
              <stop offset="1" stopColor="#0e0a16" />
            </linearGradient>
            <radialGradient id="dn-far-glow" cx="0.66" cy="0.5" r="0.36">
              <stop offset="0" stopColor={palette.glow} stopOpacity="0.1" />
              <stop offset="1" stopColor={palette.glow} stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="1600" height="900" fill="url(#dn-depth)" />
          <rect width="1600" height="900" fill="url(#dn-far-glow)" />
          {/* creature silhouettes far background — barely there */}
          <g fill="#120d1a" stroke={palette.glow} strokeOpacity="0.07" strokeWidth="2">
            <path d="M60 520 q30 -50 80 -44 q-20 30 -8 54 q-30 14 -72 -10 Z" />
            <path d="M1480 300 q14 40 4 84 q-16 10 -28 -2 q10 -44 24 -82 Z" />
            <ellipse cx="220" cy="640" rx="26" ry="10" />
          </g>
          {/* faint distant web arcs */}
          <g stroke={palette.accent} strokeOpacity="0.06" strokeWidth="2" fill="none">
            <path d="M700 80 Q860 160 1020 80" />
            <path d="M740 110 Q860 180 980 110" />
          </g>
        </svg>
      </ParallaxLayer>

      {/* L02 webs, egg clusters, trap door, Midwife's nook */}
      <ParallaxLayer depth={0.22} z={10}>
        <svg className="scene-svg" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice" aria-hidden>
          {/* cave walls */}
          <path d="M0 0 L0 900 L310 900 Q250 640 268 420 Q282 220 190 0 Z" fill="#0e0a14" />
          <path d="M1600 0 L1600 900 L1320 900 Q1392 620 1368 380 Q1352 180 1440 0 Z" fill="#0e0a14" />
          {/* stalactites */}
          <g fill="#0e0a14">
            <path d="M420 0 L442 78 L464 0 Z" />
            <path d="M580 0 L606 116 L632 0 Z" />
            <path d="M760 0 L778 58 L796 0 Z" />
            <path d="M940 0 L962 88 L984 0 Z" />
            <path d="M1120 0 L1130 150 L1140 0 Z" />
          </g>
          {/* floor */}
          <path d="M0 900 L0 752 Q400 736 800 748 Q1200 758 1600 742 L1600 900 Z" fill="#0a0710" />

          {/* big web, top-left */}
          <g stroke={palette.accent} fill="none">
            <g strokeOpacity="0.2" strokeWidth="1.6">
              <path d="M260 110 L260 290" />
              <path d="M260 110 L150 262" />
              <path d="M260 110 L80 190" />
              <path d="M260 110 L70 80" />
              <path d="M260 110 L160 10" />
              <path d="M260 110 L350 6" />
              <path d="M260 110 L440 90" />
              <path d="M260 110 L430 220" />
            </g>
            <circle cx="260" cy="110" r="42" strokeOpacity="0.14" />
            <circle cx="260" cy="110" r="72" strokeOpacity="0.12" />
            <circle cx="260" cy="110" r="100" strokeOpacity="0.1" />
          </g>

          {/* strung web across the mid path */}
          <g stroke={palette.accent} fill="none">
            <g strokeOpacity="0.18" strokeWidth="1.4">
              <path d="M540 360 L540 470" />
              <path d="M540 360 L450 420" />
              <path d="M540 360 L460 300" />
              <path d="M540 360 L560 270" />
              <path d="M540 360 L640 320" />
              <path d="M540 360 L620 440" />
            </g>
            <circle cx="540" cy="360" r="30" strokeOpacity="0.12" />
            <circle cx="540" cy="360" r="55" strokeOpacity="0.1" />
            <path d="M540 470 q-4 60 0 130" strokeOpacity="0.16" strokeWidth="1.4" />
            <path d="M460 300 q-60 -30 -130 -20" strokeOpacity="0.16" strokeWidth="1.4" />
          </g>

          {/* corner web, top-right */}
          <g stroke={palette.accent} strokeOpacity="0.15" strokeWidth="1.4" fill="none">
            <path d="M1480 50 L1350 44" />
            <path d="M1480 50 L1400 120" />
            <path d="M1480 50 L1470 170" />
            <path d="M1480 50 L1560 140" />
            <path d="M1480 50 L1600 60" />
            <circle cx="1480" cy="50" r="40" strokeOpacity="0.12" />
            <circle cx="1480" cy="50" r="70" strokeOpacity="0.1" />
          </g>

          {/* hanging egg cluster */}
          <path d="M700 96 L700 148" stroke={palette.accent} strokeOpacity="0.3" strokeWidth="2" />
          <g fill={palette.accent} fillOpacity="0.2" stroke={palette.glow} strokeOpacity="0.12">
            <ellipse cx="688" cy="176" rx="13" ry="19" />
            <ellipse cx="712" cy="170" rx="12" ry="18" />
            <ellipse cx="700" cy="200" rx="12" ry="18" />
            <ellipse cx="678" cy="202" rx="10" ry="15" />
            <ellipse cx="720" cy="196" rx="10" ry="15" />
          </g>

          {/* ground egg cluster */}
          <g fill={palette.accent} fillOpacity="0.16" stroke={palette.glow} strokeOpacity="0.1">
            <ellipse cx="950" cy="726" rx="14" ry="12" />
            <ellipse cx="975" cy="732" rx="12" ry="10" />
            <ellipse cx="928" cy="734" rx="11" ry="9" />
          </g>

          {/* organic cluster growths on the left wall */}
          <g fill="#120c1a" opacity="0.9">
            <path d="M60 300 q30 -18 58 0 q26 16 0 30 q-30 16 -58 0 q-24 -14 0 -30 Z" />
            <path d="M100 500 q24 -14 46 0 q20 12 0 24 q-24 12 -46 0 q-18 -11 0 -24 Z" />
          </g>

          {/* trap door hint in the floor */}
          <g>
            <rect x="360" y="736" width="128" height="20" rx="7" fill="#191324" stroke={palette.accent} strokeOpacity="0.22" strokeWidth="1.6" />
            <path d="M366 746 L392 746" stroke={palette.accent} strokeOpacity="0.3" strokeWidth="3" />
            <path d="M484 744 L484 748" stroke={palette.glow} strokeOpacity="0.5" strokeWidth="2" />
          </g>

          {/* Midwife's nook hint — a toothy alcove in the right wall */}
          <path d="M1396 748 L1396 612 Q1470 544 1544 612 L1544 748 Z" fill="#060409" />
          <ellipse cx="1470" cy="672" rx="34" ry="42" fill={palette.glow} opacity="0.08" className="boss-pulse" />
          <g fill="#161020">
            <path d="M1428 606 l9 22 l9 -20 Z" />
            <path d="M1458 596 l10 24 l10 -22 Z" />
            <path d="M1490 600 l9 21 l9 -19 Z" />
            <path d="M1518 612 l7 17 l8 -15 Z" />
          </g>
          <g stroke="#7e7490" strokeWidth="3" strokeLinecap="round" opacity="0.45">
            <path d="M1420 740 L1452 734" />
            <path d="M1490 742 L1516 736" />
          </g>

          {/* pale speckles along the path */}
          <g fill={palette.accent} opacity="0.12">
            <circle cx="600" cy="760" r="2" />
            <circle cx="860" cy="780" r="2" />
            <circle cx="1100" cy="758" r="2" />
          </g>
        </svg>
      </ParallaxLayer>

      {/* L03 haze, drifting silk glints */}
      <ParallaxLayer depth={0.32} z={14}>
        <svg className="scene-svg" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice" aria-hidden>
          <defs>
            <linearGradient id="dn-haze" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor={palette.glow} stopOpacity="0" />
              <stop offset="1" stopColor={palette.glow} stopOpacity="0.16" />
            </linearGradient>
          </defs>
          <rect y="430" width="1600" height="330" fill="url(#dn-haze)" />
          <g stroke={palette.accent} strokeOpacity="0.5" strokeWidth="1.5" strokeLinecap="round" fill="none" className="boss-sway">
            <path d="M520 300 q8 18 0 34" />
            <path d="M1240 220 q-8 16 2 30" />
            <path d="M880 420 q6 14 -2 26" />
          </g>
          <g fill={palette.glow}>
            <circle cx="460" cy="360" r="2.2" opacity="0.2" className="boss-pulse" />
            <circle cx="1040" cy="300" r="2.4" opacity="0.18" />
            <circle cx="1320" cy="460" r="2" opacity="0.2" className="boss-pulse" />
          </g>
        </svg>
      </ParallaxLayer>

      {/* L07 foreground silk strands and rock spires */}
      <ParallaxLayer depth={0.85} z={25}>
        <svg className="scene-svg" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice" aria-hidden>
          <g fill="none" stroke={palette.accent}>
            <path d="M-20 40 Q320 250 270 640 Q250 810 320 900" strokeOpacity="0.15" strokeWidth="5" />
            <path d="M1620 120 Q1400 320 1452 680 Q1470 800 1420 900" strokeOpacity="0.13" strokeWidth="7" />
            <path d="M1620 30 Q1520 170 1540 400" strokeOpacity="0.1" strokeWidth="3" />
            <path d="M120 900 Q480 700 860 880" strokeOpacity="0.08" strokeWidth="3" />
          </g>
          <g fill="#050309">
            <path d="M0 900 L0 782 Q92 758 152 812 Q192 852 202 900 Z" />
            <path d="M1600 900 L1600 736 Q1498 726 1432 798 Q1392 848 1382 900 Z" />
            <path d="M690 900 Q752 858 826 884 Q866 896 874 900 Z" />
          </g>
          <g fill="#0b0713" stroke={palette.glow} strokeOpacity="0.07">
            <ellipse cx="1160" cy="886" rx="76" ry="52" />
            <ellipse cx="1216" cy="862" rx="42" ry="30" />
          </g>
        </svg>
      </ParallaxLayer>
    </>
  );
}
