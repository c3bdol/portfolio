"use client";

import type { Palette } from "@/lib/types";
import ParallaxLayer from "@/components/world/ParallaxLayer";

/**
 * Layer 01–03 + 07 — Howling Cliffs, original recreation of the edge-of-the-
 * kingdom composition: a rocky cliff edge on the left, an open wasteland
 * vista beyond, wind-swept grass leaning downwind, the edge marker stone,
 * Joni's resting grave, and a broken wind arch on the heights. Gorb floats
 * in the open sky right of center (scene position x74 y48 — kept clear).
 * Composition notes: hollowknight.wiki/w/Howling_Cliffs
 * (CC BY-SA text, paraphrased) — no game art reproduced.
 */
export default function HowlingCliffsScene({ palette }: { palette: Palette }) {
  return (
    <>
      {/* L01 cold open sky + far haze */}
      <ParallaxLayer depth={0.08} z={5}>
        <svg className="scene-svg" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice" aria-hidden>
          <defs>
            <linearGradient id="hc-sky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#0e141a" />
              <stop offset="0.5" stopColor="#1e2a32" />
              <stop offset="0.82" stopColor="#35464e" />
              <stop offset="1" stopColor="#4a5f63" />
            </linearGradient>
            <radialGradient id="hc-disc" cx="0.5" cy="0.5" r="0.5">
              <stop offset="0" stopColor={palette.glow} stopOpacity="0.5" />
              <stop offset="1" stopColor={palette.glow} stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="1600" height="900" fill="url(#hc-sky)" />
          {/* pale cold disc low over the wasteland */}
          <circle cx="300" cy="180" r="70" fill="url(#hc-disc)" />
          <circle cx="300" cy="180" r="30" fill={palette.glow} opacity="0.4" />
          {/* slow wind bands */}
          <g stroke="#4a5f66" strokeWidth="2" fill="none" opacity="0.16" className="boss-sway" style={{ transformOrigin: "800px 200px" }}>
            <path d="M0 150 Q400 122 800 152 Q1200 182 1600 148" />
            <path d="M0 260 Q420 236 860 264 Q1240 288 1600 258" />
          </g>
        </svg>
      </ParallaxLayer>

      {/* L02 cliffs, vista, marker stone, grave, wind arch (boss clears x 1050–1320, y 340–520) */}
      <ParallaxLayer depth={0.22} z={10}>
        <svg className="scene-svg" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice" aria-hidden>
          {/* distant wasteland plain beyond the edge */}
          <path d="M648 650 L648 585 Q900 558 1200 574 Q1420 588 1600 570 L1600 660 L648 660 Z" fill="#22303a" opacity="0.9" />
          {/* flat-topped mesas on the horizon */}
          <g fill="#2a3844">
            <path d="M1150 585 L1150 545 L1262 545 L1262 585 Z" />
            <path d="M1300 585 L1300 556 L1424 556 L1424 585 Z" />
          </g>
          {/* near wasteland ground */}
          <path d="M640 900 L640 660 Q900 640 1200 652 Q1400 660 1600 648 L1600 900 Z" fill="#131b22" />
          {/* rocky cliff mass with the edge dropping away */}
          <path
            d="M0 900 L0 340 Q140 316 260 336 Q420 362 520 430 Q600 478 640 520 L648 900 Z"
            fill="#161f27"
          />
          <g stroke="#26313a" strokeWidth="3" fill="none" opacity="0.8">
            <path d="M60 420 L130 452 M180 470 L240 500 M90 560 L170 600 M300 520 L360 560 M420 620 L500 660 M240 700 L330 750" />
          </g>
          {/* wind-swept grass on the cliff top, all leaning downwind */}
          <g stroke="#202b33" strokeWidth="3" strokeLinecap="round" fill="none">
            <path d="M80 344 q10 -18 24 -22 M96 346 q8 -14 22 -18" />
            <path d="M180 336 q10 -18 24 -22 M196 338 q8 -14 22 -18" />
            <path d="M320 366 q12 -18 26 -22 M336 368 q8 -14 22 -18" />
            <path d="M440 408 q12 -16 26 -20 M456 410 q8 -14 20 -18" />
            <path d="M540 448 q12 -16 26 -20 M556 450 q8 -12 20 -16" />
          </g>
          {/* edge marker stone (interactable x40 y46) */}
          <g>
            <path d="M640 520 L648 430 Q662 418 678 430 L686 520 Z" fill="#1c262e" />
            <g stroke="#2e3c44" strokeWidth="3" strokeLinecap="round">
              <path d="M660 452 L670 448 M662 468 L674 462 M661 484 L672 480" />
            </g>
            <circle cx="632" cy="518" r="8" fill="#1c262e" />
            <circle cx="694" cy="516" r="6" fill="#1c262e" />
          </g>
          {/* Joni's resting place on the near plain (interactable x66 y60) */}
          <g>
            <path d="M950 660 Q1010 606 1070 660 Z" fill="#1a242c" />
            <path d="M985 622 Q985 596 1010 596 Q1035 596 1035 622 L1035 650 L985 650 Z" fill="#222e36" />
            <path d="M996 616 L1024 616" stroke="#35434c" strokeWidth="3" strokeLinecap="round" />
            <circle cx="966" cy="656" r="2.6" fill={palette.accent} opacity="0.8" />
            <circle cx="1060" cy="654" r="2.6" fill={palette.accent} opacity="0.8" />
            <circle cx="1012" cy="664" r="2.2" fill={palette.accent} opacity="0.6" />
          </g>
          {/* broken wind arch on the heights (interactable x16 y40) */}
          <g>
            <path d="M140 470 L146 352 Q158 342 172 352 L176 470 Z" fill="#1c262e" />
            <path d="M304 470 L302 366 Q314 358 324 368 L330 470 Z" fill="#1c262e" />
            <path d="M146 352 Q220 296 304 364" fill="none" stroke="#1c262e" strokeWidth="14" strokeLinecap="round" />
            <g stroke="#35444e" strokeWidth="2.5" fill="none" opacity="0.8" className="boss-sway" style={{ transformOrigin: "235px 410px" }}>
              <path d="M170 400 Q235 388 302 400" />
              <path d="M180 432 Q240 422 298 432" />
            </g>
          </g>
          {/* sparse grass on the near plain */}
          <g stroke="#1d2932" strokeWidth="3" strokeLinecap="round" fill="none">
            <path d="M760 700 q12 -14 26 -18 M776 702 q8 -12 20 -16" />
            <path d="M1180 692 q12 -14 26 -18 M1196 694 q8 -12 20 -16" />
            <path d="M1360 700 q12 -14 26 -18" />
          </g>
        </svg>
      </ParallaxLayer>

      {/* L03 atmosphere — mist over the drop, gust streaks */}
      <ParallaxLayer depth={0.34} z={14}>
        <svg className="scene-svg" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice" aria-hidden>
          <defs>
            <linearGradient id="hc-mist" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor={palette.glow} stopOpacity="0" />
              <stop offset="0.6" stopColor={palette.glow} stopOpacity="0.16" />
              <stop offset="1" stopColor={palette.glow} stopOpacity="0.04" />
            </linearGradient>
          </defs>
          <rect x="0" y="540" width="1600" height="180" fill="url(#hc-mist)" />
          {/* gusts sweeping across the vista */}
          <g stroke={palette.glow} strokeWidth="3" fill="none" strokeLinecap="round" opacity="0.16" className="boss-sway" style={{ transformOrigin: "1200px 320px" }}>
            <path d="M880 300 Q1080 278 1280 310 Q1440 334 1600 300" />
            <path d="M940 400 Q1140 382 1330 410 Q1470 430 1600 402" />
          </g>
          {/* wind-carried specks */}
          <g fill={palette.glow}>
            <circle cx="500" cy="250" r="1.8" opacity="0.5" className="boss-pulse" />
            <circle cx="840" cy="200" r="1.6" opacity="0.45" className="boss-pulse" />
            <circle cx="1120" cy="250" r="1.8" opacity="0.5" className="boss-pulse" />
            <circle cx="1420" cy="180" r="1.6" opacity="0.4" className="boss-pulse" />
            <circle cx="700" cy="480" r="1.6" opacity="0.4" className="boss-pulse" />
          </g>
        </svg>
      </ParallaxLayer>

      {/* L07 foreground — dark rocks and wind-blown grass */}
      <ParallaxLayer depth={0.85} z={25}>
        <svg className="scene-svg" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice" aria-hidden>
          <g fill="#0a0f14">
            <path d="M0 900 L0 780 Q80 748 170 776 Q250 800 270 900 Z" />
            <path d="M1500 900 L1500 840 Q1560 828 1600 844 L1600 900 Z" />
          </g>
          {/* hard-leaning grass */}
          <g stroke="#0a0f14" strokeWidth="4" strokeLinecap="round" fill="none">
            <path d="M120 800 q20 -6 38 -2 M140 814 q22 -8 42 -4 M330 878 q20 -6 38 -2" />
            <path d="M620 884 q20 -6 38 -2 M640 896 q18 -8 36 -4" />
            <path d="M1080 880 q20 -6 38 -2 M1100 892 q18 -8 36 -4" />
          </g>
          {/* dead shrub in the bottom-right wind */}
          <g stroke="#0a0f14" strokeWidth="4" fill="none" strokeLinecap="round">
            <path d="M1430 900 C 1426 856 1434 824 1426 792" />
            <path d="M1428 846 C 1444 834 1456 830 1470 832" />
            <path d="M1427 820 C 1412 806 1404 800 1392 798" />
            <path d="M1426 794 C 1436 780 1446 774 1458 772" />
          </g>
        </svg>
      </ParallaxLayer>
    </>
  );
}
