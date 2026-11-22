"use client";

import type { Palette } from "@/lib/types";
import ParallaxLayer from "@/components/world/ParallaxLayer";

/**
 * Layer 01–03 + 07 — City of Tears, original recreation of the drowned capital:
 * tall gothic towers under the eternal rain falling from the lake above, warm
 * lamp lights on the bridges, the great dome of the Soul Sanctum in the back,
 * and the dark water collecting everything. Rain streaks and gloss are baked
 * into these layers — the particle rain is a separate engine.
 * Composition notes: hollowknight.wiki/w/City_of_Tears (CC BY-SA text,
 * paraphrased) — no game art reproduced.
 */
export default function CityOfTearsScene({ palette }: { palette: Palette }) {
  return (
    <>
      {/* L01 sky under the lake + distant city */}
      <ParallaxLayer depth={0.08} z={5}>
        <svg className="scene-svg" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice" aria-hidden>
          <defs>
            <linearGradient id="ct-sky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#0a1220" />
              <stop offset="0.5" stopColor={palette.deep} />
              <stop offset="1" stopColor="#1e344e" />
            </linearGradient>
            <radialGradient id="ct-lakeabove" cx="0.5" cy="0.02" r="0.6">
              <stop offset="0" stopColor="#8fb4d8" stopOpacity="0.16" />
              <stop offset="1" stopColor="#8fb4d8" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="1600" height="900" fill="url(#ct-sky)" />
          <rect width="1600" height="900" fill="url(#ct-lakeabove)" />
          {/* the lake far above, leaking light */}
          <path d="M300 0 L1300 0 L1240 60 L360 60 Z" fill="#3c5878" opacity="0.35" />
          {/* distant tower rows */}
          <g fill="#101b2c">
            <path d="M60 470 L60 320 L100 270 L140 320 L140 470 Z" />
            <path d="M200 480 L200 360 L240 320 L280 360 L280 480 Z" />
            <path d="M1360 470 L1360 340 L1400 300 L1440 340 L1440 470 Z" />
            <path d="M1500 480 L1500 380 L1535 345 L1570 380 L1570 480 Z" />
          </g>
          <g fill="#ffd98a" opacity="0.35" className="boss-pulse">
            <circle cx="100" cy="360" r="3" />
            <circle cx="240" cy="400" r="3" />
            <circle cx="1400" cy="380" r="3" />
          </g>
          {/* the Sanctum — great dome of the fallen capital */}
          <g fill="#132238">
            <path d="M430 560 L430 420 Q430 330 520 330 L700 330 Q790 330 790 420 L790 560 Z" />
            <path d="M470 336 Q560 240 650 336 Z" />
            <path d="M556 244 L560 180 L564 244 Z" />
            <path d="M500 300 L510 240 L522 302 Z" />
            <path d="M600 292 L610 236 L622 294 Z" />
            <path d="M430 560 L790 560 L790 596 L430 596 Z" />
          </g>
          <g fill="#8fb4d8" opacity="0.28" className="boss-pulse">
            <rect x="520" y="400" width="14" height="40" rx="6" />
            <rect x="590" y="380" width="14" height="52" rx="6" />
            <rect x="660" y="400" width="14" height="40" rx="6" />
          </g>
          <circle cx="608" cy="300" r="6" fill="#ffd98a" opacity="0.5" className="boss-pulse" />
          {/* distant rain veil */}
          <g stroke={palette.accent} strokeWidth="1.4" opacity="0.1" strokeLinecap="round">
            <path d="M200 80 L194 200 M420 120 L414 240 M640 90 L634 210 M860 130 L854 250 M1080 100 L1074 220 M1300 140 L1294 260" />
          </g>
        </svg>
      </ParallaxLayer>

      {/* L02 towers, bridge, lamps, water */}
      <ParallaxLayer depth={0.22} z={10}>
        <svg className="scene-svg" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice" aria-hidden>
          {/* tall gothic towers — left bank */}
          <g>
            <path d="M70 780 L70 300 L110 250 L150 300 L150 780 Z" fill="#16263c" />
            <path d="M210 780 L210 360 L250 316 L290 360 L290 780 Z" fill="#132234" />
            <path d="M88 380 Q98 362 108 380 L108 420 L88 420 Z" fill="#ffd98a" opacity="0.5" className="boss-pulse" />
            <path d="M112 460 Q122 444 132 460 L132 500 L112 500 Z" fill="#ffd98a" opacity="0.35" />
            <path d="M228 430 Q238 414 248 430 L248 470 L228 470 Z" fill="#ffd98a" opacity="0.4" />
            <path d="M256 520 Q266 506 276 520 L276 556 L256 556 Z" fill="#ffd98a" opacity="0.3" />
            {/* rain gloss on the faces */}
            <g stroke="#8fb4d8" strokeWidth="2" opacity="0.18">
              <path d="M84 300 L84 520 M124 320 L124 540 M268 380 L268 600" />
            </g>
          </g>
          {/* tall gothic towers — right bank */}
          <g>
            <path d="M1320 780 L1320 320 L1362 268 L1404 320 L1404 780 Z" fill="#16263c" />
            <path d="M1460 780 L1460 400 L1496 362 L1532 400 L1532 780 Z" fill="#132234" />
            <path d="M1338 400 Q1348 384 1358 400 L1358 440 L1338 440 Z" fill="#ffd98a" opacity="0.4" />
            <path d="M1366 500 Q1376 486 1386 500 L1386 536 L1366 536 Z" fill="#ffd98a" opacity="0.35" />
            <path d="M1476 460 Q1486 446 1496 460 L1496 496 L1476 496 Z" fill="#ffd98a" opacity="0.35" />
            <g stroke="#8fb4d8" strokeWidth="2" opacity="0.18">
              <path d="M1334 340 L1334 560 M1374 360 L1374 580 M1500 420 L1500 620" />
            </g>
          </g>
          {/* the great bridge */}
          <g>
            <path d="M340 632 L1300 632" stroke="#2e4258" strokeWidth="5" fill="none" />
            <g stroke="#2a3c54" strokeWidth="4">
              <path d="M360 660 L360 624 M420 660 L420 624 M480 660 L480 624 M540 660 L540 624 M600 660 L600 624 M660 660 L660 624 M720 660 L720 624 M780 660 L780 624 M840 660 L840 624 M900 660 L900 624 M960 660 L960 624 M1020 660 L1020 624 M1080 660 L1080 624 M1140 660 L1140 624 M1200 660 L1200 624 M1260 660 L1260 624" />
            </g>
            <path d="M340 660 L1300 660 L1300 690 L340 690 Z" fill="#22344a" />
            <path d="M340 690 L1300 690 L1300 712 L340 712 Z" fill="#1a2838" />
            {/* arches below the deck */}
            <g fill="#0d1826">
              <path d="M380 712 L380 820 Q440 764 500 820 L500 712 Z" />
              <path d="M640 712 L640 830 Q700 768 760 830 L760 712 Z" />
              <path d="M900 712 L900 820 Q960 764 1020 820 L1020 712 Z" />
              <path d="M1140 712 L1140 828 L1200 828 L1200 712 Z" />
            </g>
            {/* warm lamps on the bridge */}
            <g>
              <path d="M480 660 L480 596" stroke="#1a2836" strokeWidth="6" />
              <circle cx="480" cy="588" r="8" fill="#ffd98a" className="boss-pulse" />
              <path d="M760 660 L760 596" stroke="#1a2836" strokeWidth="6" />
              <circle cx="760" cy="588" r="8" fill="#ffd98a" className="boss-pulse" />
              <path d="M1040 660 L1040 596" stroke="#1a2836" strokeWidth="6" />
              <circle cx="1040" cy="588" r="8" fill="#ffd98a" className="boss-pulse" />
              <path d="M1240 660 L1240 596" stroke="#1a2836" strokeWidth="6" />
              <circle cx="1240" cy="588" r="8" fill="#ffd98a" className="boss-pulse" />
            </g>
          </g>
          {/* the water below */}
          <rect y="780" width="1600" height="120" fill="#0a1624" />
          <g stroke="#3c5878" strokeWidth="2" opacity="0.3" strokeLinecap="round">
            <path d="M100 820 L220 820 M300 848 L430 848 M560 826 L700 826 M800 852 L940 852 M1020 822 L1160 822 M1260 850 L1400 850" />
          </g>
          {/* lamp reflections in the water */}
          <g stroke="#ffd98a" strokeWidth="3" opacity="0.2" strokeLinecap="round">
            <path d="M480 800 L480 864 M472 812 L470 844 M760 806 L760 868 M768 816 L766 846 M1040 802 L1040 862 M1240 808 L1240 866" />
          </g>
          {/* baked rain streaks over the main composition */}
          <g stroke="#8fb4d8" strokeWidth="1.6" opacity="0.16" strokeLinecap="round">
            <path d="M430 120 L424 260 M520 90 L514 230 M610 150 L604 290 M700 110 L694 250 M790 160 L784 300 M880 100 L874 240 M970 150 L964 290 M1060 120 L1054 260 M1150 90 L1144 230 M1240 140 L1234 280 M1330 110 L1324 250" />
          </g>
        </svg>
      </ParallaxLayer>

      {/* L03 heavier rain + mist over the water */}
      <ParallaxLayer depth={0.34} z={14}>
        <svg className="scene-svg" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice" aria-hidden>
          <defs>
            <linearGradient id="ct-mist" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#3c5878" stopOpacity="0" />
              <stop offset="1" stopColor="#3c5878" stopOpacity="0.45" />
            </linearGradient>
            <radialGradient id="ct-lampglow" cx="0.5" cy="0.5" r="0.5">
              <stop offset="0" stopColor="#ffd98a" stopOpacity="0.3" />
              <stop offset="1" stopColor="#ffd98a" stopOpacity="0" />
            </radialGradient>
          </defs>
          {/* lamp halos */}
          <g className="boss-pulse">
            <circle cx="480" cy="588" r="40" fill="url(#ct-lampglow)" />
            <circle cx="760" cy="588" r="40" fill="url(#ct-lampglow)" />
            <circle cx="1040" cy="588" r="40" fill="url(#ct-lampglow)" />
            <circle cx="1240" cy="588" r="40" fill="url(#ct-lampglow)" />
          </g>
          {/* dense rain layer */}
          <g stroke="#b8d4ec" strokeWidth="1.8" opacity="0.22" strokeLinecap="round">
            <path d="M80 60 L72 220 M180 140 L172 300 M280 40 L272 200 M380 200 L372 360 M470 60 L462 220 M560 240 L552 400 M650 120 L642 280 M740 40 L732 200 M830 200 L822 360 M920 100 L912 260 M1010 260 L1002 420 M1100 60 L1092 220 M1190 180 L1182 340 M1280 100 L1272 260 M1370 240 L1362 400 M1460 80 L1452 240 M1540 200 L1532 360" />
          </g>
          {/* mist band over the water */}
          <rect y="690" width="1600" height="160" fill="url(#ct-mist)" opacity="0.6" />
          {/* wet gloss streaks down the mid towers */}
          <g stroke="#8fb4d8" strokeWidth="3" opacity="0.1">
            <path d="M96 250 L92 700 M258 330 L254 700 M1350 300 L1346 700 M1490 380 L1486 700" />
          </g>
        </svg>
      </ParallaxLayer>

      {/* L07 foreground parapet in the rain */}
      <ParallaxLayer depth={0.85} z={25}>
        <svg className="scene-svg" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice" aria-hidden>
          {/* foreground tower edges */}
          <g fill="#060b12">
            <path d="M0 0 L130 0 L130 900 L0 900 Z" />
            <path d="M1470 0 L1600 0 L1600 900 L1470 900 Z" />
          </g>
          <g stroke="#1c3040" strokeWidth="3" opacity="0.5" fill="none">
            <path d="M112 120 L112 860 M118 300 L118 780 M1508 140 L1508 860 M1514 360 L1514 800" />
          </g>
          {/* water gathering on the ledges */}
          <g fill="#8fb4d8" opacity="0.25">
            <circle cx="128" cy="240" r="3.4" />
            <circle cx="130" cy="520" r="2.6" />
            <circle cx="146" cy="700" r="3" />
            <circle cx="1472" cy="300" r="3" />
            <circle cx="1474" cy="600" r="2.6" />
          </g>
          {/* the near parapet, soaked */}
          <path d="M0 900 L0 820 Q400 800 800 822 Q1200 842 1600 816 L1600 900 Z" fill="#050a10" />
          <path d="M0 820 Q400 800 800 822 Q1200 842 1600 816" fill="none" stroke="#2e4258" strokeWidth="4" opacity="0.7" />
          {/* foreground rain, close and fast */}
          <g stroke="#b8d4ec" strokeWidth="2.2" opacity="0.3" strokeLinecap="round">
            <path d="M200 300 L188 480 M360 200 L348 380 M520 340 L508 520 M680 160 L668 340 M840 380 L828 560 M1000 220 L988 400 M1160 320 L1148 500 M1320 180 L1308 360 M1480 400 L1468 580 M260 560 L248 740 M940 540 L928 720 M1240 600 L1228 780" />
          </g>
        </svg>
      </ParallaxLayer>
    </>
  );
}
