"use client";

import type { Palette } from "@/lib/types";
import ParallaxLayer from "@/components/world/ParallaxLayer";

/**
 * Layer 01–03 + 07 — Fungal Wastes, original recreation of the cavern composition:
 * large mushrooms of every size, floating mushroom platforms over caustic acid,
 * ochre-brown earth beneath a purple haze, and the carved gate of the mantis village.
 * Composition notes: hollowknight.wiki/w/Fungal_Wastes (CC BY-SA text, paraphrased)
 * — no game art reproduced.
 */
export default function FungalWastesScene({ palette }: { palette: Palette }) {
  return (
    <>
      {/* L01 spore haze + far mushroom skyline */}
      <ParallaxLayer depth={0.08} z={5}>
        <svg className="scene-svg" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice" aria-hidden>
          <defs>
            <linearGradient id="fw-sky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#1a0f22" />
              <stop offset="0.45" stopColor="#3a2244" />
              <stop offset="0.8" stopColor={palette.deep} stopOpacity="0.85" />
              <stop offset="1" stopColor="#5a3a52" />
            </linearGradient>
            <radialGradient id="fw-haze" cx="0.6" cy="0.3" r="0.5">
              <stop offset="0" stopColor={palette.glow} stopOpacity="0.18" />
              <stop offset="1" stopColor={palette.glow} stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="1600" height="900" fill="url(#fw-sky)" />
          <rect width="1600" height="900" fill="url(#fw-haze)" />
          {/* distant mushroom skyline */}
          <path
            d="M0 900 L0 668 Q50 648 84 668 L84 636 Q116 592 150 636 L150 672 Q210 652 252 676 L252 634 Q292 588 334 634 L334 682 Q400 662 448 688 L448 640 Q488 596 530 640 L530 690 Q610 668 668 696 L668 648 Q708 606 750 648 L750 700 Q830 678 890 706 L890 700 Q960 676 1020 700 L1020 662 Q1058 622 1098 662 L1098 706 Q1170 688 1220 714 L1220 668 Q1258 630 1298 668 L1298 716 Q1370 700 1420 724 L1420 684 Q1460 648 1500 684 L1500 730 Q1550 716 1600 736 L1600 900 Z"
            fill="#2c1a34"
            opacity="0.9"
          />
          <g fill={palette.glow} opacity="0.2">
            <circle cx="300" cy="560" r="3" />
            <circle cx="700" cy="540" r="2.4" />
            <circle cx="1120" cy="580" r="3" />
          </g>
        </svg>
      </ParallaxLayer>

      {/* L02 the wastes: mushrooms, platforms, mantis gate */}
      <ParallaxLayer depth={0.22} z={10}>
        <svg className="scene-svg" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice" aria-hidden>
          <defs>
            <linearGradient id="fw-acid" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#cfe08a" stopOpacity="0.5" />
              <stop offset="1" stopColor="#3a4a1e" stopOpacity="0.85" />
            </linearGradient>
            <radialGradient id="fw-pool" cx="0.5" cy="0.5" r="0.5">
              <stop offset="0" stopColor="#e4f0a0" stopOpacity="0.45" />
              <stop offset="1" stopColor="#e4f0a0" stopOpacity="0" />
            </radialGradient>
          </defs>
          {/* earth mounds */}
          <path d="M0 900 L0 760 Q120 730 260 756 Q420 724 580 752 Q760 716 940 748 Q1120 720 1300 750 Q1460 728 1600 752 L1600 900 Z" fill="#241530" />
          {/* left mushroom cluster */}
          <g>
            <path d="M150 900 L146 706 Q146 664 172 652 Q198 664 198 706 L194 900 Z" fill="#3a2444" />
            <path d="M78 668 C 96 592 214 588 252 664 C 210 696 120 698 78 668 Z" fill="#7a3f70" />
            <path d="M96 656 C 116 606 200 602 232 656 C 196 676 130 678 96 656 Z" fill="#5a2c54" opacity="0.7" />
            <circle cx="140" cy="628" r="7" fill={palette.glow} opacity="0.5" />
            <circle cx="186" cy="622" r="5" fill={palette.glow} opacity="0.4" />
            <circle cx="210" cy="644" r="4" fill={palette.glow} opacity="0.35" />
          </g>
          <g>
            <path d="M52 900 L50 788 Q50 762 64 754 Q78 762 78 788 L76 900 Z" fill="#331f3c" />
            <path d="M18 800 C 30 756 88 754 108 798 C 84 818 40 820 18 800 Z" fill="#5a2c54" />
          </g>
          {/* floating mushroom platforms */}
          <g>
            <path d="M560 566 C 572 528 636 526 652 562 C 628 578 584 580 560 566 Z" fill="#8a4a78" />
            <path d="M600 574 L600 606 Q606 616 612 606 L612 574 Z" fill="#2c1a34" />
            <path d="M566 560 Q606 546 646 560" stroke={palette.glow} strokeWidth="2.4" opacity="0.3" fill="none" />
          </g>
          <g>
            <path d="M668 486 C 680 446 748 444 764 482 C 738 500 694 502 668 486 Z" fill="#6e3a64" />
            <path d="M710 494 L710 530 Q716 540 722 530 L722 494 Z" fill="#2c1a34" />
            <circle cx="700" cy="468" r="5" fill={palette.glow} opacity="0.4" />
            <circle cx="736" cy="464" r="4" fill={palette.glow} opacity="0.35" />
          </g>
          <g>
            <path d="M830 596 C 842 558 908 556 924 592 C 898 610 856 612 830 596 Z" fill="#8a4a78" />
            <path d="M872 604 L872 638 Q878 648 884 638 L884 604 Z" fill="#2c1a34" />
          </g>
          {/* right mushroom pair */}
          <g>
            <path d="M1040 900 L1036 742 Q1036 700 1062 688 Q1088 700 1088 742 L1084 900 Z" fill="#3a2444" />
            <path d="M952 706 C 972 622 1110 618 1150 700 C 1104 736 1000 738 952 706 Z" fill="#6e3a64" />
            <path d="M980 692 C 1000 646 1096 642 1122 690 C 1086 712 1016 714 980 692 Z" fill="#542a4e" opacity="0.7" />
            <circle cx="1020" cy="660" r="7" fill={palette.glow} opacity="0.45" />
            <circle cx="1070" cy="652" r="5" fill={palette.glow} opacity="0.4" />
          </g>
          <g>
            <path d="M1196 900 L1194 806 Q1194 782 1208 774 Q1222 782 1222 806 L1220 900 Z" fill="#331f3c" />
            <path d="M1136 816 C 1150 768 1252 764 1282 812 C 1246 836 1170 838 1136 816 Z" fill="#5a2c54" />
          </g>
          {/* mantis village entrance carving */}
          <g>
            <path d="M1276 900 L1276 566 Q1300 522 1362 514 L1508 514 Q1568 522 1584 566 L1584 900 Z" fill="#2e1c38" />
            <path d="M1300 900 L1300 586 Q1320 548 1372 542 L1494 542 Q1544 548 1560 586 L1560 900 L1478 900 L1478 716 Q1428 672 1380 716 L1380 900 Z" fill="#1c1026" />
            <g stroke={palette.glow} strokeOpacity="0.55" strokeWidth="5" fill="none" strokeLinecap="round" strokeLinejoin="round">
              <path d="M1420 566 L1402 602 L1438 602 Z" />
              <path d="M1404 570 q-14 -18 -30 -22 M1436 570 q14 -18 30 -22" />
              <path d="M1402 602 L1420 640 L1438 602" />
              <path d="M1414 618 q-22 18 -16 52 M1426 618 q22 18 16 52" />
            </g>
            <g stroke={palette.glow} strokeOpacity="0.22" strokeWidth="3">
              <path d="M1312 620 L1352 620 M1500 620 L1544 620" />
            </g>
          </g>
          {/* caustic acid pools */}
          <rect y="816" width="1600" height="84" fill="url(#fw-acid)" opacity="0.75" />
          <ellipse cx="500" cy="822" rx="240" ry="30" fill="url(#fw-pool)" />
          <ellipse cx="1120" cy="830" rx="280" ry="32" fill="url(#fw-pool)" />
          <ellipse cx="80" cy="836" rx="180" ry="26" fill="url(#fw-pool)" />
          <g stroke="#e4f0a0" strokeWidth="3" opacity="0.35" fill="none" strokeLinecap="round">
            <path d="M320 814 q100 -10 200 0" />
            <path d="M980 824 q120 -12 240 0" />
          </g>
          <g fill="#f0f4c0" opacity="0.4">
            <circle cx="480" cy="806" r="4" />
            <circle cx="530" cy="812" r="3" />
            <circle cx="1080" cy="818" r="4" />
            <circle cx="1160" cy="826" r="3" />
          </g>
        </svg>
      </ParallaxLayer>

      {/* L03 spores + mid mushroom silhouettes */}
      <ParallaxLayer depth={0.34} z={14}>
        <svg className="scene-svg" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice" aria-hidden>
          <defs>
            <linearGradient id="fw-mist" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#c99be0" stopOpacity="0" />
              <stop offset="1" stopColor="#c99be0" stopOpacity="0.16" />
            </linearGradient>
            <radialGradient id="fw-spore" cx="0.5" cy="0.5" r="0.5">
              <stop offset="0" stopColor={palette.glow} stopOpacity="0.55" />
              <stop offset="1" stopColor={palette.glow} stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect y="600" width="1600" height="220" fill="url(#fw-mist)" />
          {/* mid silhouettes */}
          <g fill="#3c2446" opacity="0.75">
            <path d="M340 900 L338 806 Q338 786 350 780 Q362 786 362 806 L360 900 Z" />
            <path d="M300 822 C 310 782 388 780 408 818 C 384 834 328 836 300 822 Z" />
            <path d="M1080 900 L1078 820 Q1078 800 1090 794 Q1102 800 1102 820 L1100 900 Z" />
            <path d="M1042 836 C 1052 796 1128 794 1148 832 C 1124 848 1070 850 1042 836 Z" />
          </g>
          {/* drifting spores */}
          <g className="boss-pulse">
            <circle cx="400" cy="300" r="18" fill="url(#fw-spore)" />
            <circle cx="900" cy="260" r="24" fill="url(#fw-spore)" />
            <circle cx="1240" cy="380" r="16" fill="url(#fw-spore)" />
            <circle cx="300" cy="180" r="14" fill="url(#fw-spore)" />
            <circle cx="1450" cy="300" r="18" fill="url(#fw-spore)" />
            <circle cx="600" cy="200" r="12" fill="url(#fw-spore)" />
          </g>
          {/* hanging lichen */}
          <g stroke="#5a3a66" strokeWidth="3.4" fill="none" strokeLinecap="round" opacity="0.7" className="boss-sway" style={{ transformOrigin: "200px 0px" }}>
            <path d="M200 0 q-6 60 4 100 q8 34 -4 60" />
            <path d="M540 0 q8 44 -2 84 q-8 30 4 48" />
            <path d="M980 0 q-8 56 2 96" />
            <path d="M1380 0 q6 48 -4 88 q-8 28 4 44" />
          </g>
        </svg>
      </ParallaxLayer>

      {/* L07 foreground mushrooms */}
      <ParallaxLayer depth={0.85} z={25}>
        <svg className="scene-svg" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice" aria-hidden>
          <g fill="#170d1e">
            {/* left giant */}
            <path d="M118 900 L114 724 Q114 686 140 674 Q166 686 166 724 L162 900 Z" />
            <path d="M0 760 C 30 640 220 636 260 744 C 200 790 60 794 0 760 Z" />
            {/* right giant */}
            <path d="M1448 900 L1446 740 Q1446 706 1468 696 Q1490 706 1490 740 L1488 900 Z" />
            <path d="M1330 756 C 1356 660 1520 656 1600 740 L1600 796 C 1520 824 1390 822 1330 756 Z" />
            {/* center cluster */}
            <path d="M800 900 L798 826 Q798 806 812 800 Q826 806 826 826 L824 900 Z" />
            <path d="M766 838 C 776 800 850 798 868 834 C 844 850 792 852 766 838 Z" />
            <path d="M880 900 L879 852 Q879 838 889 833 Q899 838 899 852 L898 900 Z" />
            <path d="M858 858 C 866 830 920 828 932 856 C 914 868 878 870 858 858 Z" />
          </g>
          {/* spore stalks */}
          <g stroke="#170d1e" strokeWidth="4" fill="none" strokeLinecap="round">
            <path d="M300 892 q4 -30 -2 -52 M312 894 q8 -24 4 -44" />
            <path d="M640 894 q-4 -26 2 -46 M652 892 q6 -22 2 -40" />
            <path d="M1240 894 q4 -28 -2 -48 M1252 892 q8 -22 4 -40" />
          </g>
          <g fill="#170d1e" opacity="0.9">
            <circle cx="298" cy="838" r="4" />
            <circle cx="642" cy="846" r="3.4" />
            <circle cx="1238" cy="842" r="4" />
          </g>
        </svg>
      </ParallaxLayer>
    </>
  );
}
