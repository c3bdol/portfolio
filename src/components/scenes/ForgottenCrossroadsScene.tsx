"use client";

import type { Palette } from "@/lib/types";
import ParallaxLayer from "@/components/world/ParallaxLayer";

/**
 * Layer 01–03 + 07 — Forgotten Crossroads: cavern galleries, highway arches,
 * stone and rickety platforms, Gruz Mother's distant church. Composition notes
 * after hollowknight.wiki/w/Forgotten_Crossroads (CC BY-SA, paraphrased)
 * — no game art reproduced.
 */
export default function ForgottenCrossroadsScene({ palette }: { palette: Palette }) {
  return (
    <>
      {/* L01 deep cavern dark + far highway glow */}
      <ParallaxLayer depth={0.07} z={5}>
        <svg className="scene-svg" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice" aria-hidden>
          <defs>
            <linearGradient id="fc-depth" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#10151f" />
              <stop offset="0.55" stopColor={palette.deep} />
              <stop offset="1" stopColor="#161d2b" />
            </linearGradient>
            <radialGradient id="fc-far" cx="0.74" cy="0.34" r="0.3">
              <stop offset="0" stopColor={palette.glow} stopOpacity="0.12" />
              <stop offset="1" stopColor={palette.glow} stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="1600" height="900" fill="url(#fc-depth)" />
          <rect width="1600" height="900" fill="url(#fc-far)" />
          {/* distant gallery of the old highway, receding into the dark */}
          <g stroke={palette.accent} strokeOpacity="0.14" strokeWidth="3" fill="none">
            <path d="M700 470 L700 430 Q745 396 790 430 L790 470" />
            <path d="M810 470 L810 424 Q862 384 914 424 L914 470" />
            <path d="M936 470 L936 416 Q994 372 1052 416 L1052 470" />
          </g>
          <g fill={palette.glow}>
            <circle cx="745" cy="452" r="2.6" opacity="0.3" className="boss-pulse" />
            <circle cx="862" cy="446" r="2.4" opacity="0.26" />
            <circle cx="994" cy="440" r="2.6" opacity="0.3" className="boss-pulse" />
          </g>
          {/* far rubble horizon */}
          <path d="M0 520 Q260 496 520 512 Q800 528 1080 508 Q1340 492 1600 514 L1600 620 L0 620 Z" fill={palette.base} opacity="0.14" />
        </svg>
      </ParallaxLayer>

      {/* L02 crossroads — walls, highway arches, church, platforms, rickety planks */}
      <ParallaxLayer depth={0.22} z={10}>
        <svg className="scene-svg" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice" aria-hidden>
          {/* ceiling */}
          <path d="M0 0 L1600 0 L1600 96 Q1380 136 1180 100 Q980 62 780 112 Q580 156 380 104 Q190 62 0 108 Z" fill="#10151f" />
          {/* side walls */}
          <path d="M0 0 L0 900 L250 900 Q216 640 246 440 Q272 240 168 0 Z" fill="#161d29" />
          <path d="M1600 0 L1600 900 L1380 900 Q1414 640 1382 440 Q1354 236 1456 0 Z" fill="#161d29" />
          <g stroke={palette.base} strokeOpacity="0.2" strokeWidth="3" fill="none">
            <path d="M60 240 Q120 236 180 244 M40 560 Q110 552 190 560 M90 740 Q150 732 214 742" />
            <path d="M1420 260 Q1480 254 1544 262 M1408 580 Q1478 572 1552 580 M1440 750 Q1500 742 1560 752" />
          </g>
          {/* the underground highway viaduct */}
          <path d="M540 596 L540 442 Q860 392 1180 442 L1180 596 Z" fill="#1a2230" />
          <g fill="#0d1220">
            <path d="M600 596 L600 496 Q664 440 728 496 L728 596 Z" />
            <path d="M796 596 L796 488 Q866 428 936 488 L936 596 Z" />
            <path d="M992 596 L992 496 Q1056 440 1120 496 L1120 596 Z" />
          </g>
          <g stroke={palette.base} strokeOpacity="0.26" strokeWidth="3" fill="none">
            <path d="M548 470 Q860 424 1172 470" />
            <path d="M600 596 L600 496 M728 596 L728 496 M796 596 L796 488 M936 596 L936 488 M992 596 L992 496 M1120 596 L1120 496" />
          </g>
          {/* the distant church where the Gruz Mother nests */}
          <g>
            <path d="M1150 470 L1150 342 L1246 276 L1342 342 L1342 470 Z" fill="#131a26" />
            <path d="M1222 278 L1246 192 L1270 278 Z" fill="#131a26" />
            <circle cx="1246" cy="330" r="16" fill="none" stroke={palette.accent} strokeOpacity="0.35" strokeWidth="3" />
            <path d="M1190 372 L1190 420 Q1198 430 1206 420 L1206 372 Q1198 362 1190 372 Z" fill={palette.accent} opacity="0.3" className="boss-pulse" />
            <path d="M1288 372 L1288 420 Q1296 430 1304 420 L1304 372 Q1296 362 1288 372 Z" fill={palette.accent} opacity="0.24" />
            <path d="M1150 470 L1342 470 L1342 486 L1150 486 Z" fill="#0e1420" />
          </g>
          {/* hanging lamp on a chain */}
          <path d="M962 88 L962 214" stroke="#263042" strokeWidth="3" />
          <path d="M948 214 L976 214" stroke="#263042" strokeWidth="5" strokeLinecap="round" />
          <ellipse cx="962" cy="238" rx="18" ry="26" fill="#0d1220" />
          <circle cx="962" cy="238" r="7" fill={palette.glow} opacity="0.85" className="boss-pulse" />
          <ellipse cx="962" cy="244" rx="40" ry="34" fill={palette.glow} opacity="0.08" />
          {/* floating stone platforms */}
          <path d="M480 566 L772 566 L750 612 L502 612 Z" fill="#1d2634" />
          <g stroke={palette.base} strokeOpacity="0.22" strokeWidth="3" fill="none">
            <path d="M502 590 L748 590" />
            <path d="M560 566 L560 612 M662 566 L662 612" />
          </g>
          <path d="M908 484 L1130 484 L1114 520 L924 520 Z" fill="#1d2634" />
          <path d="M1010 520 L1010 616" stroke="#1d2634" strokeWidth="14" strokeLinecap="round" />
          {/* rickety wooden platform, sagging planks and posts */}
          <g transform="rotate(-2 690 656)">
            <path d="M566 648 L580 662 L596 648 L612 664 L628 648 L644 660 L660 646 L676 662 L692 648 L708 660 L724 646 L740 662 L756 648 L772 656 L772 668 L566 668 Z" fill="#3a3122" />
            <path d="M596 668 L596 738 M676 668 L676 734" stroke="#2c261a" strokeWidth="9" strokeLinecap="round" />
            <path d="M586 690 L596 690 M666 688 L676 688" stroke="#4a4232" strokeWidth="4" strokeLinecap="round" />
          </g>
          {/* the crossroads floor */}
          <path d="M0 900 L0 744 Q400 726 800 738 Q1200 750 1600 732 L1600 900 Z" fill="#10151f" />
          <g stroke="#1d2634" strokeWidth="3" fill="none">
            <path d="M140 780 L320 774 M420 788 L610 782 M740 792 L930 786 M1020 784 L1210 778 M1300 786 L1480 780" />
            <path d="M240 830 L430 824 M540 836 L730 830 M860 832 L1050 826 M1150 830 L1340 826" />
          </g>
        </svg>
      </ParallaxLayer>

      {/* L03 cold fog + rising motes */}
      <ParallaxLayer depth={0.32} z={14}>
        <svg className="scene-svg" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice" aria-hidden>
          <defs>
            <linearGradient id="fc-mist" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor={palette.glow} stopOpacity="0" />
              <stop offset="1" stopColor={palette.glow} stopOpacity="0.18" />
            </linearGradient>
          </defs>
          <rect y="540" width="1600" height="300" fill="url(#fc-mist)" opacity="0.7" />
          <g fill={palette.glow}>
            <circle cx="420" cy="380" r="2.4" opacity="0.24" className="boss-pulse" />
            <circle cx="700" cy="300" r="2" opacity="0.2" />
            <circle cx="1120" cy="360" r="2.4" opacity="0.22" className="boss-pulse" />
            <circle cx="1320" cy="470" r="2" opacity="0.18" />
          </g>
          {/* slow drips from the ceiling */}
          <g stroke={palette.glow} strokeOpacity="0.22" strokeWidth="2.4" strokeLinecap="round">
            <path d="M620 130 L620 168" className="boss-sway" />
            <path d="M1180 120 L1180 152" />
            <path d="M880 150 L880 184" className="boss-sway" />
          </g>
        </svg>
      </ParallaxLayer>

      {/* L07 foreground ledges, stalactites, a hanging chain */}
      <ParallaxLayer depth={0.85} z={25}>
        <svg className="scene-svg" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice" aria-hidden>
          <g fill="#070b11">
            <path d="M0 900 L0 782 Q92 752 172 804 Q232 846 252 900 Z" />
            <path d="M1600 900 L1600 764 Q1502 744 1430 798 Q1368 844 1348 900 Z" />
            <path d="M688 900 Q764 854 844 880 Q886 894 900 900 Z" />
          </g>
          <g fill="#080c12">
            <path d="M196 0 L222 118 L248 0 Z" />
            <path d="M508 0 L536 92 L564 0 Z" />
            <path d="M886 0 L916 132 L946 0 Z" />
            <path d="M1258 0 L1282 96 L1306 0 Z" />
          </g>
          <path d="M1122 0 L1122 148" stroke="#1c2432" strokeWidth="4" />
          <path d="M1112 148 q10 14 20 0" stroke="#1c2432" strokeWidth="4" fill="none" />
          <g fill="#0b1017">
            <ellipse cx="420" cy="878" rx="52" ry="18" />
            <ellipse cx="1040" cy="884" rx="44" ry="14" />
          </g>
        </svg>
      </ParallaxLayer>
    </>
  );
}
