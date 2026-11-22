"use client";

import type { Palette } from "@/lib/types";
import ParallaxLayer from "@/components/world/ParallaxLayer";

/**
 * Layer 01–03 + 07 — Crystal Peak, original recreation of the mine composition:
 * dark stone tunnels bristling with humming cyan crystals along roof and floor,
 * timbered mine supports, an ore cart on rails, and the vertical shaft where
 * light falls from the peak. Composition notes: hollowknight.wiki/w/Crystal_Peak
 * (CC BY-SA text, paraphrased) — no game art reproduced.
 */
export default function CrystalPeakScene({ palette }: { palette: Palette }) {
  return (
    <>
      {/* L01 distant peak + shaft light */}
      <ParallaxLayer depth={0.07} z={5}>
        <svg className="scene-svg" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice" aria-hidden>
          <defs>
            <linearGradient id="cp-sky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#0a1018" />
              <stop offset="0.55" stopColor={palette.deep} />
              <stop offset="1" stopColor="#16283a" />
            </linearGradient>
            <radialGradient id="cp-crown" cx="0.5" cy="0.28" r="0.5">
              <stop offset="0" stopColor={palette.accent} stopOpacity="0.16" />
              <stop offset="1" stopColor={palette.accent} stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="1600" height="900" fill="url(#cp-sky)" />
          <rect width="1600" height="900" fill="url(#cp-crown)" />
          {/* distant mine mountain */}
          <path d="M-40 640 L200 330 L330 460 L520 200 L720 480 L850 350 L1010 570 L1180 360 L1330 530 L1460 450 L1640 650 L1640 900 L-40 900 Z" fill="#131e2b" />
          {/* crystal spires catching the glow */}
          <g fill="#1c3140">
            <path d="M470 480 L520 204 L574 480 Z" />
            <path d="M1126 550 L1180 364 L1238 550 Z" />
            <path d="M242 500 L300 330 L360 500 Z" />
          </g>
          <g fill={palette.accent} opacity="0.2" className="boss-pulse">
            <path d="M506 380 L520 210 L538 380 Z" />
            <path d="M1166 480 L1180 368 L1196 480 Z" />
          </g>
          {/* far shaft opening */}
          <rect x="700" y="200" width="80" height="240" fill={palette.glow} opacity="0.05" />
          {/* far rubble ridge */}
          <path d="M0 650 Q260 610 520 644 Q820 600 1120 640 Q1380 610 1600 646 L1600 900 L0 900 Z" fill="#0f1824" opacity="0.92" />
        </svg>
      </ParallaxLayer>

      {/* L02 the mines — tunnels, timber, cart, crystals */}
      <ParallaxLayer depth={0.22} z={10}>
        <svg className="scene-svg" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice" aria-hidden>
          {/* cavern roof */}
          <path d="M0 0 L1600 0 L1600 110 Q1470 180 1330 150 Q1190 122 1050 190 Q900 258 760 236 Q620 214 480 290 Q340 366 200 330 Q90 300 0 352 Z" fill="#0a111a" />
          {/* cavern floor */}
          <path d="M0 900 L0 766 Q170 736 340 760 Q540 786 720 756 Q920 728 1120 758 Q1340 788 1600 748 L1600 900 Z" fill="#0b131d" />
          {/* vertical shaft — light falls from the peak */}
          <g>
            <rect x="118" y="96" width="112" height="290" fill="#06101a" stroke="#1e3040" strokeWidth="7" />
            <path d="M130 160 L216 160 L292 764 L52 764 Z" fill={palette.glow} opacity="0.07" />
            <path d="M148 180 L198 180 L244 764 L96 764 Z" fill={palette.glow} opacity="0.05" />
          </g>
          {/* tunnel arch with timber supports */}
          <g>
            <path d="M560 764 L560 560 Q660 470 760 560 L760 764 Z" fill="#050b12" />
            <path d="M548 560 L772 560 L772 588 L548 588 Z" fill="#2c2115" />
            <path d="M556 588 L568 764 L590 764 L582 588 Z" fill="#241a10" />
            <path d="M738 588 L746 764 L768 764 L764 588 Z" fill="#241a10" />
            <path d="M562 644 L758 644" stroke="#1c1610" strokeWidth="8" />
            <path d="M562 700 L758 700" stroke="#1c1610" strokeWidth="6" />
          </g>
          {/* ore rails across the floor */}
          <g stroke="#1a2632" strokeWidth="6" fill="none">
            <path d="M0 802 L1600 776" />
            <path d="M0 822 L1600 796" />
          </g>
          <g stroke="#0e1822" strokeWidth="5">
            <path d="M120 810 L150 780 M340 806 L370 776 M560 802 L590 774 M780 800 L810 772 M1000 798 L1030 770 M1220 796 L1250 768 M1440 792 L1470 764" />
          </g>
          {/* ore cart hauling fresh-cut crystal */}
          <g>
            <path d="M258 796 L288 744 L382 744 L412 796 Z" fill="#121c27" stroke="#243746" strokeWidth="3" />
            <path d="M270 786 L400 786" stroke="#243746" strokeWidth="4" />
            <path d="M288 744 L310 716 L332 742 L358 718 L380 746 Z" fill="#2b8ba3" opacity="0.85" />
            <path d="M306 740 L324 714 L342 742 Z" fill={palette.accent} opacity="0.9" className="boss-pulse" />
            <circle cx="292" cy="808" r="13" fill="#0a121b" stroke="#2c4252" strokeWidth="3" />
            <circle cx="378" cy="808" r="13" fill="#0a121b" stroke="#2c4252" strokeWidth="3" />
          </g>
          {/* roof crystals */}
          <g className="boss-pulse">
            <path d="M880 240 L896 176 L914 244 Z" fill="#257f97" />
            <path d="M918 238 L940 152 L964 242 Z" fill={palette.accent} opacity="0.75" />
            <path d="M968 246 L982 200 L996 248 Z" fill="#1d6478" />
            <path d="M1268 158 L1284 96 L1302 162 Z" fill="#257f97" />
            <path d="M1306 158 L1326 84 L1348 160 Z" fill={palette.accent} opacity="0.7" />
            <path d="M600 300 L612 258 L626 302 Z" fill="#1d6478" />
            <path d="M630 296 L648 240 L668 300 Z" fill="#2b8ba3" opacity="0.9" />
          </g>
          {/* floor crystals */}
          <g>
            <path d="M846 760 L864 668 L886 762 Z" fill="#257f97" />
            <path d="M888 758 L912 640 L940 760 Z" fill={palette.accent} opacity="0.8" />
            <path d="M944 760 L960 700 L976 762 Z" fill="#1d6478" />
            <path d="M1300 782 L1322 676 L1348 784 Z" fill="#2b8ba3" opacity="0.85" />
            <path d="M1352 780 L1374 656 L1400 782 Z" fill={palette.accent} opacity="0.75" className="boss-pulse" />
            <path d="M1404 782 L1420 716 L1438 784 Z" fill="#1d6478" />
            <path d="M480 766 L496 700 L514 768 Z" fill="#1d6478" />
            <path d="M520 764 L540 672 L562 766 Z" fill="#257f97" opacity="0.9" />
          </g>
          {/* mid scatter shards */}
          <g fill="#1d6478" opacity="0.9">
            <path d="M770 772 L782 730 L796 774 Z" />
            <path d="M1190 788 L1202 748 L1216 790 Z" />
            <path d="M1540 780 L1554 736 L1568 782 Z" />
          </g>
        </svg>
      </ParallaxLayer>

      {/* L03 mine haze + crystal glints */}
      <ParallaxLayer depth={0.34} z={14}>
        <svg className="scene-svg" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice" aria-hidden>
          <defs>
            <linearGradient id="cp-fog" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#1c3140" stopOpacity="0" />
              <stop offset="1" stopColor="#1c3140" stopOpacity="0.45" />
            </linearGradient>
            <radialGradient id="cp-glowspot" cx="0.5" cy="0.5" r="0.5">
              <stop offset="0" stopColor={palette.accent} stopOpacity="0.35" />
              <stop offset="1" stopColor={palette.accent} stopOpacity="0" />
            </radialGradient>
            <radialGradient id="cp-shaftglow" cx="0.5" cy="0.5" r="0.5">
              <stop offset="0" stopColor={palette.glow} stopOpacity="0.3" />
              <stop offset="1" stopColor={palette.glow} stopOpacity="0" />
            </radialGradient>
          </defs>
          {/* shaft light haze */}
          <ellipse cx="172" cy="430" rx="130" ry="300" fill="url(#cp-shaftglow)" opacity="0.6" />
          {/* cluster glows */}
          <g className="boss-pulse">
            <circle cx="910" cy="700" r="90" fill="url(#cp-glowspot)" />
            <circle cx="1350" cy="730" r="110" fill="url(#cp-glowspot)" />
            <circle cx="940" cy="200" r="80" fill="url(#cp-glowspot)" />
            <circle cx="540" cy="720" r="60" fill="url(#cp-glowspot)" opacity="0.8" />
          </g>
          {/* drifting crystal motes */}
          <g fill={palette.glow} className="boss-pulse">
            <circle cx="620" cy="480" r="2.4" opacity="0.5" />
            <circle cx="880" cy="420" r="1.8" opacity="0.4" />
            <circle cx="1420" cy="380" r="2.2" opacity="0.45" />
            <circle cx="300" cy="560" r="2" opacity="0.4" />
            <circle cx="1040" cy="300" r="1.6" opacity="0.35" />
          </g>
          {/* low haze */}
          <rect y="640" width="1600" height="220" fill="url(#cp-fog)" opacity="0.7" />
        </svg>
      </ParallaxLayer>

      {/* L07 foreground shards */}
      <ParallaxLayer depth={0.85} z={25}>
        <svg className="scene-svg" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice" aria-hidden>
          <g fill="#050a10">
            <path d="M0 900 L0 780 Q90 760 170 796 Q230 824 250 900 Z" />
            <path d="M1600 900 L1600 760 Q1480 752 1400 806 Q1360 838 1348 900 Z" />
            {/* near crystal spikes */}
            <path d="M330 900 L392 640 L410 900 Z" />
            <path d="M430 900 L470 700 L492 900 Z" />
            <path d="M1180 900 L1246 620 L1276 900 Z" />
            <path d="M1290 900 L1330 720 L1358 900 Z" />
            <path d="M960 900 L1000 760 L1030 900 Z" />
          </g>
          {/* cyan rim light on the near shards */}
          <g fill="none" stroke="#2b8ba3" strokeWidth="3" opacity="0.4" strokeLinecap="round">
            <path d="M392 640 L404 750" />
            <path d="M1246 620 L1262 740" />
            <path d="M470 700 L479 780" />
          </g>
          {/* rubble detail */}
          <g fill="none" stroke="#0a121b" strokeWidth="5" strokeLinecap="round">
            <path d="M540 880 L580 850 M600 890 L646 856 M1100 892 L1146 858 M1420 884 L1466 852" />
          </g>
        </svg>
      </ParallaxLayer>
    </>
  );
}
