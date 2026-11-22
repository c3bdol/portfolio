"use client";

import type { Palette } from "@/lib/types";
import ParallaxLayer from "@/components/world/ParallaxLayer";

/**
 * Layer 01–03 + 07 — Royal Waterways, original recreation of the underground
 * waterworks: arched tunnels, great pipes with valves, stone corridors, pale
 * green water channels, a fluke colony drifting in the far water.
 * Composition notes after hollowknight.wiki/w/Royal_Waterways (CC BY-SA,
 * paraphrased) — no game art reproduced.
 */
export default function RoyalWaterwaysScene({ palette }: { palette: Palette }) {
  return (
    <>
      {/* L01 distant tunnels + far fluke water */}
      <ParallaxLayer depth={0.08} z={5}>
        <svg className="scene-svg" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice" aria-hidden>
          <defs>
            <linearGradient id="rw-depth" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#0a0e08" />
              <stop offset="0.5" stopColor={palette.deep} />
              <stop offset="1" stopColor="#10160c" />
            </linearGradient>
            <radialGradient id="rw-far-glow" cx="0.66" cy="0.5" r="0.42">
              <stop offset="0" stopColor={palette.glow} stopOpacity="0.12" />
              <stop offset="1" stopColor={palette.glow} stopOpacity="0" />
            </radialGradient>
            <linearGradient id="rw-far-water" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#0c120a" />
              <stop offset="1" stopColor="#131b0f" />
            </linearGradient>
          </defs>
          <rect width="1600" height="900" fill="url(#rw-depth)" />
          <rect width="1600" height="900" fill="url(#rw-far-glow)" />
          {/* distant tunnel mouths */}
          <path d="M960 580 Q1090 380 1220 580 Z" fill="#070a06" />
          <path d="M960 580 Q1090 380 1220 580" fill="none" stroke="#1f2817" strokeWidth="12" />
          <path d="M1000 580 Q1090 430 1180 580" fill="none" stroke="#2a341f" strokeWidth="7" />
          <path d="M1240 590 Q1330 470 1420 590 Z" fill="#080b07" />
          <path d="M1240 590 Q1330 470 1420 590" fill="none" stroke="#1c2415" strokeWidth="9" />
          {/* far water band */}
          <rect y="700" width="1600" height="200" fill="url(#rw-far-water)" />
          <path d="M0 700 L1600 700" stroke={palette.accent} strokeOpacity="0.3" strokeWidth="3" />
          {/* fluke colony silhouettes drifting in the far water */}
          <g fill="#141b0e">
            <ellipse cx="430" cy="782" rx="16" ry="9" />
            <path d="M446 782 q12 -5 20 1 q-8 6 -20 3 Z" />
            <ellipse cx="720" cy="802" rx="19" ry="10" />
            <path d="M739 802 q13 -5 22 2 q-9 6 -22 3 Z" />
            <ellipse cx="1010" cy="778" rx="15" ry="8" />
            <path d="M1025 778 q11 -4 18 1 q-7 5 -18 3 Z" />
            <ellipse cx="1330" cy="796" rx="18" ry="9" />
            <path d="M1348 796 q12 -5 20 1 q-8 6 -20 3 Z" />
          </g>
          <g fill={palette.accent}>
            <circle cx="432" cy="778" r="2.4" opacity="0.4" className="boss-pulse" />
            <circle cx="722" cy="798" r="2.6" opacity="0.35" />
            <circle cx="1012" cy="774" r="2.2" opacity="0.4" className="boss-pulse" />
            <circle cx="1332" cy="792" r="2.4" opacity="0.3" />
          </g>
        </svg>
      </ParallaxLayer>

      {/* L02 pipes, valves, corridor, glowing channel */}
      <ParallaxLayer depth={0.22} z={10}>
        <svg className="scene-svg" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice" aria-hidden>
          <defs>
            <linearGradient id="rw-stone" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#20271a" />
              <stop offset="1" stopColor="#151b10" />
            </linearGradient>
            <linearGradient id="rw-pipe" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#2c3521" />
              <stop offset="1" stopColor="#181e12" />
            </linearGradient>
            <linearGradient id="rw-channel" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#101a10" />
              <stop offset="1" stopColor="#1a2916" />
            </linearGradient>
          </defs>
          {/* ceiling */}
          <path d="M0 0 L1600 0 L1600 96 Q800 190 0 76 Z" fill="#141a10" />
          {/* corridor walls */}
          <path d="M0 0 L270 64 L270 900 L0 900 Z" fill="url(#rw-stone)" />
          <path d="M1600 0 L1330 84 L1330 900 L1600 900 Z" fill="url(#rw-stone)" />
          {/* brick hints */}
          <g stroke="#0d120a" strokeWidth="3" opacity="0.85" fill="none">
            <path d="M0 240 L268 285" />
            <path d="M0 350 L268 395" />
            <path d="M0 460 L268 505" />
            <path d="M0 570 L268 615" />
            <path d="M90 200 L90 260" />
            <path d="M170 315 L170 375" />
            <path d="M120 430 L120 490" />
            <path d="M200 545 L200 605" />
            <path d="M1332 300 L1600 260" />
            <path d="M1332 420 L1600 385" />
            <path d="M1332 540 L1600 508" />
            <path d="M1420 250 L1420 305" />
            <path d="M1500 380 L1500 432" />
            <path d="M1400 500 L1400 552" />
          </g>
          {/* main pipe across the ceiling */}
          <path d="M-20 168 L1620 214 L1620 268 L-20 222 Z" fill="url(#rw-pipe)" />
          <path d="M-20 168 L1620 214" stroke="#0c110a" strokeWidth="5" />
          <path d="M-20 222 L1620 268" stroke="#0c110a" strokeWidth="5" />
          <g fill="#1d2414" stroke="#0c110a" strokeWidth="4">
            <rect x="300" y="184" width="34" height="56" rx="6" />
            <rect x="700" y="204" width="34" height="56" rx="6" />
            <rect x="1120" y="224" width="40" height="58" rx="8" />
          </g>
          <g fill="#0f140c">
            <circle cx="340" cy="196" r="3" />
            <circle cx="340" cy="226" r="3" />
            <circle cx="740" cy="216" r="3" />
            <circle cx="740" cy="246" r="3" />
            <circle cx="1160" cy="236" r="3" />
            <circle cx="1160" cy="266" r="3" />
          </g>
          {/* valve stem + wheel below the junction collar */}
          <path d="M1140 282 L1140 322" stroke="#1d2414" strokeWidth="10" />
          <g stroke="#2c3620" strokeWidth="8" fill="none">
            <circle cx="1140" cy="342" r="28" />
            <path d="M1140 314 L1140 370 M1112 342 L1168 342" />
          </g>
          <circle cx="1140" cy="342" r="9" fill="#2c3620" />
          {/* vertical drain pipe on the right wall */}
          <rect x="1382" y="90" width="50" height="660" fill="url(#rw-pipe)" />
          <path d="M1382 90 L1382 750 M1432 90 L1432 750" stroke="#0c110a" strokeWidth="4" />
          <ellipse cx="1407" cy="750" rx="25" ry="10" fill="#0a0e08" />
          <path d="M1400 760 q-2 22 0 40 M1414 760 q2 18 0 34" stroke={palette.glow} strokeOpacity="0.4" strokeWidth="3" fill="none" strokeLinecap="round" />
          {/* outflow spouts pouring into the channel */}
          <rect x="150" y="618" width="78" height="26" rx="8" fill="#1d2414" stroke="#0c110a" strokeWidth="4" />
          <path d="M228 644 Q252 700 244 772" stroke={palette.glow} strokeOpacity="0.5" strokeWidth="6" fill="none" strokeLinecap="round" />
          <ellipse cx="244" cy="778" rx="16" ry="5" fill={palette.glow} opacity="0.25" />
          <rect x="1236" y="588" width="66" height="22" rx="8" fill="#1d2414" stroke="#0c110a" strokeWidth="4" />
          <path d="M1236 610 Q1216 680 1224 772" stroke={palette.glow} strokeOpacity="0.4" strokeWidth="5" fill="none" strokeLinecap="round" />
          {/* maintenance ladder on the right wall */}
          <g stroke="#10160c" strokeLinecap="round" fill="none">
            <path d="M1300 180 L1300 740 M1330 180 L1330 740" strokeWidth="7" />
            <path d="M1300 230 L1330 230 M1300 300 L1330 300 M1300 370 L1330 370 M1300 440 L1330 440 M1300 510 L1330 510 M1300 580 L1330 580 M1300 650 L1330 650" strokeWidth="6" />
          </g>
          {/* the waterway channel */}
          <rect y="772" width="1600" height="128" fill="url(#rw-channel)" />
          <path d="M0 772 L1600 772" stroke={palette.accent} strokeOpacity="0.5" strokeWidth="3" />
          <g stroke={palette.glow} strokeWidth="4" strokeLinecap="round" opacity="0.35" className="boss-pulse">
            <path d="M320 806 h64" />
            <path d="M560 820 h48" />
            <path d="M900 808 h72" />
            <path d="M1240 824 h52" />
            <path d="M700 838 h40" />
          </g>
          {/* half-submerged grating */}
          <g stroke="#0b100a" strokeWidth="9" fill="none">
            <path d="M640 726 L640 790 M668 728 L668 792 M696 730 L696 794 M724 732 L724 796" />
            <path d="M628 726 L736 732" strokeWidth="8" />
          </g>
        </svg>
      </ParallaxLayer>

      {/* L03 channel mist, bubbles, drips */}
      <ParallaxLayer depth={0.34} z={14}>
        <svg className="scene-svg" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice" aria-hidden>
          <defs>
            <linearGradient id="rw-mist" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor={palette.base} stopOpacity="0" />
              <stop offset="1" stopColor={palette.base} stopOpacity="0.4" />
            </linearGradient>
          </defs>
          <rect y="580" width="1600" height="220" fill="url(#rw-mist)" opacity="0.55" />
          <ellipse cx="500" cy="806" rx="250" ry="42" fill={palette.accent} opacity="0.12" className="boss-pulse" />
          <ellipse cx="1150" cy="812" rx="220" ry="36" fill={palette.accent} opacity="0.09" />
          <g fill={palette.glow} opacity="0.22">
            <circle cx="306" cy="708" r="4" className="boss-pulse" />
            <circle cx="322" cy="668" r="3" />
            <circle cx="1268" cy="690" r="4" className="boss-pulse" />
            <circle cx="1252" cy="646" r="2.6" />
          </g>
          <g stroke={palette.glow} strokeWidth="3" strokeLinecap="round" opacity="0.22" fill="none" className="boss-sway">
            <path d="M380 240 v44" />
            <path d="M560 262 v36" />
            <path d="M820 286 v48" />
            <path d="M980 300 v38" />
            <path d="M1290 322 v44" />
          </g>
        </svg>
      </ParallaxLayer>

      {/* L07 foreground pipe mouth, valve wheel, ledge */}
      <ParallaxLayer depth={0.85} z={25}>
        <svg className="scene-svg" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice" aria-hidden>
          <g fill="#080b07">
            <circle cx="110" cy="930" r="240" />
            <circle cx="110" cy="930" r="186" fill="#0d120b" />
            <circle cx="110" cy="930" r="150" fill="#050704" />
            <g stroke="#080b07" strokeWidth="13" fill="none">
              <circle cx="118" cy="672" r="52" />
              <path d="M118 620 L118 724 M66 672 L170 672" />
            </g>
            <circle cx="118" cy="672" r="14" />
            <path d="M1600 900 L1600 756 Q1502 738 1424 792 Q1364 834 1346 900 Z" />
            <path d="M810 900 Q872 852 948 874 Q1002 890 1012 900 Z" />
            <path d="M1080 900 Q1128 866 1186 882 Q1224 892 1230 900 Z" />
          </g>
          <path d="M1462 0 q12 42 0 84 q-12 42 6 84 q10 36 -4 70" fill="none" stroke="#080b07" strokeWidth="8" />
        </svg>
      </ParallaxLayer>
    </>
  );
}
