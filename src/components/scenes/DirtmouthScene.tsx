"use client";

import type { Palette } from "@/lib/types";
import ParallaxLayer from "@/components/world/ParallaxLayer";

/**
 * Layer 01–03 + 07 — Dirtmouth, original recreation of the town composition:
 * twilight valley, the well at center, curved-roof houses, bench, graveyard,
 * the scarlet troupe tent far right. Composition notes: hollowknight.wiki/w/Dirtmouth
 * (CC BY-SA text, paraphrased) — no game art reproduced.
 */
export default function DirtmouthScene({ palette }: { palette: Palette }) {
  return (
    <>
      {/* L01 distant sky + valley */}
      <ParallaxLayer depth={0.06} z={5}>
        <svg className="scene-svg" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice" aria-hidden>
          <defs>
            <linearGradient id="dm-sky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor={palette.deep} />
              <stop offset="0.55" stopColor="#2e3b4e" />
              <stop offset="0.8" stopColor={palette.base} stopOpacity="0.75" />
              <stop offset="1" stopColor="#3a4a5e" />
            </linearGradient>
            <radialGradient id="dm-moon" cx="0.72" cy="0.22" r="0.3">
              <stop offset="0" stopColor={palette.glow} stopOpacity="0.5" />
              <stop offset="1" stopColor={palette.glow} stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="1600" height="900" fill="url(#dm-sky)" />
          <rect width="1600" height="900" fill="url(#dm-moon)" />
          <circle cx="1150" cy="200" r="46" fill={palette.glow} opacity="0.9" />
          <circle cx="1150" cy="200" r="60" fill="none" stroke={palette.glow} strokeOpacity="0.25" />
          {/* far valley rim */}
          <path d="M0 520 Q180 470 340 505 Q520 440 700 490 Q900 430 1100 480 Q1300 440 1600 500 L1600 900 L0 900 Z" fill="#25303f" opacity="0.85" />
          <path d="M0 560 Q240 520 430 555 Q640 505 830 550 Q1040 500 1240 545 Q1440 510 1600 560 L1600 900 L0 900 Z" fill="#1e2836" />
        </svg>
      </ParallaxLayer>

      {/* L02 the town */}
      <ParallaxLayer depth={0.22} z={10}>
        <svg className="scene-svg" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice" aria-hidden>
          {/* houses — Dirtmouth's curved-roof village */}
          <g fill="#141a24">
            {/* left house */}
            <path d="M110 640 Q150 560 210 545 Q270 560 300 645 L300 760 L110 760 Z" />
            <path d="M150 640 q30 -18 60 0 l0 60 q-30 12 -60 0 Z" fill="#2c3848" />
            <circle cx="180" cy="675" r="12" fill="#e8c88a" opacity="0.85" className="boss-pulse" />
            <rect x="196" y="525" width="16" height="46" />
            {/* center-left tall house */}
            <path d="M330 600 Q375 505 430 490 Q485 505 520 605 L520 760 L330 760 Z" />
            <circle cx="425" cy="600" r="14" fill="#e8c88a" opacity="0.7" />
            <rect x="465" y="470" width="18" height="52" />
            {/* right of well house */}
            <path d="M600 630 Q650 555 705 542 Q760 555 795 635 L795 760 L600 760 Z" />
            <circle cx="700" cy="660" r="11" fill="#e8c88a" opacity="0.75" />
            {/* far right house cluster */}
            <path d="M1050 620 Q1105 540 1160 528 Q1215 540 1255 625 L1255 760 L1050 760 Z" />
            <circle cx="1155" cy="650" r="12" fill="#e8c88a" opacity="0.6" />
            <rect x="1195" y="500" width="16" height="48" />
          </g>
          {/* chimney smoke wisps only over chimneys */}
          <g stroke="#cfe3f5" strokeWidth="3" strokeLinecap="round" fill="none" opacity="0.16" className="boss-sway">
            <path d="M204 520 q6 -14 -2 -26 q-8 -12 2 -24" />
            <path d="M474 466 q6 -12 -2 -24 q-7 -11 2 -22" />
            <path d="M1203 496 q6 -12 -2 -24 q-7 -11 2 -22" />
          </g>
          {/* the well — center */}
          <g>
            <ellipse cx="500" cy="768" rx="150" ry="26" fill="#0d1219" />
            <path d="M420 760 Q500 738 580 760 L570 712 Q500 696 430 712 Z" fill="#1b2431" />
            <ellipse cx="500" cy="716" rx="70" ry="16" fill="#0a0f16" />
            <path d="M432 714 L468 640 L532 640 L568 714" fill="none" stroke="#141a24" strokeWidth="10" />
            <path d="M425 645 L575 645" stroke="#141a24" strokeWidth="12" strokeLinecap="round" />
            <path d="M500 648 L500 690" stroke="#141a24" strokeWidth="4" />
            <circle cx="500" cy="694" r="7" fill="#2c3848" />
          </g>
          {/* town bench */}
          <g>
            <path d="M240 726 l90 0" stroke="#141a24" strokeWidth="9" strokeLinecap="round" />
            <path d="M244 742 l82 0" stroke="#10151d" strokeWidth="7" strokeLinecap="round" />
            <path d="M252 726 l0 34 M318 726 l0 34" stroke="#10151d" strokeWidth="7" strokeLinecap="round" />
            <path d="M252 700 l82 0" stroke="#141a24" strokeWidth="7" strokeLinecap="round" />
            <path d="M256 700 l0 26 M314 700 l0 26" stroke="#10151d" strokeWidth="6" />
          </g>
          {/* graveyard (east of town) */}
          <g fill="#10161f">
            <path d="M1380 746 q-4 -46 12 -58 q16 12 12 58 Z" />
            <path d="M1445 750 q-3 -34 10 -44 q13 10 10 44 Z" />
            <path d="M1512 748 q-2 -28 9 -36 q11 8 9 36 Z" />
            <rect x="1370" y="742" width="170" height="18" rx="8" />
          </g>
          {/* scarlet troupe tent */}
          <g>
            <path d="M880 758 L940 620 L1000 758 Z" fill="#3a1214" />
            <path d="M940 620 L920 758 L960 758 Z" fill={palette.accent} opacity="0.75" />
            <path d="M940 612 l0 -16" stroke={palette.accent} strokeWidth="5" />
            <circle cx="940" cy="592" r="7" fill={palette.accent} className="boss-pulse" />
          </g>
        </svg>
      </ParallaxLayer>

      {/* L03 fog band */}
      <ParallaxLayer depth={0.32} z={14}>
        <svg className="scene-svg" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice" aria-hidden>
          <defs>
            <linearGradient id="dm-fog" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#3a4a5e" stopOpacity="0" />
              <stop offset="1" stopColor="#3a4a5e" stopOpacity="0.5" />
            </linearGradient>
          </defs>
          <rect y="620" width="1600" height="160" fill="url(#dm-fog)" opacity="0.6" />
        </svg>
      </ParallaxLayer>

      {/* L07 foreground rocks */}
      <ParallaxLayer depth={0.85} z={25}>
        <svg className="scene-svg" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice" aria-hidden>
          <g fill="#080b10">
            <path d="M0 900 L0 800 Q60 780 120 806 Q150 820 170 900 Z" />
            <path d="M1600 900 L1600 780 Q1500 770 1430 800 Q1380 824 1360 900 Z" />
            <path d="M400 900 Q480 850 560 872 Q600 884 620 900 Z" />
            <path d="M900 900 Q980 856 1080 880 Q1120 890 1140 900 Z" />
          </g>
          {/* grass tufts */}
          <g stroke="#0a0e14" strokeWidth="4" strokeLinecap="round" fill="none">
            <path d="M200 886 q4 -18 10 -24 M212 888 q6 -14 14 -18 M228 886 q2 -16 8 -22" />
            <path d="M700 890 q4 -16 10 -22 M712 890 q5 -13 12 -17 M726 888 q2 -15 8 -20" />
            <path d="M1260 888 q4 -16 10 -22 M1272 888 q5 -13 12 -17" />
          </g>
        </svg>
      </ParallaxLayer>
    </>
  );
}
