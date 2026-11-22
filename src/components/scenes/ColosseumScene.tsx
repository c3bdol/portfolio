"use client";

import type { Palette } from "@/lib/types";
import ParallaxLayer from "@/components/world/ParallaxLayer";

/**
 * Layer 01–03 + 07 — Colosseum of Fools, original recreation of the arena
 * composition: tiered audience architecture with tiny crowd silhouettes,
 * torch-lit stone platforms on the arena floor, the warriors' pit below,
 * and a hint of the exterior arches above the bowl rim.
 * Composition notes: hollowknight.wiki/w/Colosseum_of_Fools
 * (CC BY-SA text, paraphrased) — no game art reproduced.
 */

/** Scallop strip of tiny crowd head silhouettes along a ledge line. */
function crowdRow(startX: number, y: number, bumps: number): string {
  let d = `M${startX} ${y}`;
  for (let i = 0; i < bumps; i += 1) d += " q10 -14 20 0";
  d += ` L${startX + bumps * 20} ${y} Z`;
  return d;
}

export default function ColosseumScene({ palette }: { palette: Palette }) {
  return (
    <>
      {/* L01 distant sky + exterior arch hint */}
      <ParallaxLayer depth={0.08} z={5}>
        <svg className="scene-svg" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice" aria-hidden>
          <defs>
            <linearGradient id="col-sky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#100a05" />
              <stop offset="0.55" stopColor={palette.deep} />
              <stop offset="1" stopColor="#3a2312" />
            </linearGradient>
            <radialGradient id="col-haze" cx="0.5" cy="0.38" r="0.6">
              <stop offset="0" stopColor={palette.accent} stopOpacity="0.16" />
              <stop offset="1" stopColor={palette.accent} stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="1600" height="900" fill="url(#col-sky)" />
          <rect width="1600" height="900" fill="url(#col-haze)" />
          {/* exterior arch hint — the great arcade peeking above the bowl rim */}
          <g fill="#150c06">
            <path d="M0 120 L0 70 Q90 34 216 40 L216 120 Z" />
            <path d="M1384 120 L1384 40 Q1510 34 1600 70 L1600 120 Z" />
            <path d="M216 120 L216 56 Q244 48 268 58 L268 120 Z" />
            <path d="M1332 120 L1332 58 Q1356 48 1384 40 L1384 120 Z" />
          </g>
          <g fill="#2e1c0e">
            <path d="M36 114 L36 76 Q108 40 180 76 L180 114 Z" />
            <path d="M1420 114 L1420 76 Q1492 40 1564 76 L1564 114 Z" />
          </g>
          {/* hanging pennants */}
          <g stroke={palette.accent} strokeWidth="3" fill="none" opacity="0.5">
            <path d="M300 0 L300 66" />
            <path d="M1300 0 L1300 66" />
          </g>
          <path d="M300 66 L318 96 L300 90 Z" fill={palette.accent} opacity="0.7" />
          <path d="M1300 66 L1282 96 L1300 90 Z" fill={palette.accent} opacity="0.7" />
        </svg>
      </ParallaxLayer>

      {/* L02 the bowl — tiers, crowd, floor, pit (boss clears x 850–1150, y 440–680) */}
      <ParallaxLayer depth={0.22} z={10}>
        <svg className="scene-svg" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice" aria-hidden>
          {/* upper arcade wall */}
          <path d="M0 250 L0 130 Q400 108 800 116 Q1200 108 1600 130 L1600 250 Z" fill="#261608" />
          <g fill="#170d06">
            <path d="M120 246 L120 178 Q180 136 240 178 L240 246 Z" />
            <path d="M420 246 L420 174 Q480 132 540 174 L540 246 Z" />
            <path d="M720 246 L720 170 Q780 128 840 170 L840 246 Z" />
            <path d="M1020 246 L1020 174 Q1080 132 1140 174 L1140 246 Z" />
            <path d="M1320 246 L1320 178 Q1380 136 1440 178 L1440 246 Z" />
          </g>
          {/* tiny crowd heads inside the arches */}
          <g fill="#0e0804">
            <circle cx="160" cy="228" r="7" /><circle cx="182" cy="232" r="6" /><circle cx="204" cy="226" r="7" />
            <circle cx="460" cy="224" r="7" /><circle cx="484" cy="230" r="6" /><circle cx="506" cy="224" r="7" />
            <circle cx="760" cy="220" r="7" /><circle cx="784" cy="226" r="6" /><circle cx="806" cy="220" r="7" />
            <circle cx="1060" cy="224" r="7" /><circle cx="1084" cy="230" r="6" /><circle cx="1106" cy="224" r="7" />
            <circle cx="1360" cy="228" r="7" /><circle cx="1384" cy="232" r="6" /><circle cx="1406" cy="226" r="7" />
          </g>
          {/* upper ledge + crowd scallops */}
          <rect x="0" y="246" width="1600" height="14" fill="#1a0f07" />
          <rect x="0" y="246" width="1600" height="3" fill={palette.accent} opacity="0.22" />
          <g fill="#0d0703">
            <path d={crowdRow(80, 246, 30)} />
            <path d={crowdRow(920, 246, 30)} />
          </g>
          {/* standards on the upper ledge */}
          <g>
            <path d="M640 246 L640 196" stroke="#140c06" strokeWidth="5" />
            <path d="M640 196 L668 206 L640 218 Z" fill={palette.accent} opacity="0.8" />
            <path d="M1020 246 L1020 192" stroke="#140c06" strokeWidth="5" />
            <path d="M1020 192 L992 202 L1020 214 Z" fill={palette.accent} opacity="0.8" />
          </g>
          {/* mid tier wall + pilasters */}
          <path d="M0 430 L0 260 L1600 260 L1600 430 Z" fill="#2c1a0c" />
          <g fill="#1f1208">
            <rect x="90" y="260" width="26" height="170" />
            <rect x="390" y="260" width="26" height="170" />
            <rect x="690" y="260" width="26" height="170" />
            <rect x="990" y="260" width="26" height="170" />
            <rect x="1290" y="260" width="26" height="170" />
            <rect x="1490" y="260" width="26" height="170" />
          </g>
          {/* torches atop the pilasters */}
          <g>
            {[103, 403, 703, 1003, 1303, 1503].map((tx) => (
              <g key={`torch-${tx}`}>
                <path d={`M${tx} 260 L${tx} 250`} stroke="#140c06" strokeWidth="4" />
                <path d={`M${tx - 9} 252 L${tx + 9} 252 L${tx + 6} 244 L${tx - 6} 244 Z`} fill="#140c06" />
                <path
                  d={`M${tx} 244 C${tx - 6} 234 ${tx - 4} 222 ${tx} 210 C${tx + 4} 222 ${tx + 6} 234 ${tx} 244 Z`}
                  fill={palette.glow}
                  className="boss-pulse"
                />
                <path
                  d={`M${tx} 240 C${tx - 3} 233 ${tx - 2} 226 ${tx} 219 C${tx + 2} 226 ${tx + 3} 233 ${tx} 240 Z`}
                  fill={palette.accent}
                  opacity="0.85"
                />
              </g>
            ))}
          </g>
          {/* the trial board hanging on the mid tier (interactable x44 y36) */}
          <g>
            <path d="M746 262 L748 300 M816 262 L814 300" stroke="#140c06" strokeWidth="3" fill="none" />
            <rect x="736" y="300" width="92" height="70" rx="4" fill="#1c1108" stroke={palette.accent} strokeOpacity="0.4" />
            <path d="M748 318 L816 318 M748 334 L806 334 M748 350 L812 350" stroke="#0d0703" strokeWidth="4" strokeLinecap="round" />
          </g>
          {/* mid tier ledge + crowd (gap leaves the center bay open) */}
          <rect x="0" y="430" width="1600" height="14" fill="#1c1108" />
          <rect x="0" y="430" width="1600" height="3" fill={palette.accent} opacity="0.2" />
          <g fill="#0d0703">
            <path d={crowdRow(80, 430, 16)} />
            <path d={crowdRow(1200, 430, 16)} />
          </g>
          {/* lower wall + combatant gates */}
          <path d="M0 560 L0 444 L1600 444 L1600 560 Z" fill="#1e1108" />
          <g>
            <path d="M100 560 L100 470 Q150 452 200 470 L200 560 Z" fill="#0e0804" />
            <g stroke="#17100a" strokeWidth="4">
              <path d="M112 560 L112 478 M130 560 L130 470 M148 560 L148 466 M166 560 L166 470 M184 560 L184 478" />
            </g>
            <path d="M1400 560 L1400 470 Q1450 452 1500 470 L1500 560 Z" fill="#0e0804" />
            <g stroke="#17100a" strokeWidth="4">
              <path d="M1412 560 L1412 478 M1430 560 L1430 470 M1448 560 L1448 466 M1466 560 L1466 470 M1484 560 L1484 478" />
            </g>
          </g>
          {/* beast cage hanging right of the floor center (interactable x70 y52) */}
          <g>
            <path d="M1240 444 L1240 486" stroke="#0e0804" strokeWidth="4" />
            <path d="M1216 520 Q1240 490 1264 520 L1264 558 L1216 558 Z" fill="#120a05" />
            <g stroke="#0e0804" strokeWidth="3">
              <path d="M1226 502 L1226 558 M1240 494 L1240 558 M1254 502 L1254 558 M1216 530 L1264 530" />
            </g>
          </g>
          {/* arena floor */}
          <path d="M0 900 L0 560 Q400 536 800 544 Q1200 536 1600 560 L1600 900 Z" fill="#331f0f" />
          <path d="M0 574 Q400 550 800 558 Q1200 550 1600 574 L1600 560 Q1200 536 800 544 Q400 536 0 560 Z" fill="#4a2e16" opacity="0.75" />
          {/* front-row crowd along the floor edge */}
          <g fill="#0d0703">
            <path d={crowdRow(250, 560, 13)} />
            <path d={crowdRow(1250, 560, 13)} />
          </g>
          {/* stone platforms on the floor (boss space kept clear) */}
          <g>
            <path d="M230 640 L540 640 L528 654 L244 654 Z" fill="#3c2612" />
            <path d="M230 640 L540 640 L540 700 Q385 712 230 700 Z" fill="#241408" />
            <path d="M600 678 L780 678 L772 690 L608 690 Z" fill="#33200e" />
            <path d="M600 678 L780 678 L780 724 Q690 732 600 724 Z" fill="#1e1108" />
            <path d="M1180 648 L1460 648 L1448 662 L1194 662 Z" fill="#3c2612" />
            <path d="M1180 648 L1460 648 L1460 706 Q1320 718 1180 706 Z" fill="#241408" />
          </g>
          {/* warriors' pit below the floor */}
          <g>
            <ellipse cx="740" cy="872" rx="210" ry="36" fill="#0a0502" />
            <ellipse cx="740" cy="864" rx="196" ry="30" fill="#120a05" />
            <g stroke="#060302" strokeWidth="6">
              <path d="M600 858 L600 896 M660 850 L660 900 M720 846 L720 900 M780 846 L780 900 M840 850 L840 900 M900 858 L900 896" />
            </g>
            <path d="M530 864 Q740 818 950 864" stroke="#1a0f08" strokeWidth="10" fill="none" />
          </g>
        </svg>
      </ParallaxLayer>

      {/* L03 atmosphere — torch pools, dust, embers */}
      <ParallaxLayer depth={0.34} z={14}>
        <svg className="scene-svg" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice" aria-hidden>
          <defs>
            <radialGradient id="col-torch-glow" cx="0.5" cy="0.5" r="0.5">
              <stop offset="0" stopColor={palette.glow} stopOpacity="0.26" />
              <stop offset="1" stopColor={palette.glow} stopOpacity="0" />
            </radialGradient>
            <linearGradient id="col-dust" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor={palette.accent} stopOpacity="0" />
              <stop offset="1" stopColor={palette.accent} stopOpacity="0.15" />
            </linearGradient>
          </defs>
          {[103, 403, 703, 1003, 1303, 1503].map((tx) => (
            <ellipse key={`glow-${tx}`} cx={tx} cy={238} rx="120" ry="92" fill="url(#col-torch-glow)" />
          ))}
          <rect x="0" y="600" width="1600" height="210" fill="url(#col-dust)" opacity="0.7" />
          <g fill={palette.glow}>
            <circle cx="340" cy="380" r="2.4" opacity="0.7" className="boss-pulse" />
            <circle cx="905" cy="320" r="2" opacity="0.6" className="boss-pulse" />
            <circle cx="1230" cy="430" r="2.6" opacity="0.7" className="boss-pulse" />
            <circle cx="560" cy="500" r="2" opacity="0.5" className="boss-pulse" />
            <circle cx="1440" cy="360" r="2.2" opacity="0.6" className="boss-pulse" />
            <circle cx="210" cy="470" r="2" opacity="0.55" className="boss-pulse" />
          </g>
        </svg>
      </ParallaxLayer>

      {/* L07 foreground silhouettes */}
      <ParallaxLayer depth={0.85} z={25}>
        <svg className="scene-svg" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice" aria-hidden>
          <g fill="#0b0603">
            <path d="M0 900 L0 760 Q90 736 170 764 Q240 788 260 900 Z" />
            <path d="M1600 900 L1600 730 Q1500 716 1420 748 Q1360 772 1348 900 Z" />
          </g>
          {/* broken sword stuck in the left lip */}
          <path d="M118 768 L126 700" stroke="#0b0603" strokeWidth="9" strokeLinecap="round" />
          <path d="M100 716 L144 708" stroke="#0b0603" strokeWidth="7" strokeLinecap="round" />
          {/* hanging chain, right edge */}
          <g
            stroke="#0b0603"
            strokeWidth="5"
            fill="none"
            strokeLinecap="round"
            className="boss-sway"
            style={{ transformOrigin: "1560px 0px" }}
          >
            <path d="M1560 40 L1558 90 M1558 100 L1562 150 M1562 160 L1559 210 M1559 220 L1561 268" />
          </g>
          <circle cx="1561" cy="278" r="9" fill="#0b0603" />
          {/* sand ripples */}
          <g stroke="#0d0704" strokeWidth="4" fill="none" opacity="0.8">
            <path d="M420 830 q40 -10 80 0 q40 10 80 0" />
            <path d="M1000 856 q40 -10 80 0 q40 10 80 0" />
            <path d="M1250 884 q36 -8 72 0" />
          </g>
        </svg>
      </ParallaxLayer>
    </>
  );
}
