"use client";

import type { Palette } from "@/lib/types";
import ParallaxLayer from "@/components/world/ParallaxLayer";

/**
 * Layer 01–03 + 07 — Fog Canyon, original recreation of the canyon composition:
 * pale blue mist, glowing acid pools below, suspended organic shapes, bulbous
 * jellyfish silhouettes drifting, and the Teacher's Archives hinted among the haze.
 * Composition notes: hollowknight.wiki/w/Fog_Canyon and
 * hollowknight.wiki/w/Teacher's_Archives (CC BY-SA text, paraphrased) —
 * no game art reproduced.
 */
export default function FogCanyonScene({ palette }: { palette: Palette }) {
  return (
    <>
      {/* L01 misty depth */}
      <ParallaxLayer depth={0.08} z={5}>
        <svg className="scene-svg" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice" aria-hidden>
          <defs>
            <linearGradient id="fc-sky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#101a24" />
              <stop offset="0.5" stopColor="#31495c" />
              <stop offset="0.82" stopColor={palette.base} stopOpacity="0.7" />
              <stop offset="1" stopColor="#8fb4c9" />
            </linearGradient>
            <radialGradient id="fc-haze" cx="0.52" cy="0.34" r="0.55">
              <stop offset="0" stopColor={palette.glow} stopOpacity="0.26" />
              <stop offset="1" stopColor={palette.glow} stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="1600" height="900" fill="url(#fc-sky)" />
          <rect width="1600" height="900" fill="url(#fc-haze)" />
          {/* far rims lost in fog */}
          <path d="M0 500 Q220 452 420 486 Q640 440 860 478 Q1100 432 1320 470 Q1460 452 1600 470 L1600 900 L0 900 Z" fill="#2a3c4a" opacity="0.5" />
          <path d="M0 560 Q260 520 480 550 Q720 508 960 544 Q1220 504 1600 548 L1600 900 L0 900 Z" fill="#22303c" opacity="0.75" />
        </svg>
      </ParallaxLayer>

      {/* L02 the canyon + teacher's archives */}
      <ParallaxLayer depth={0.22} z={10}>
        <svg className="scene-svg" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice" aria-hidden>
          <defs>
            <linearGradient id="fc-acid" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#8fd8b8" stopOpacity="0.55" />
              <stop offset="1" stopColor="#1d3a30" stopOpacity="0.92" />
            </linearGradient>
            <radialGradient id="fc-pool" cx="0.5" cy="0.5" r="0.5">
              <stop offset="0" stopColor="#b8ecd2" stopOpacity="0.5" />
              <stop offset="1" stopColor="#b8ecd2" stopOpacity="0" />
            </radialGradient>
          </defs>
          {/* canyon walls */}
          <g fill="#16242f">
            <path d="M0 220 L90 260 L60 340 L130 420 L96 520 L150 600 L110 700 L160 780 L120 900 L0 900 Z" />
            <path d="M1600 200 L1510 250 L1548 330 L1470 410 L1510 510 L1455 590 L1500 690 L1440 780 L1490 900 L1600 900 Z" />
          </g>
          <g fill="#1b2a37" opacity="0.9">
            <path d="M0 420 L70 470 L40 560 L110 640 L70 730 L120 900 L0 900 Z" />
            <path d="M1600 400 L1530 460 L1568 550 L1495 630 L1540 720 L1480 900 L1600 900 Z" />
          </g>
          {/* teacher's archives — domed hall hinted through the haze */}
          <g>
            <path d="M352 704 L352 588 Q352 486 440 452 Q528 486 528 588 L528 704 Z" fill="#22384a" />
            <path d="M440 452 L440 406" stroke="#22384a" strokeWidth="10" />
            <circle cx="440" cy="398" r="10" fill={palette.glow} opacity="0.75" className="boss-pulse" />
            <g fill="#18293a">
              <rect x="366" y="560" width="18" height="144" rx="4" />
              <rect x="404" y="560" width="18" height="144" rx="4" />
              <rect x="458" y="560" width="18" height="144" rx="4" />
              <rect x="496" y="560" width="18" height="144" rx="4" />
            </g>
            <rect x="352" y="540" width="176" height="16" rx="4" fill="#2c4052" />
            <circle cx="413" cy="508" r="9" fill="#cfe8fa" opacity="0.8" className="boss-pulse" />
            <circle cx="467" cy="508" r="9" fill="#cfe8fa" opacity="0.55" />
            <path d="M330 704 L560 704 L540 736 L350 736 Z" fill="#131f2a" />
          </g>
          {/* suspended organic shapes */}
          <g fill="#1d2e3c">
            <path d="M700 150 q40 -26 84 -6 q30 16 18 44 q-14 30 -56 26 q-44 -4 -56 -30 q-6 -22 10 -34 Z" />
            <path d="M1200 610 q34 -20 70 -4 q26 12 16 36 q-12 26 -50 22 q-40 -4 -50 -26 q-6 -20 14 -28 Z" />
          </g>
          <g stroke="#1d2e3c" strokeWidth="5" fill="none" strokeLinecap="round" className="boss-sway" style={{ transformOrigin: "742px 190px" }}>
            <path d="M760 212 q4 22 -6 40 M742 208 q-2 18 -14 30 M796 206 q6 18 20 26" />
          </g>
          {/* submerged arch below the open water */}
          <path d="M860 900 L860 700 Q1000 620 1140 700 L1140 900 L1060 900 L1060 730 Q1000 692 940 730 L940 900 Z" fill="#141f2b" />
          {/* acid pools glowing below */}
          <rect y="800" width="1600" height="100" fill="url(#fc-acid)" opacity="0.8" />
          <ellipse cx="360" cy="810" rx="220" ry="34" fill="url(#fc-pool)" />
          <ellipse cx="1000" cy="826" rx="260" ry="36" fill="url(#fc-pool)" />
          <ellipse cx="1420" cy="812" rx="180" ry="30" fill="url(#fc-pool)" />
          <g stroke="#b8ecd2" strokeWidth="3" opacity="0.4" fill="none" strokeLinecap="round">
            <path d="M180 796 q90 -10 180 0" />
            <path d="M900 818 q110 -12 220 0" />
          </g>
          <g fill="#d8f4e4" opacity="0.4">
            <circle cx="430" cy="822" r="4" />
            <circle cx="452" cy="814" r="3" />
            <circle cx="980" cy="836" r="4" />
            <circle cx="1010" cy="828" r="3" />
            <circle cx="1042" cy="840" r="2.6" />
          </g>
        </svg>
      </ParallaxLayer>

      {/* L03 mist + drifting jellies */}
      <ParallaxLayer depth={0.34} z={14}>
        <svg className="scene-svg" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice" aria-hidden>
          <defs>
            <linearGradient id="fc-mist" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#cfe4f2" stopOpacity="0" />
              <stop offset="0.5" stopColor="#cfe4f2" stopOpacity="0.14" />
              <stop offset="1" stopColor="#cfe4f2" stopOpacity="0.3" />
            </linearGradient>
          </defs>
          <rect y="240" width="1600" height="340" fill="url(#fc-mist)" />
          <rect y="620" width="1600" height="180" fill="url(#fc-mist)" opacity="0.7" />
          {/* bulbous jellyfish silhouettes drifting */}
          <g className="boss-bob" style={{ animationDelay: "-1.4s", animationDuration: "6.5s" }} opacity="0.3">
            <path d="M320 250 q36 -34 72 0 q10 12 4 26 l-80 0 q-6 -14 4 -26 Z" fill="#cfe4f2" />
            <g stroke="#cfe4f2" strokeWidth="3" fill="none" strokeLinecap="round">
              <path d="M344 282 q-6 22 2 40 M356 284 q4 20 -2 36 M368 282 q8 18 4 34" />
            </g>
          </g>
          <g className="boss-bob" style={{ animationDelay: "-3.6s", animationDuration: "7.4s" }} opacity="0.24">
            <path d="M1330 280 q30 -28 60 0 q8 10 3 21 l-66 0 q-5 -11 3 -21 Z" fill="#cfe4f2" />
            <g stroke="#cfe4f2" strokeWidth="2.6" fill="none" strokeLinecap="round">
              <path d="M1350 305 q-5 18 2 33 M1362 307 q4 16 -2 30 M1372 304 q6 15 3 28" />
            </g>
          </g>
          <g className="boss-bob" style={{ animationDelay: "-2.2s", animationDuration: "8.2s" }} opacity="0.2">
            <path d="M230 600 q26 -24 52 0 q7 9 3 18 l-58 0 q-4 -9 3 -18 Z" fill="#cfe4f2" />
            <g stroke="#cfe4f2" strokeWidth="2.4" fill="none" strokeLinecap="round">
              <path d="M248 622 q-4 16 2 28 M262 624 q4 14 -2 26" />
            </g>
          </g>
          <g className="boss-bob" style={{ animationDelay: "-5s", animationDuration: "9s" }} opacity="0.18">
            <path d="M1462 580 q24 -22 48 0 q6 8 3 16 l-54 0 q-4 -8 3 -16 Z" fill="#cfe4f2" />
            <g stroke="#cfe4f2" strokeWidth="2.2" fill="none" strokeLinecap="round">
              <path d="M1478 600 q-4 14 2 26 M1494 602 q4 13 -2 24" />
            </g>
          </g>
          <g className="boss-bob" style={{ animationDelay: "-0.6s", animationDuration: "7s" }} opacity="0.26">
            <path d="M660 150 q20 -18 40 0 q5 7 2 13 l-44 0 q-3 -6 2 -13 Z" fill="#cfe4f2" />
            <g stroke="#cfe4f2" strokeWidth="2" fill="none" strokeLinecap="round">
              <path d="M672 166 q-3 12 2 21 M684 167 q3 11 -2 20" />
            </g>
          </g>
          {/* pale motes in the fog */}
          <g fill={palette.glow} opacity="0.35">
            <circle cx="420" cy="330" r="2.4" />
            <circle cx="760" cy="250" r="2" />
            <circle cx="1120" cy="620" r="2.6" />
            <circle cx="240" cy="440" r="2" />
            <circle cx="1520" cy="380" r="2.2" />
          </g>
        </svg>
      </ParallaxLayer>

      {/* L07 foreground rocks + near jelly */}
      <ParallaxLayer depth={0.85} z={25}>
        <svg className="scene-svg" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice" aria-hidden>
          <g fill="#0a1219">
            <path d="M0 900 L0 760 Q80 740 150 780 Q200 810 220 900 Z" />
            <path d="M1600 900 L1600 740 Q1500 726 1420 770 Q1360 806 1340 900 Z" />
            <path d="M520 900 Q590 856 680 884 Q720 896 740 900 Z" />
            <path d="M1040 900 Q1120 860 1220 888 Q1260 896 1280 900 Z" />
          </g>
          {/* large near jelly silhouette drifting low left */}
          <g opacity="0.85" className="boss-bob" style={{ animationDelay: "-2.6s", animationDuration: "7.2s" }}>
            <path d="M180 700 q54 -48 108 0 q14 16 6 34 l-120 0 q-8 -18 6 -34 Z" fill="#0d1720" />
            <path d="M220 740 q-8 26 2 48 M258 742 q6 24 -2 44 M292 740 q10 22 6 40" stroke="#0d1720" strokeWidth="6" fill="none" strokeLinecap="round" />
          </g>
          {/* hanging roots from above */}
          <g stroke="#0a1219" strokeWidth="4" fill="none" strokeLinecap="round" className="boss-sway" style={{ transformOrigin: "120px 0px" }}>
            <path d="M120 0 q-8 60 6 110 q10 40 -4 70" />
            <path d="M1560 0 q10 54 -4 100 q-12 40 6 66" />
          </g>
        </svg>
      </ParallaxLayer>
    </>
  );
}
