"use client";

import type { Palette } from "@/lib/types";
import ParallaxLayer from "@/components/world/ParallaxLayer";

/**
 * Layer 01–03 + 07 — Ancient Basin, original recreation of the pale abandoned
 * depth: slate architecture, ruins, vertical drop with light shafts, great
 * stone slabs, a broken fountain and a tram tunnel hint.
 * Composition notes after hollowknight.wiki/w/Ancient_Basin (CC BY-SA,
 * paraphrased) — no game art reproduced.
 */
export default function AncientBasinScene({ palette }: { palette: Palette }) {
  return (
    <>
      {/* L01 distant towers + light shafts */}
      <ParallaxLayer depth={0.08} z={5}>
        <svg className="scene-svg" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice" aria-hidden>
          <defs>
            <linearGradient id="ab-depth" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#1d2330" />
              <stop offset="0.55" stopColor={palette.deep} />
              <stop offset="1" stopColor="#151926" />
            </linearGradient>
            <linearGradient id="ab-fog" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor={palette.deep} stopOpacity="0" />
              <stop offset="1" stopColor={palette.deep} stopOpacity="0.9" />
            </linearGradient>
          </defs>
          <rect width="1600" height="900" fill="url(#ab-depth)" />
          {/* slanted light shafts */}
          <g fill={palette.glow}>
            <polygon points="500,0 566,0 730,900 630,900" opacity="0.05" />
            <polygon points="1010,0 1056,0 900,900 828,900" opacity="0.04" />
          </g>
          {/* distant pale-slate towers */}
          <g fill="#1e2534">
            <path d="M150 900 L150 300 L206 278 L206 900 Z" />
            <path d="M286 900 L286 356 L330 340 L330 900 Z" opacity="0.85" />
            <path d="M680 900 L680 380 L740 362 L740 900 Z" opacity="0.9" />
            <path d="M1240 900 L1240 236 L1310 214 L1322 316 L1240 338 Z" />
            <path d="M1380 900 L1380 420 L1430 402 L1430 900 Z" opacity="0.8" />
          </g>
          <g fill="#0d1018">
            <rect x="168" y="360" width="10" height="26" />
            <rect x="168" y="440" width="10" height="26" />
            <rect x="700" y="430" width="10" height="24" />
            <rect x="1262" y="300" width="10" height="26" />
            <rect x="1396" y="470" width="10" height="24" />
          </g>
          <rect y="620" width="1600" height="280" fill="url(#ab-fog)" opacity="0.8" />
        </svg>
      </ParallaxLayer>

      {/* L02 ruins, fountain, tram tunnel */}
      <ParallaxLayer depth={0.22} z={10}>
        <svg className="scene-svg" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice" aria-hidden>
          {/* floor */}
          <path d="M0 900 L0 764 Q400 744 800 758 Q1200 772 1600 752 L1600 900 Z" fill="#1a2030" />
          <g stroke="#0e1220" strokeWidth="3" fill="none">
            <path d="M120 820 L210 806" />
            <path d="M480 830 L560 818" />
            <path d="M900 828 L990 814" />
            <path d="M1300 822 L1380 808" />
          </g>

          {/* ruined colonnade, left */}
          <g fill="#2b3549">
            <rect x="112" y="272" width="256" height="26" rx="4" />
            <rect x="122" y="296" width="48" height="16" rx="3" />
            <rect x="210" y="296" width="48" height="16" rx="3" />
            <rect x="128" y="298" width="36" height="462" />
            <rect x="216" y="298" width="36" height="462" />
            <rect x="304" y="478" width="36" height="282" />
          </g>
          <g stroke="#1e2739" strokeWidth="3" opacity="0.9" fill="none">
            <path d="M138 320 L138 740 M156 320 L156 740" />
            <path d="M226 320 L226 740 M244 320 L244 740" />
            <path d="M312 500 L312 740 M330 500 L330 740" />
          </g>
          <path d="M240 272 L246 298" stroke="#0e1220" strokeWidth="3" />
          <ellipse cx="384" cy="752" rx="34" ry="18" fill="#2b3549" />
          <ellipse cx="384" cy="752" rx="22" ry="11" fill="none" stroke="#1e2739" strokeWidth="3" />

          {/* great slab structures, left of center */}
          <g fill="#232c3f">
            <path d="M812 756 L832 640 L992 624 L1032 756 Z" />
            <path d="M844 640 L864 556 L982 546 L1006 640 Z" opacity="0.92" />
          </g>
          <g stroke="#151b2b" strokeWidth="3" fill="none">
            <path d="M832 640 L1032 756" />
            <path d="M864 556 L1006 640" />
          </g>

          {/* the broken fountain */}
          <g>
            <ellipse cx="300" cy="708" rx="112" ry="30" fill="#26304a" />
            <ellipse cx="300" cy="708" rx="112" ry="30" fill="none" stroke="#39445c" strokeWidth="8" />
            <ellipse cx="300" cy="706" rx="82" ry="20" fill="#0e1119" />
            <path d="M212 700 L232 716 M390 700 L372 718" stroke="#10141f" strokeWidth="4" />
            <rect x="284" y="612" width="32" height="86" fill="#2b3549" />
            <path d="M270 612 L326 596 L336 616 L280 630 Z" fill="#39445c" />
            <path d="M300 618 L300 700" stroke={palette.glow} strokeOpacity="0.15" strokeWidth="3" />
          </g>

          {/* tram tunnel hint, right */}
          <path d="M1330 752 L1330 624 Q1448 542 1566 624 L1566 752 Z" fill="#0c0f18" />
          <path d="M1330 752 L1330 624 Q1448 542 1566 624 L1566 752" fill="none" stroke="#39445c" strokeWidth="6" />
          <g stroke="#2b3549" strokeWidth="6" fill="none">
            <path d="M1384 752 L1424 646" />
            <path d="M1512 752 L1472 646" />
          </g>
          <g stroke="#1a2130" strokeWidth="4" fill="none">
            <path d="M1400 726 L1496 726" />
            <path d="M1408 700 L1488 700" />
            <path d="M1416 676 L1480 676" />
          </g>
          <circle cx="1448" cy="668" r="6" fill={palette.accent} opacity="0.55" className="boss-pulse" />

          {/* scattered rubble */}
          <g fill="#20283a">
            <path d="M540 756 L560 706 L626 718 L614 756 Z" />
            <path d="M660 756 L676 724 L716 730 L708 756 Z" />
          </g>
        </svg>
      </ParallaxLayer>

      {/* L03 shafts, pale dust band */}
      <ParallaxLayer depth={0.34} z={14}>
        <svg className="scene-svg" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice" aria-hidden>
          <defs>
            <linearGradient id="ab-dust" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor={palette.glow} stopOpacity="0" />
              <stop offset="0.5" stopColor={palette.glow} stopOpacity="0.08" />
              <stop offset="1" stopColor={palette.glow} stopOpacity="0" />
            </linearGradient>
          </defs>
          <polygon points="566,0 640,0 500,900 380,900" fill={palette.glow} opacity="0.06" className="boss-pulse" />
          <polygon points="1090,0 1150,0 1380,900 1276,900" fill={palette.glow} opacity="0.045" />
          <rect y="540" width="1600" height="240" fill="url(#ab-dust)" />
          <g fill="#f4f8ff">
            <circle cx="620" cy="520" r="2.2" opacity="0.25" className="boss-pulse" />
            <circle cx="706" cy="612" r="2" opacity="0.2" />
            <circle cx="1150" cy="566" r="2.4" opacity="0.25" className="boss-pulse" />
            <circle cx="430" cy="470" r="2" opacity="0.2" />
            <circle cx="880" cy="600" r="2.2" opacity="0.22" />
          </g>
        </svg>
      </ParallaxLayer>

      {/* L07 foreground slabs, column drum, chain */}
      <ParallaxLayer depth={0.85} z={25}>
        <svg className="scene-svg" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice" aria-hidden>
          <g fill="#0a0c13">
            <path d="M0 900 L0 782 L142 752 L266 802 L288 900 Z" />
            <ellipse cx="1470" cy="920" rx="200" ry="120" />
            <ellipse cx="1470" cy="920" rx="150" ry="82" fill="#0e1017" />
            <path d="M700 900 Q762 856 842 882 Q884 894 892 900 Z" />
          </g>
          <path d="M120 770 L180 806 L172 900" stroke="#060709" strokeWidth="4" fill="none" />
          <path d="M242 0 q-10 52 2 100 q10 44 -6 88" fill="none" stroke="#0a0c13" strokeWidth="7" />
        </svg>
      </ParallaxLayer>
    </>
  );
}
