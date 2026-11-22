"use client";

import type { Palette } from "@/lib/types";
import ParallaxLayer from "@/components/world/ParallaxLayer";

/**
 * Layer 01–03 + 07 — Resting Grounds, original recreation of the cemetery
 * composition: blue-gray dusk over pale stone monuments, rows of tombstones,
 * the dream shrine flanked by statues, the Seer's alcove, and the still lake
 * shining at the horizon. Composition notes:
 * hollowknight.wiki/w/Resting_Grounds (CC BY-SA text, paraphrased) — no game
 * art reproduced.
 */
export default function RestingGroundsScene({ palette }: { palette: Palette }) {
  return (
    <>
      {/* L01 dusk sky + the lake far off */}
      <ParallaxLayer depth={0.08} z={5}>
        <svg className="scene-svg" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice" aria-hidden>
          <defs>
            <linearGradient id="rg-sky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#0e1420" />
              <stop offset="0.5" stopColor={palette.deep} />
              <stop offset="1" stopColor="#2c3a54" />
            </linearGradient>
            <radialGradient id="rg-moon" cx="0.76" cy="0.2" r="0.3">
              <stop offset="0" stopColor={palette.glow} stopOpacity="0.4" />
              <stop offset="1" stopColor={palette.glow} stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="1600" height="900" fill="url(#rg-sky)" />
          <rect width="1600" height="900" fill="url(#rg-moon)" />
          <circle cx="1210" cy="190" r="38" fill={palette.glow} opacity="0.85" />
          <circle cx="1210" cy="190" r="52" fill="none" stroke={palette.glow} strokeOpacity="0.2" />
          {/* distant blue hills */}
          <path d="M0 560 Q220 500 440 545 Q680 480 920 540 Q1160 490 1400 535 Q1520 520 1600 540 L1600 900 L0 900 Z" fill="#1a2536" opacity="0.85" />
          {/* the lake, hinted at the horizon */}
          <path d="M980 560 L1600 556 L1600 640 Q1300 660 980 632 Z" fill="#2a3c58" opacity="0.75" />
          <g stroke={palette.accent} strokeWidth="2" opacity="0.35" strokeLinecap="round">
            <path d="M1040 590 L1120 590 M1180 606 L1280 606 M1330 584 L1420 584 M1470 612 L1560 612" />
          </g>
        </svg>
      </ParallaxLayer>

      {/* L02 the cemetery — shrine, alcove, monuments */}
      <ParallaxLayer depth={0.22} z={10}>
        <svg className="scene-svg" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice" aria-hidden>
          {/* bare tree behind the shrine */}
          <g stroke="#0f1622" strokeWidth="10" fill="none" strokeLinecap="round">
            <path d="M700 742 L700 560 M700 620 L660 558 M700 644 L742 580 M700 596 L668 548" />
          </g>
          {/* cemetery ground */}
          <path d="M0 900 L0 756 Q300 736 600 754 Q900 772 1200 748 Q1440 730 1600 750 L1600 900 Z" fill="#141b2a" />
          {/* dream shrine — statues flanking the arch */}
          <g>
            <rect x="640" y="560" width="220" height="188" fill="#8a99b2" />
            <path d="M626 566 L750 480 L874 566 Z" fill="#a4b2c8" />
            <path d="M718 748 L718 640 Q750 616 782 640 L782 748 Z" fill="#101724" />
            <circle cx="750" cy="556" r="14" fill={palette.glow} opacity="0.6" className="boss-pulse" />
            <g fill="#b4c0d4">
              <path d="M596 748 L596 620 Q618 588 640 620 L640 748 Z" />
              <circle cx="618" cy="610" r="11" />
              <path d="M860 748 L860 620 Q882 588 904 620 L904 748 Z" />
              <circle cx="882" cy="610" r="11" />
            </g>
            <g stroke="#5a6a84" strokeWidth="2" opacity="0.7">
              <path d="M660 610 L840 610" />
            </g>
          </g>
          {/* the Seer's alcove */}
          <g>
            <path d="M1170 762 L1170 520 Q1290 452 1410 520 L1410 762 Z" fill="#8494ae" opacity="0.85" />
            <path d="M1226 762 L1226 596 Q1290 556 1354 596 L1354 762 Z" fill="#101724" />
            <g>
              <ellipse cx="1290" cy="652" rx="26" ry="30" fill="#cdd8ea" />
              <circle cx="1290" cy="614" r="12" fill="#dde6f4" />
              <path d="M1282 606 Q1290 596 1298 606 L1298 620 L1282 620 Z" fill="#eef3fb" />
            </g>
            <circle cx="1290" cy="556" r="5" fill={palette.glow} opacity="0.8" className="boss-pulse" />
          </g>
          {/* pale monuments — left cluster */}
          <g>
            <g fill="#b6c2d6">
              <path d="M120 756 L120 668 Q120 646 142 646 Q164 646 164 668 L164 756 Z" />
              <path d="M196 758 L196 684 Q196 666 214 666 Q232 666 232 684 L232 758 Z" />
              <path d="M256 756 L256 694 L296 694 L296 756 Z" />
            </g>
            <g stroke="#5a6a84" strokeWidth="2.4" opacity="0.75">
              <path d="M132 668 L152 668 M136 680 L150 680 M204 688 L224 688 M264 704 L288 704" />
            </g>
          </g>
          {/* pale monuments — right cluster */}
          <g>
            <g fill="#a9b6cc">
              <path d="M980 764 L980 700 Q980 682 1000 682 Q1020 682 1020 700 L1020 764 Z" />
              <path d="M1048 766 L1048 716 Q1048 700 1064 700 Q1080 700 1080 716 L1080 766 Z" />
              <path d="M1104 764 L1104 728 L1136 728 L1136 764 Z" />
            </g>
            <g stroke="#5a6a84" strokeWidth="2" opacity="0.7">
              <path d="M990 712 L1010 712 M1056 722 L1072 722 M1112 740 L1128 740" />
            </g>
          </g>
          {/* pale monuments — far right */}
          <g>
            <g fill="#b6c2d6">
              <path d="M1470 758 L1470 684 Q1470 664 1492 664 Q1514 664 1514 684 L1514 758 Z" />
              <path d="M1540 760 L1540 710 Q1540 696 1556 696 Q1572 696 1572 710 L1572 760 Z" />
            </g>
            <g stroke="#5a6a84" strokeWidth="2.4" opacity="0.75">
              <path d="M1482 688 L1502 688 M1486 700 L1498 700 M1548 716 L1564 716" />
            </g>
          </g>
          {/* stone path winding through the graves */}
          <path d="M0 830 Q300 808 600 834 Q900 858 1200 820 Q1420 796 1600 824 L1600 858 Q1300 890 1000 864 Q700 838 400 868 Q180 890 0 872 Z" fill="#9aa8c0" opacity="0.35" />
        </svg>
      </ParallaxLayer>

      {/* L03 essence wisps + dream haze */}
      <ParallaxLayer depth={0.32} z={14}>
        <svg className="scene-svg" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice" aria-hidden>
          <defs>
            <linearGradient id="rg-haze" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor={palette.accent} stopOpacity="0" />
              <stop offset="1" stopColor={palette.accent} stopOpacity="0.28" />
            </linearGradient>
            <radialGradient id="rg-wisp" cx="0.5" cy="0.5" r="0.5">
              <stop offset="0" stopColor={palette.glow} stopOpacity="0.55" />
              <stop offset="1" stopColor={palette.glow} stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect y="600" width="1600" height="240" fill="url(#rg-haze)" opacity="0.5" />
          {/* rising essence */}
          <g className="boss-pulse">
            <circle cx="360" cy="520" r="18" fill="url(#rg-wisp)" />
            <circle cx="820" cy="430" r="22" fill="url(#rg-wisp)" />
            <circle cx="1060" cy="360" r="16" fill="url(#rg-wisp)" />
            <circle cx="1480" cy="480" r="20" fill="url(#rg-wisp)" />
            <circle cx="600" cy="640" r="14" fill="url(#rg-wisp)" />
          </g>
          {/* pale motes */}
          <g fill={palette.glow} opacity="0.5" className="boss-pulse">
            <circle cx="240" cy="380" r="2" />
            <circle cx="700" cy="330" r="1.8" />
            <circle cx="980" cy="540" r="2.2" />
            <circle cx="1380" cy="330" r="1.6" />
            <circle cx="180" cy="620" r="2" />
          </g>
          {/* drifting wisps */}
          <g stroke="#d8e8ff" strokeWidth="2.4" fill="none" strokeLinecap="round" opacity="0.3" className="boss-sway" style={{ transformOrigin: "500px 380px" }}>
            <path d="M500 380 q-14 -18 -6 -36 q8 -16 -2 -32" />
          </g>
          <g stroke="#d8e8ff" strokeWidth="2" fill="none" strokeLinecap="round" opacity="0.25" className="boss-sway" style={{ transformOrigin: "1150px 440px" }}>
            <path d="M1150 440 q12 -16 6 -32 q-6 -14 2 -28" />
          </g>
        </svg>
      </ParallaxLayer>

      {/* L07 foreground graves */}
      <ParallaxLayer depth={0.85} z={25}>
        <svg className="scene-svg" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice" aria-hidden>
          <g fill="#080c14">
            <path d="M0 900 L0 790 Q80 780 150 802 L170 900 Z" />
            <path d="M1600 900 L1600 780 Q1500 772 1430 800 L1410 900 Z" />
            {/* near grave silhouettes */}
            <path d="M180 900 L180 812 Q180 788 208 788 Q236 788 236 812 L236 900 Z" />
            <path d="M420 900 L420 826 Q420 808 442 808 Q464 808 464 826 L464 900 Z" />
            <path d="M1140 900 L1140 818 Q1140 796 1166 796 Q1192 796 1192 818 L1192 900 Z" />
            <path d="M1380 900 L1380 830 Q1380 812 1402 812 Q1424 812 1424 830 L1424 900 Z" />
          </g>
          {/* iron fence section, left edge */}
          <g stroke="#0a0f18" strokeWidth="6" strokeLinecap="round">
            <path d="M40 810 L40 700 M80 812 L80 692 M120 814 L120 700" />
            <path d="M24 724 L136 718" strokeWidth="7" />
          </g>
          {/* grass tufts */}
          <g stroke="#0a0f18" strokeWidth="4" fill="none" strokeLinecap="round">
            <path d="M300 886 q4 -18 10 -24 M312 888 q6 -14 14 -18 M328 886 q2 -16 8 -22" />
            <path d="M700 890 q4 -16 10 -22 M712 890 q5 -13 12 -17 M726 888 q2 -15 8 -20" />
            <path d="M1000 886 q4 -16 10 -22 M1012 886 q5 -13 12 -17" />
            <path d="M1300 888 q4 -16 10 -22 M1312 888 q5 -13 12 -17" />
          </g>
        </svg>
      </ParallaxLayer>
    </>
  );
}
