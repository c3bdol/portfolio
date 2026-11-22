"use client";

import type { Palette } from "@/lib/types";
import ParallaxLayer from "@/components/world/ParallaxLayer";

/**
 * Layer 01–03 + 07 — Greenpath: dense moss over old stone, the lake with its
 * half-submerged statue, a glowing acid pool below, layered foliage. Notes
 * after hollowknight.wiki/w/Greenpath (CC BY-SA, paraphrased) — no game art
 * reproduced.
 */
export default function GreenpathScene({ palette }: { palette: Palette }) {
  return (
    <>
      {/* L01 deep green haze + light bleeding through the canopy */}
      <ParallaxLayer depth={0.08} z={5}>
        <svg className="scene-svg" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice" aria-hidden>
          <defs>
            <linearGradient id="gp-canopy" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#0a1308" />
              <stop offset="0.55" stopColor={palette.deep} />
              <stop offset="1" stopColor="#1c2f13" />
            </linearGradient>
            <radialGradient id="gp-shaft-glow" cx="0.72" cy="0.1" r="0.5">
              <stop offset="0" stopColor={palette.glow} stopOpacity="0.3" />
              <stop offset="1" stopColor={palette.glow} stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="1600" height="900" fill="url(#gp-canopy)" />
          <rect width="1600" height="900" fill="url(#gp-shaft-glow)" />
          {/* far moss ridges */}
          <path d="M0 560 Q220 500 440 540 Q680 580 900 536 Q1140 494 1380 542 Q1500 564 1600 548 L1600 760 L0 760 Z" fill={palette.base} opacity="0.14" />
          <path d="M0 640 Q280 596 560 630 Q860 664 1140 622 Q1400 588 1600 634 L1600 800 L0 800 Z" fill="#0e1a0a" />
          {/* distant fireflies */}
          <g fill={palette.glow}>
            <circle cx="300" cy="470" r="2.2" opacity="0.3" className="boss-pulse" />
            <circle cx="980" cy="430" r="2" opacity="0.24" />
            <circle cx="1420" cy="500" r="2.2" opacity="0.28" className="boss-pulse" />
          </g>
        </svg>
      </ParallaxLayer>

      {/* L02 the statue's lake, mossy ruins, glowing acid pool */}
      <ParallaxLayer depth={0.22} z={10}>
        <svg className="scene-svg" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice" aria-hidden>
          <defs>
            <radialGradient id="gp-acid" cx="0.5" cy="0.55" r="0.6">
              <stop offset="0" stopColor={palette.accent} stopOpacity="0.5" />
              <stop offset="0.6" stopColor={palette.accent} stopOpacity="0.18" />
              <stop offset="1" stopColor={palette.accent} stopOpacity="0" />
            </radialGradient>
          </defs>
          {/* mossy cliff wall, far left */}
          <path d="M0 0 L0 900 L180 900 Q156 620 188 380 Q208 160 118 0 Z" fill="#1a2a12" />
          <g fill={palette.accent} opacity="0.16">
            <ellipse cx="70" cy="250" rx="42" ry="18" />
            <ellipse cx="120" cy="480" rx="36" ry="14" />
            <ellipse cx="90" cy="680" rx="46" ry="18" />
          </g>
          {/* the lake */}
          <ellipse cx="420" cy="648" rx="270" ry="44" fill="#0f1c14" />
          <ellipse cx="420" cy="644" rx="240" ry="34" fill="#142318" />
          <path d="M180 648 Q420 596 660 648" stroke={palette.accent} strokeOpacity="0.18" strokeWidth="3" fill="none" />
          {/* the stone statue rising from the water */}
          <g>
            <circle cx="430" cy="466" r="44" fill="none" stroke={palette.base} strokeOpacity="0.5" strokeWidth="9" />
            <circle cx="430" cy="466" r="27" fill="#26331d" />
            <path d="M388 620 Q392 520 430 496 Q468 520 472 620 Z" fill="#22301b" />
            <path d="M404 560 Q430 546 456 560" stroke="#182412" strokeWidth="6" fill="none" strokeLinecap="round" />
            <ellipse cx="410" cy="520" rx="18" ry="8" fill={palette.accent} opacity="0.3" />
            <ellipse cx="452" cy="540" rx="14" ry="7" fill={palette.accent} opacity="0.24" />
          </g>
          {/* moss-covered ruin arch, right */}
          <g>
            <path d="M1256 434 L1256 306 L1290 306 L1290 434 Z" fill="#1e2b15" />
            <path d="M1384 434 L1384 282 L1420 282 L1420 434 Z" fill="#1e2b15" />
            <path d="M1298 318 L1376 302 L1382 330 L1304 346 Z" fill="#1e2b15" />
            <path d="M1256 434 L1420 434 L1420 450 L1256 450 Z" fill="#16220f" />
            <ellipse cx="1273" cy="302" rx="24" ry="10" fill={palette.accent} opacity="0.32" />
            <ellipse cx="1402" cy="278" rx="26" ry="11" fill={palette.accent} opacity="0.36" />
          </g>
          {/* acid pool below, glowing */}
          <path d="M660 764 Q900 716 1140 748 Q1290 768 1330 806 Q1120 842 880 830 Q730 820 660 764 Z" fill="#18260f" />
          <ellipse cx="1000" cy="786" rx="300" ry="60" fill="url(#gp-acid)" className="boss-pulse" />
          <g fill={palette.glow}>
            <circle cx="880" cy="788" r="4" opacity="0.4" />
            <circle cx="990" cy="774" r="3" opacity="0.34" />
            <circle cx="1120" cy="796" r="4.4" opacity="0.38" />
          </g>
          {/* shore vegetation */}
          <g stroke={palette.base} strokeOpacity="0.45" strokeWidth="5" strokeLinecap="round" fill="none">
            <path d="M660 700 q-10 -50 6 -86" />
            <path d="M686 706 q2 -44 22 -70" />
            <path d="M1480 720 q-8 -46 8 -78" />
            <path d="M1508 724 q4 -40 20 -62" />
          </g>
          <g fill="#1e3412">
            <ellipse cx="250" cy="740" rx="70" ry="26" />
            <ellipse cx="560" cy="756" rx="56" ry="22" />
            <ellipse cx="1420" cy="760" rx="76" ry="26" />
          </g>
          {/* hanging vines */}
          <g stroke="#14230f" strokeWidth="4" fill="none" strokeLinecap="round">
            <path d="M760 0 q-6 90 8 170" />
            <path d="M1010 0 q8 70 -4 140" />
            <path d="M1260 0 q-8 80 6 150" />
          </g>
          <g fill="#22380f">
            <ellipse cx="764" cy="120" rx="8" ry="14" />
            <ellipse cx="1004" cy="96" rx="7" ry="12" />
            <ellipse cx="1264" cy="110" rx="8" ry="13" />
          </g>
          {/* ground bank */}
          <path d="M0 900 L0 792 Q400 768 800 784 Q1200 800 1600 778 L1600 900 Z" fill="#0f1a0a" />
        </svg>
      </ParallaxLayer>

      {/* L03 mist band + drifting spores */}
      <ParallaxLayer depth={0.35} z={14}>
        <svg className="scene-svg" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice" aria-hidden>
          <defs>
            <linearGradient id="gp-mist" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor={palette.glow} stopOpacity="0" />
              <stop offset="1" stopColor={palette.glow} stopOpacity="0.2" />
            </linearGradient>
          </defs>
          <rect y="500" width="1600" height="340" fill="url(#gp-mist)" />
          <g fill={palette.glow}>
            <circle cx="360" cy="430" r="2.6" opacity="0.34" className="boss-pulse" />
            <circle cx="820" cy="360" r="2.2" opacity="0.26" />
            <circle cx="1160" cy="470" r="2.6" opacity="0.3" className="boss-pulse" />
            <circle cx="1440" cy="380" r="2.2" opacity="0.24" />
          </g>
          {/* acid glow reflections */}
          <ellipse cx="1000" cy="742" rx="200" ry="16" fill={palette.accent} opacity="0.12" />
          <ellipse cx="980" cy="760" rx="120" ry="10" fill={palette.accent} opacity="0.1" />
        </svg>
      </ParallaxLayer>

      {/* L07 giant leaves, ferns and hanging strands */}
      <ParallaxLayer depth={0.88} z={25}>
        <svg className="scene-svg" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice" aria-hidden>
          <g fill="#0a1408">
            {/* canopy fronds, top left */}
            <path d="M0 0 L0 210 Q120 200 226 120 Q260 92 250 60 Q180 110 96 118 Q40 60 0 0 Z" />
            <path d="M0 0 L0 120 Q90 116 170 62 Q200 42 194 20 Q140 62 70 62 Q30 30 0 0 Z" opacity="0.9" />
            {/* canopy fronds, top right */}
            <path d="M1600 0 L1600 190 Q1480 182 1378 104 Q1344 76 1354 46 Q1424 94 1506 100 Q1560 48 1600 0 Z" />
            <path d="M1600 0 L1600 96 Q1520 94 1448 48 Q1420 28 1426 10 Q1480 46 1544 44 Q1574 20 1600 0 Z" opacity="0.9" />
          </g>
          {/* ferns */}
          <g stroke="#0c1a09" strokeWidth="5" strokeLinecap="round" fill="none">
            <path d="M120 900 Q116 830 132 782" />
            <path d="M126 846 l-34 -18 M128 820 l-30 -26 M132 800 l-24 -30" strokeWidth="3.6" />
            <path d="M1460 900 Q1466 826 1448 776" />
            <path d="M1454 844 l36 -20 M1452 818 l32 -28 M1448 798 l26 -32" strokeWidth="3.6" />
            <path d="M820 900 Q826 844 814 806" />
            <path d="M818 852 l-30 -14 M816 830 l-26 -20" strokeWidth="3.2" />
          </g>
          {/* dark moss mounds */}
          <g fill="#091206">
            <ellipse cx="380" cy="892" rx="120" ry="34" />
            <ellipse cx="1200" cy="896" rx="150" ry="38" />
          </g>
          {/* hanging strands */}
          <g stroke="#0a1408" strokeWidth="4" fill="none" strokeLinecap="round">
            <path d="M560 0 q-10 110 6 210" />
            <path d="M1140 0 q10 96 -6 190" />
          </g>
          <ellipse cx="562" cy="160" rx="9" ry="16" fill="#0a1408" />
          <ellipse cx="1134" cy="140" rx="9" ry="15" fill="#0a1408" />
        </svg>
      </ParallaxLayer>
    </>
  );
}
