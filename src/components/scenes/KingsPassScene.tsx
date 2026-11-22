"use client";

import type { Palette } from "@/lib/types";
import ParallaxLayer from "@/components/world/ParallaxLayer";

/**
 * Layer 01–03 + 07 — King's Pass: the first road down — chiseled stone steps,
 * light through cracks above, a cave mouth, milestone plaque and debris.
 * Composition notes after hollowknight.wiki/w/King%27s_Pass (CC BY-SA,
 * paraphrased) — no game art reproduced.
 */
export default function KingsPassScene({ palette }: { palette: Palette }) {
  return (
    <>
      {/* L01 distant gloom + pale daylight leaking from the world above */}
      <ParallaxLayer depth={0.08} z={5}>
        <svg className="scene-svg" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice" aria-hidden>
          <defs>
            <linearGradient id="kp-sky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#3a485c" />
              <stop offset="0.5" stopColor={palette.deep} />
              <stop offset="1" stopColor="#19212d" />
            </linearGradient>
            <radialGradient id="kp-crown" cx="0.5" cy="0.04" r="0.6">
              <stop offset="0" stopColor={palette.glow} stopOpacity="0.42" />
              <stop offset="1" stopColor={palette.glow} stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="1600" height="900" fill="url(#kp-sky)" />
          <rect width="1600" height="900" fill="url(#kp-crown)" />
          {/* far upper reaches — receding chiseled terraces */}
          <g fill="#2b3745">
            <path d="M0 470 L0 330 L210 330 L210 398 L420 398 L420 470 Z" opacity="0.85" />
            <path d="M1180 462 L1180 340 L1390 340 L1390 400 L1600 400 L1600 462 Z" opacity="0.8" />
            <path d="M420 470 L420 430 L640 430 L640 470 Z" opacity="0.6" />
            <path d="M960 470 L960 436 L1180 436 L1180 470 Z" opacity="0.6" />
          </g>
          <g stroke={palette.base} strokeOpacity="0.3" strokeWidth="3" fill="none">
            <path d="M30 368 L210 368" />
            <path d="M1200 372 L1390 372" />
          </g>
          {/* the bright mouth of the pass, high above */}
          <ellipse cx="800" cy="96" rx="230" ry="86" fill={palette.glow} opacity="0.14" className="boss-pulse" />
        </svg>
      </ParallaxLayer>

      {/* L02 the pass itself — stepped wall, cave mouth, light shaft, milestones */}
      <ParallaxLayer depth={0.22} z={10}>
        <svg className="scene-svg" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice" aria-hidden>
          <defs>
            <linearGradient id="kp-shaft" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor={palette.glow} stopOpacity="0.34" />
              <stop offset="0.7" stopColor={palette.glow} stopOpacity="0.1" />
              <stop offset="1" stopColor={palette.glow} stopOpacity="0" />
            </linearGradient>
          </defs>
          {/* shaft of light through the cracks above */}
          <path d="M430 0 L660 0 L560 660 L340 660 Z" fill="url(#kp-shaft)" />
          {/* descending chiseled wall, upper left */}
          <path d="M0 0 L0 320 L150 320 L150 244 L330 244 L330 172 L530 172 L530 118 L780 118 L780 0 Z" fill="#1c2532" />
          <g stroke={palette.base} strokeOpacity="0.32" strokeWidth="3" fill="none">
            <path d="M20 296 L130 296 M20 276 L130 276" />
            <path d="M170 220 L312 220 M170 200 L312 200" />
            <path d="M350 150 L514 150" />
            <path d="M90 340 L90 320 M250 268 L250 244 M450 196 L450 172" />
          </g>
          {/* right cliff with the cave mouth down toward the village */}
          <path d="M1600 0 L1600 760 L1470 760 L1470 660 L1340 660 L1340 556 L1240 556 L1240 430 Q1240 260 1370 172 Q1480 102 1600 112 Z" fill="#1e2836" />
          <path d="M1360 760 L1360 588 Q1360 500 1428 500 Q1496 500 1496 588 L1496 760 Z" fill="#0b1119" />
          <ellipse cx="1428" cy="736" rx="66" ry="14" fill={palette.accent} opacity="0.1" className="boss-pulse" />
          <g stroke={palette.base} strokeOpacity="0.28" strokeWidth="3" fill="none">
            <path d="M1372 540 Q1428 516 1484 540" />
            <path d="M1364 588 Q1428 560 1492 588" />
            <path d="M1262 480 L1262 430 M1320 520 L1320 470" />
          </g>
          {/* the narrow passage crack */}
          <path d="M946 640 L954 330 L1008 330 L1016 640 Z" fill="#0a0f16" />
          <path d="M912 640 L906 420 Q930 388 956 420 L962 640 Z" fill="#242f3e" />
          <path d="M1052 640 L1046 408 Q1072 376 1098 408 L1104 640 Z" fill="#242f3e" />
          {/* carved milestone plaque stone */}
          <path d="M452 396 L458 316 Q482 302 506 316 L512 396 Z" fill="#26313f" />
          <g stroke={palette.glow} strokeOpacity="0.4" strokeWidth="3" strokeLinecap="round" fill="none">
            <path d="M468 344 L498 344" />
            <path d="M466 360 L500 360" />
            <path d="M470 376 L494 376" />
          </g>
          {/* fallen chiseled debris on a broken ledge */}
          <path d="M1170 316 L1350 316 L1332 344 L1188 344 Z" fill="#242f3e" />
          <g fill="#2b3745" stroke={palette.base} strokeOpacity="0.3" strokeWidth="2">
            <rect x="1200" y="272" width="44" height="44" transform="rotate(-4 1222 294)" />
            <rect x="1256" y="282" width="36" height="34" transform="rotate(6 1274 299)" />
            <rect x="1302" y="276" width="30" height="40" transform="rotate(-2 1317 296)" />
          </g>
          {/* stone slab bridging the narrows */}
          <path d="M648 512 L952 512 L930 552 L668 552 Z" fill="#1f2937" />
          <g stroke={palette.base} strokeOpacity="0.24" strokeWidth="3" fill="none">
            <path d="M672 528 L928 528" />
            <path d="M720 512 L720 552 M810 512 L810 552 M900 512 L900 552" />
          </g>
          {/* the road bed */}
          <path d="M0 900 L0 716 Q300 694 540 708 Q840 724 1100 710 Q1360 698 1600 718 L1600 900 Z" fill="#151c26" />
          <g stroke={palette.base} strokeOpacity="0.2" strokeWidth="3" fill="none">
            <path d="M120 756 L300 750 M420 762 L610 756 M760 766 L950 760 M1080 756 L1260 750 M1340 756 L1520 752" />
            <path d="M200 800 L360 794 M560 806 L740 800 M900 802 L1080 796 M1240 800 L1420 796" />
          </g>
          {/* scattered pebbles */}
          <g fill="#2b3745">
            <ellipse cx="340" cy="724" rx="14" ry="7" />
            <ellipse cx="700" cy="736" rx="11" ry="6" />
            <ellipse cx="1030" cy="730" rx="13" ry="6" />
            <ellipse cx="1330" cy="742" rx="10" ry="5" />
          </g>
        </svg>
      </ParallaxLayer>

      {/* L03 dust haze + drifting grit */}
      <ParallaxLayer depth={0.34} z={14}>
        <svg className="scene-svg" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice" aria-hidden>
          <defs>
            <linearGradient id="kp-haze" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor={palette.glow} stopOpacity="0" />
              <stop offset="1" stopColor={palette.glow} stopOpacity="0.14" />
            </linearGradient>
            <linearGradient id="kp-veil" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor={palette.glow} stopOpacity="0.16" />
              <stop offset="1" stopColor={palette.glow} stopOpacity="0" />
            </linearGradient>
          </defs>
          <rect y="600" width="1600" height="220" fill="url(#kp-haze)" />
          {/* the broad, soft half of the light shaft */}
          <path d="M400 0 L760 0 L640 720 L300 720 Z" fill="url(#kp-veil)" />
          {/* falling grit */}
          <g stroke={palette.glow} strokeOpacity="0.28" strokeWidth="2.4" strokeLinecap="round" fill="none" className="boss-sway">
            <path d="M520 220 l8 26" />
            <path d="M905 180 l-6 22" />
            <path d="M1240 300 l7 24" />
            <path d="M690 420 l-7 22" />
          </g>
          <g fill={palette.glow}>
            <circle cx="610" cy="330" r="2.4" opacity="0.28" className="boss-pulse" />
            <circle cx="980" cy="410" r="2.2" opacity="0.22" />
            <circle cx="450" cy="470" r="2" opacity="0.24" className="boss-pulse" />
            <circle cx="1300" cy="520" r="2.2" opacity="0.2" />
          </g>
        </svg>
      </ParallaxLayer>

      {/* L07 foreground rock spurs and a broken block */}
      <ParallaxLayer depth={0.86} z={25}>
        <svg className="scene-svg" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice" aria-hidden>
          <path d="M0 0 L0 96 Q140 138 290 84 L370 34 L330 0 Z" fill="#080c12" />
          <g fill="#090d13">
            <path d="M0 900 L0 758 Q84 728 164 780 Q224 822 244 900 Z" />
            <path d="M1600 900 L1600 736 Q1494 718 1418 780 Q1352 832 1332 900 Z" />
            <path d="M742 900 Q812 848 890 876 Q934 892 948 900 Z" />
          </g>
          {/* a cracked, discarded block */}
          <path d="M1010 858 L1136 844 L1158 900 L994 900 Z" fill="#0d1219" />
          <path d="M1046 866 L1058 894" stroke="#1a2230" strokeWidth="3" fill="none" />
          <g stroke="#0a0e14" strokeWidth="4" strokeLinecap="round" fill="none">
            <path d="M300 866 q6 -16 14 -22 M318 868 q8 -12 16 -16" />
            <path d="M1240 870 q6 -14 14 -20 M1258 872 q8 -11 15 -15" />
          </g>
        </svg>
      </ParallaxLayer>
    </>
  );
}
