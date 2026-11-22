"use client";

import type { Palette } from "@/lib/types";
import ParallaxLayer from "@/components/world/ParallaxLayer";

/**
 * Layer 01–03 + 07 — Queen's Gardens, original recreation of the garden composition:
 * white and green architecture, overgrown vegetation and thorns, a winding garden
 * path, standing stone monuments, the chapel silhouette, hanging vines and the
 * greenhouse at the garden's edge.
 * Composition notes: hollowknight.wiki/w/Queen's_Gardens (CC BY-SA text,
 * paraphrased) — no game art reproduced.
 */
export default function QueensGardensScene({ palette }: { palette: Palette }) {
  return (
    <>
      {/* L01 pale garden sky + distant towers */}
      <ParallaxLayer depth={0.07} z={5}>
        <svg className="scene-svg" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice" aria-hidden>
          <defs>
            <linearGradient id="qg-sky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#131c16" />
              <stop offset="0.45" stopColor="#2a3a30" />
              <stop offset="0.8" stopColor={palette.base} stopOpacity="0.55" />
              <stop offset="1" stopColor="#8aa08c" />
            </linearGradient>
            <radialGradient id="qg-light" cx="0.45" cy="0.25" r="0.55">
              <stop offset="0" stopColor={palette.glow} stopOpacity="0.22" />
              <stop offset="1" stopColor={palette.glow} stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="1600" height="900" fill="url(#qg-sky)" />
          <rect width="1600" height="900" fill="url(#qg-light)" />
          {/* soft light shafts */}
          <path d="M480 0 L620 0 L760 900 L560 900 Z" fill={palette.glow} opacity="0.04" />
          <path d="M980 0 L1080 0 L1240 900 L1080 900 Z" fill={palette.glow} opacity="0.03" />
          {/* distant pale towers */}
          <g fill="#9ab09e" opacity="0.32">
            <path d="M350 640 L350 442 L380 402 L410 442 L410 640 Z" />
            <path d="M880 600 L880 408 L910 372 L940 408 L940 600 Z" />
            <path d="M330 620 L440 620 L440 656 L330 656 Z" />
            <path d="M860 582 L960 582 L960 618 L860 618 Z" />
          </g>
          {/* far garden ridge */}
          <path d="M0 640 Q200 600 420 630 Q660 590 900 626 Q1140 588 1380 622 Q1500 608 1600 620 L1600 900 L0 900 Z" fill="#1d2a20" opacity="0.8" />
        </svg>
      </ParallaxLayer>

      {/* L02 white architecture + chapel + monuments */}
      <ParallaxLayer depth={0.22} z={10}>
        <svg className="scene-svg" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice" aria-hidden>
          {/* overgrown colonnade */}
          <g>
            <path d="M120 900 L120 560 Q120 520 150 512 L430 512 Q460 520 460 560 L460 900 Z" fill="#b8c8b4" opacity="0.95" />
            <path d="M156 900 L156 640 Q196 600 236 640 L236 900 Z" fill="#1f2c22" />
            <path d="M262 900 L262 640 Q302 600 342 640 L342 900 Z" fill="#1f2c22" />
            <path d="M368 900 L368 640 Q408 600 448 640 L448 900 Z" fill="#1f2c22" />
            <rect x="112" y="500" width="356" height="14" rx="4" fill="#cfdcc9" />
          </g>
          {/* the bound root — pale figure rising behind the colonnade */}
          <g>
            <ellipse cx="210" cy="470" rx="34" ry="52" fill="#e8f0e4" opacity="0.95" />
            <circle cx="210" cy="412" r="16" fill="#eef4e8" />
            <g stroke="#d8e4d0" strokeWidth="2.6" fill="none" strokeLinecap="round" opacity="0.8">
              <path d="M196 424 q-10 -8 -12 -20 M224 424 q10 -8 12 -20" />
            </g>
            <g stroke="#6e8270" strokeWidth="3.4" fill="none" strokeLinecap="round" opacity="0.85" className="boss-sway" style={{ transformOrigin: "210px 500px" }}>
              <path d="M198 508 q-18 40 -44 62 q-16 14 -20 36" />
              <path d="M222 508 q16 42 40 66 q14 12 16 32" />
              <path d="M210 512 q4 34 -8 58" />
            </g>
          </g>
          {/* chapel silhouette */}
          <g>
            <rect x="520" y="500" width="180" height="200" fill="#c2d2c2" />
            <path d="M506 506 L610 440 L714 506 Z" fill="#9fb2a0" />
            <path d="M596 470 L610 340 L624 470 Z" fill="#8ea392" />
            <circle cx="610" cy="332" r="6" fill={palette.glow} opacity="0.85" className="boss-pulse" />
            <circle cx="610" cy="560" r="16" fill={palette.glow} opacity="0.75" className="boss-pulse" />
            <g stroke="#f4faf0" strokeWidth="1.6" opacity="0.6">
              <path d="M596 560 L624 560 M610 546 L610 574" />
            </g>
            <path d="M560 560 L560 610 Q574 596 588 610 L588 560 Q574 548 560 560 Z" fill="#1f2c22" />
            <path d="M632 560 L632 610 Q646 596 660 610 L660 560 Q646 548 632 560 Z" fill="#1f2c22" />
            <path d="M590 700 L590 640 Q610 624 630 640 L630 700 Z" fill="#1f2c22" />
            <path d="M498 700 L722 700 L714 724 L506 724 Z" fill="#aabcA8" opacity="0.9" />
          </g>
          {/* greenhouse at the garden's edge */}
          <g opacity="0.95">
            <path d="M1368 900 L1368 540 Q1458 470 1548 540 L1548 900 Z" fill="#8fb8a0" opacity="0.4" />
            <path d="M1368 900 L1368 540 Q1458 470 1548 540 L1548 900" fill="none" stroke="#cfdcc9" strokeWidth="6" />
            <g stroke="#cfdcc9" strokeWidth="4" fill="none">
              <path d="M1458 490 L1458 900 M1396 566 L1396 900 M1520 566 L1520 900 M1382 620 L1534 620 M1372 700 L1544 700" />
            </g>
            <path d="M1340 900 L1340 560 Q1368 520 1396 528" stroke="#cfdcc9" strokeWidth="5" fill="none" />
          </g>
          {/* standing stone monuments */}
          <g>
            <g fill="#a9b8a5">
              <path d="M196 744 L196 700 Q196 672 225 672 Q254 672 254 700 L254 744 Z" />
              <path d="M276 750 L276 712 Q276 690 298 690 Q320 690 320 712 L320 750 Z" />
              <path d="M340 746 L340 716 Q340 698 358 698 Q376 698 376 716 L376 746 Z" />
            </g>
            <g stroke="#5e7260" strokeWidth="2.5" opacity="0.8">
              <path d="M212 700 L238 700 M212 710 L232 710 M292 716 L306 716 M352 716 L364 716" />
            </g>
            <rect x="180" y="744" width="220" height="16" rx="4" fill="#96a894" />
          </g>
          {/* winding garden path */}
          <path
            d="M0 880 C 300 830 500 870 800 838 C 1100 806 1300 850 1600 820 L1600 862 C 1300 892 1100 852 800 882 C 500 912 300 872 0 918 Z"
            fill="#cdd8c6"
            opacity="0.5"
          />
          {/* tended thorns along the walls */}
          <g stroke="#2e4434" strokeWidth="5" fill="none" strokeLinecap="round" opacity="0.9">
            <path d="M120 860 L160 820 L200 856 L250 812 L300 850 L360 806 L420 844 L460 816" />
            <path d="M700 866 L740 830 L780 862 L830 822 L880 856" />
          </g>
          {/* overgrown roof vegetation */}
          <g fill="#3e5a46" opacity="0.9">
            <ellipse cx="150" cy="506" rx="12" ry="8" />
            <ellipse cx="240" cy="502" rx="14" ry="9" />
            <ellipse cx="330" cy="507" rx="11" ry="7" />
            <ellipse cx="410" cy="503" rx="13" ry="8" />
            <ellipse cx="560" cy="470" rx="14" ry="9" />
            <ellipse cx="655" cy="480" rx="12" ry="8" />
          </g>
        </svg>
      </ParallaxLayer>

      {/* L03 hanging vines + garden haze */}
      <ParallaxLayer depth={0.34} z={14}>
        <svg className="scene-svg" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice" aria-hidden>
          <defs>
            <linearGradient id="qg-mist" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor={palette.glow} stopOpacity="0" />
              <stop offset="1" stopColor={palette.glow} stopOpacity="0.2" />
            </linearGradient>
            <radialGradient id="qg-pollen" cx="0.5" cy="0.5" r="0.5">
              <stop offset="0" stopColor={palette.glow} stopOpacity="0.6" />
              <stop offset="1" stopColor={palette.glow} stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect y="580" width="1600" height="240" fill="url(#qg-mist)" />
          {/* hanging vines */}
          <g stroke="#4a6a52" strokeWidth="3" fill="none" strokeLinecap="round" className="boss-sway" style={{ transformOrigin: "140px 0px" }}>
            <path d="M140 0 q-8 70 4 120 q10 40 -2 66" />
            <path d="M154 40 q10 26 2 48" />
          </g>
          <g stroke="#4a6a52" strokeWidth="2.6" fill="none" strokeLinecap="round" className="boss-sway" style={{ transformOrigin: "480px 0px" }}>
            <path d="M480 0 q6 56 -2 96 q-8 34 4 54" />
          </g>
          <g stroke="#44604c" strokeWidth="2.4" fill="none" strokeLinecap="round" className="boss-sway" style={{ transformOrigin: "1040px 0px" }}>
            <path d="M1040 0 q-6 46 2 78 q6 28 -2 46" />
          </g>
          <g stroke="#4a6a52" strokeWidth="3" fill="none" strokeLinecap="round" className="boss-sway" style={{ transformOrigin: "1420px 0px" }}>
            <path d="M1420 0 q8 62 -2 108 q-8 36 4 58" />
            <path d="M1434 36 q-10 22 -4 42" />
          </g>
          <g stroke="#44604c" strokeWidth="2.2" fill="none" strokeLinecap="round" className="boss-sway" style={{ transformOrigin: "760px 0px" }}>
            <path d="M760 0 q-6 40 2 70" />
          </g>
          {/* vine leaves */}
          <g fill="#3e5a46" opacity="0.85">
            <ellipse cx="132" cy="110" rx="9" ry="5" />
            <ellipse cx="152" cy="150" rx="8" ry="5" />
            <ellipse cx="474" cy="90" rx="8" ry="5" />
            <ellipse cx="1046" cy="70" rx="7" ry="4.4" />
            <ellipse cx="1414" cy="120" rx="9" ry="5" />
          </g>
          {/* pollen glow + petals drifting low */}
          <g className="boss-pulse">
            <circle cx="300" cy="420" r="16" fill="url(#qg-pollen)" />
            <circle cx="760" cy="300" r="20" fill="url(#qg-pollen)" />
            <circle cx="1300" cy="640" r="16" fill="url(#qg-pollen)" />
            <circle cx="520" cy="660" r="14" fill="url(#qg-pollen)" />
          </g>
          <g fill="#f4faf0" opacity="0.5">
            <ellipse cx="400" cy="500" rx="4" ry="2.4" transform="rotate(-24 400 500)" />
            <ellipse cx="900" cy="560" rx="4" ry="2.4" transform="rotate(18 900 560)" />
            <ellipse cx="1160" cy="700" rx="4" ry="2.4" transform="rotate(-12 1160 700)" />
          </g>
          {/* mid garden bushes */}
          <g fill="#2e4434" opacity="0.85">
            <ellipse cx="150" cy="668" rx="46" ry="22" />
            <ellipse cx="210" cy="678" rx="36" ry="18" />
            <ellipse cx="910" cy="650" rx="52" ry="24" />
            <ellipse cx="970" cy="662" rx="38" ry="18" />
            <ellipse cx="1240" cy="672" rx="44" ry="20" />
          </g>
        </svg>
      </ParallaxLayer>

      {/* L07 foreground thorns and leaves */}
      <ParallaxLayer depth={0.85} z={25}>
        <svg className="scene-svg" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice" aria-hidden>
          <g fill="#0d130e">
            <path d="M0 900 L0 770 Q90 750 170 792 Q220 818 240 900 Z" />
            <path d="M1600 900 L1600 760 Q1490 748 1400 800 Q1350 830 1330 900 Z" />
            <path d="M620 900 Q700 862 780 886 Q820 898 840 900 Z" />
          </g>
          <g stroke="#0d130e" strokeWidth="7" fill="none" strokeLinecap="round">
            <path d="M40 830 Q140 780 260 800 Q360 816 440 790" />
            <path d="M1560 820 Q1460 780 1340 806" />
          </g>
          <g stroke="#0d130e" strokeWidth="4" fill="none" strokeLinecap="round">
            <path d="M150 800 l-14 -22 M230 794 l12 -24 M330 810 l-12 -22 M420 792 l14 -20" />
            <path d="M1480 792 l-14 -20 M1400 800 l12 -22" />
          </g>
          <g fill="#0d130e">
            <path d="M500 900 q10 -70 54 -96 q20 34 8 96 Z" />
            <path d="M560 900 q26 -52 66 -60 q6 34 -18 60 Z" />
            <path d="M1180 900 q-8 -60 -48 -84 q-18 30 -6 84 Z" />
            <path d="M1240 900 q-20 -44 -50 -52 q-2 30 14 52 Z" />
          </g>
        </svg>
      </ParallaxLayer>
    </>
  );
}
