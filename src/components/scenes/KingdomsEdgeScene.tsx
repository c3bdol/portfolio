"use client";

import type { Palette } from "@/lib/types";
import ParallaxLayer from "@/components/world/ParallaxLayer";

/**
 * Layer 01–03 + 07 — Kingdom's Edge, original recreation of the ash-cliff
 * composition: tall wind-weathered cliffs in ochre rock, ash drifts piling
 * on every ledge, and the colossal rib remains of something that was once a
 * wyrm fading into the haze. Composition notes:
 * hollowknight.wiki/w/Kingdom%27s_Edge (CC BY-SA text, paraphrased) — no
 * game art reproduced. Center-left kept open for the sentinel.
 */
export default function KingdomsEdgeScene({ palette }: { palette: Palette }) {
  return (
    <>
      {/* L01 ashen sky + the wyrm remains far off */}
      <ParallaxLayer depth={0.08} z={5}>
        <svg className="scene-svg" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice" aria-hidden>
          <defs>
            <linearGradient id="ke-sky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#1c130c" />
              <stop offset="0.45" stopColor={palette.deep} />
              <stop offset="0.8" stopColor="#6b4c2e" />
              <stop offset="1" stopColor={palette.base} stopOpacity="0.55" />
            </linearGradient>
            <radialGradient id="ke-haze" cx="0.5" cy="0.72" r="0.55">
              <stop offset="0" stopColor={palette.glow} stopOpacity="0.16" />
              <stop offset="1" stopColor={palette.glow} stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="1600" height="900" fill="url(#ke-sky)" />
          <rect width="1600" height="900" fill="url(#ke-haze)" />
          {/* remains of the wyrm — ribs and a spine, half-swallowed by haze */}
          <g stroke="#241812" fill="none" opacity="0.85">
            <path d="M560 430 Q700 250 890 306" strokeWidth="26" strokeLinecap="round" />
            <path d="M660 428 Q790 274 980 330" strokeWidth="20" strokeLinecap="round" opacity="0.8" />
            <path d="M790 430 Q920 296 1090 356" strokeWidth="16" strokeLinecap="round" opacity="0.7" />
            <path d="M930 432 Q1060 322 1210 384" strokeWidth="13" strokeLinecap="round" opacity="0.6" />
            <path d="M480 440 Q760 470 1080 448 Q1280 436 1420 452" strokeWidth="18" strokeLinecap="round" opacity="0.75" />
          </g>
          {/* far cliff silhouettes */}
          <path d="M0 470 L200 440 L420 462 L620 448 L1600 470 L1600 900 L0 900 Z" fill="#2e2013" opacity="0.7" />
          <path d="M0 530 L320 505 L700 522 L1100 508 L1600 528 L1600 900 L0 900 Z" fill="#241812" opacity="0.85" />
        </svg>
      </ParallaxLayer>

      {/* L02 the cliffs + ash drifts */}
      <ParallaxLayer depth={0.22} z={10}>
        <svg className="scene-svg" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice" aria-hidden>
          {/* left cliff — wind-weathered, jagged, grooved by the ash wind */}
          <g>
            <path d="M0 900 L0 296 L54 274 L112 316 L166 356 L206 428 L248 518 L292 622 L330 748 L344 900 Z" fill="#20150c" />
            <g stroke="#150d08" strokeWidth="4" opacity="0.85" fill="none" strokeLinecap="round">
              <path d="M20 340 L96 352 M40 402 L142 416 M74 470 L188 486 M108 548 L228 566 M148 628 L268 646 M192 712 L300 730" />
              <path d="M54 274 L112 316" strokeWidth="6" />
            </g>
            <g stroke="#2e2013" strokeWidth="2" opacity="0.7" fill="none">
              <path d="M32 368 L112 380 M62 436 L168 452 M96 514 L214 532 M132 596 L252 614" />
            </g>
          </g>
          {/* right cliff */}
          <g>
            <path d="M1600 900 L1600 336 L1544 358 L1486 428 L1438 518 L1398 618 L1362 746 L1348 900 Z" fill="#20150c" />
            <g stroke="#150d08" strokeWidth="4" opacity="0.85" fill="none" strokeLinecap="round">
              <path d="M1580 384 L1506 396 M1560 448 L1462 462 M1524 520 L1418 538 M1486 600 L1396 618 M1444 684 L1372 700" />
            </g>
            <g stroke="#2e2013" strokeWidth="2" opacity="0.7" fill="none">
              <path d="M1568 414 L1492 426 M1540 480 L1446 494 M1502 556 L1408 572" />
            </g>
            {/* a wind-chime outcrop hangs from the right cliff */}
            <path d="M1470 470 L1560 458" stroke="#150d08" strokeWidth="8" strokeLinecap="round" />
            <g stroke="#2a1c12" strokeWidth="2.4" fill="none">
              <path d="M1502 464 L1502 512 M1522 462 L1522 498" />
            </g>
            <circle cx="1502" cy="518" r="5" fill="#3a2818" />
            <circle cx="1522" cy="504" r="4" fill="#3a2818" />
          </g>
          {/* canyon floor */}
          <path d="M0 900 L0 742 L300 722 L640 734 L980 716 L1320 738 L1600 722 L1600 900 Z" fill="#170f09" />
          {/* ash drifts — pale accumulation on every flat ledge */}
          <g fill={palette.glow}>
            <path d="M270 724 Q330 700 400 712 Q460 720 500 734 L480 742 L290 740 Z" opacity="0.3" />
            <path d="M660 730 Q730 706 820 716 Q900 724 950 736 L920 746 L680 744 Z" opacity="0.24" />
            <path d="M1180 734 Q1260 712 1360 722 Q1430 730 1470 742 L1430 750 L1200 748 Z" opacity="0.28" />
            <path d="M60 744 Q120 726 190 736 L170 748 L70 748 Z" opacity="0.22" />
          </g>
          {/* mid-ground pinnacles, weathered into slanted blades */}
          <g fill="#241812">
            <path d="M742 734 L788 474 L832 462 L884 734 Z" />
            <path d="M930 726 L968 540 L1008 532 L1056 726 Z" />
            <path d="M1108 730 L1146 604 L1184 596 L1230 730 Z" />
          </g>
          <g stroke="#1a1109" strokeWidth="3.4" opacity="0.9" fill="none">
            <path d="M756 620 L872 636 M766 540 L868 552 M778 500 L862 510" />
            <path d="M942 640 L1032 650 M952 570 L1024 578" />
          </g>
          {/* ash caps on the blades */}
          <g fill={palette.glow} opacity="0.28">
            <path d="M788 474 L832 462 L846 486 Q812 480 782 492 Z" />
            <path d="M968 540 L1008 532 L1020 552 Q992 546 964 556 Z" />
            <path d="M1146 604 L1184 596 L1194 612 Q1170 608 1142 618 Z" />
          </g>
        </svg>
      </ParallaxLayer>

      {/* L03 ash haze + wind streaks */}
      <ParallaxLayer depth={0.35} z={14}>
        <svg className="scene-svg" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice" aria-hidden>
          <defs>
            <linearGradient id="ke-ashband" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0" stopColor="#c9b088" stopOpacity="0" />
              <stop offset="0.5" stopColor="#c9b088" stopOpacity="0.11" />
              <stop offset="1" stopColor="#c9b088" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="ke-horizon" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor={palette.glow} stopOpacity="0" />
              <stop offset="1" stopColor={palette.glow} stopOpacity="0.1" />
            </linearGradient>
          </defs>
          <g transform="rotate(-3 800 450)">
            <rect x="100" y="330" width="1400" height="90" fill="url(#ke-ashband)" />
            <rect x="-100" y="520" width="1500" height="70" fill="url(#ke-ashband)" opacity="0.8" />
            <rect x="200" y="180" width="1300" height="56" fill="url(#ke-ashband)" opacity="0.6" />
          </g>
          <rect y="430" width="1600" height="140" fill="url(#ke-horizon)" />
          {/* wind streaks — everything here leans the same way */}
          <g stroke={palette.glow} strokeWidth="2.4" strokeLinecap="round" fill="none" opacity="0.13" className="boss-sway" style={{ transformOrigin: "800px 400px" }}>
            <path d="M180 300 L430 282" />
            <path d="M260 348 L540 328" />
            <path d="M860 386 L1140 366" />
            <path d="M960 300 L1210 284" />
            <path d="M620 250 L830 238" />
            <path d="M1180 460 L1430 444" />
          </g>
          <g stroke={palette.glow} strokeWidth="1.4" strokeLinecap="round" fill="none" opacity="0.09">
            <path d="M340 420 L520 408" />
            <path d="M760 470 L1000 452" />
            <path d="M1240 340 L1420 328" />
          </g>
        </svg>
      </ParallaxLayer>

      {/* L07 foreground spires + ash piles */}
      <ParallaxLayer depth={0.85} z={25}>
        <svg className="scene-svg" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice" aria-hidden>
          <g fill="#100a06">
            <path d="M0 900 L0 776 L92 754 L182 798 L242 858 L262 900 Z" />
            <path d="M1600 900 L1600 748 L1508 730 L1418 780 L1358 846 L1338 900 Z" />
            <path d="M540 900 L588 828 L660 846 L700 900 Z" />
            <path d="M1600 0 L1600 118 L1492 92 L1396 0 Z" />
          </g>
          {/* ash gathered on the windward side of every stone */}
          <g fill={palette.glow}>
            <path d="M0 776 L92 754 Q120 764 138 780 L60 788 Z" opacity="0.34" />
            <path d="M1600 748 L1508 730 Q1484 740 1470 756 L1556 764 Z" opacity="0.3" />
            <path d="M588 828 L660 846 Q640 854 606 854 Z" opacity="0.26" />
          </g>
          <g stroke="#1c130c" strokeWidth="3" fill="none" strokeLinecap="round" opacity="0.9">
            <path d="M40 812 L130 826 M120 850 L210 862 M1450 812 L1540 826" />
          </g>
        </svg>
      </ParallaxLayer>
    </>
  );
}
