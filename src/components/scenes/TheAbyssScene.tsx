"use client";

import type { Palette } from "@/lib/types";
import ParallaxLayer from "@/components/world/ParallaxLayer";

/**
 * Layer 01–03 + 07 — The Abyss, original recreation of the deep-chasm
 * composition: a vast vertical void, discarded vessel shells on the ledges,
 * the lighthouse with its pale beam, the altar with a faint screaming-face
 * relief, and a dark pool of void at the bottom. Composition notes:
 * hollowknight.wiki/w/The_Abyss_(Hollow_Knight) (CC BY-SA text, paraphrased)
 * — no game art reproduced. Extremely dark palette; pale accents only.
 */
export default function TheAbyssScene({ palette }: { palette: Palette }) {
  return (
    <>
      {/* L01 distant sky + chasm back wall */}
      <ParallaxLayer depth={0.07} z={5}>
        <svg className="scene-svg" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice" aria-hidden>
          <defs>
            <linearGradient id="ab-sky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#070a14" />
              <stop offset="0.5" stopColor={palette.deep} />
              <stop offset="1" stopColor="#020307" />
            </linearGradient>
            <radialGradient id="ab-toplight" cx="0.5" cy="0" r="0.6">
              <stop offset="0" stopColor={palette.glow} stopOpacity="0.09" />
              <stop offset="1" stopColor={palette.glow} stopOpacity="0" />
            </radialGradient>
            <linearGradient id="ab-shaft" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor={palette.glow} stopOpacity="0.16" />
              <stop offset="1" stopColor={palette.glow} stopOpacity="0" />
            </linearGradient>
          </defs>
          <rect width="1600" height="900" fill="url(#ab-sky)" />
          <rect width="1600" height="900" fill="url(#ab-toplight)" />
          {/* borrowed light from the basin above, leaking down the shaft */}
          <g opacity="0.55">
            <rect x="758" y="0" width="12" height="150" fill="url(#ab-shaft)" />
            <rect x="812" y="0" width="7" height="96" fill="url(#ab-shaft)" opacity="0.7" />
            <rect x="702" y="0" width="5" height="64" fill="url(#ab-shaft)" opacity="0.5" />
          </g>
          {/* the chasm's far wall — ledges fading down into nothing */}
          <g fill="#080b14">
            <path d="M0 200 L1600 178 L1600 900 L0 900 Z" />
          </g>
          <g stroke="#0d1220" strokeWidth="5" opacity="0.8" strokeLinecap="round">
            <path d="M120 268 L560 258 M700 254 L1180 248 M1300 252 L1600 246" />
            <path d="M0 388 L420 380 M560 374 L1040 370 M1180 372 L1600 366" />
            <path d="M80 512 L360 506 M520 500 L900 498 M1080 500 L1520 494" />
            <path d="M0 648 L300 642 M460 636 L840 634 M1000 636 L1600 628" />
            <path d="M160 780 L480 776 M640 774 L1080 772 M1220 774 L1600 770" />
          </g>
          {/* distant pillar — barely there */}
          <path d="M1150 178 L1188 178 L1172 900 L1136 900 Z" fill="#0a0e18" opacity="0.85" />
          <path d="M1330 178 L1354 178 L1346 900 L1322 900 Z" fill="#090d16" opacity="0.7" />
        </svg>
      </ParallaxLayer>

      {/* L02 the ledges: lighthouse, shells, altar, void pool */}
      <ParallaxLayer depth={0.22} z={10}>
        <svg className="scene-svg" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice" aria-hidden>
          {/* left ledge */}
          <path d="M0 900 L0 520 L110 504 L260 536 L380 572 L470 616 L540 668 L580 900 Z" fill="#05070d" />
          {/* right ledge */}
          <path d="M1600 900 L1600 486 L1490 504 L1390 542 L1310 578 L1250 624 L1195 900 Z" fill="#05070d" />
          {/* chasm floor shelf + the void pool beneath the drifting shades */}
          <path d="M460 900 L560 692 L780 662 L1010 668 L1190 704 L1195 900 Z" fill="#04060c" />
          <ellipse cx="810" cy="704" rx="195" ry="28" fill="#020308" />
          <ellipse cx="810" cy="702" rx="150" ry="18" fill="#010204" />
          <path d="M700 700 q40 -7 90 -3 q50 4 110 -2" stroke={palette.accent} strokeWidth="1.6" fill="none" opacity="0.16" />
          <path d="M660 712 q60 6 130 2 q60 -4 120 4" stroke={palette.accent} strokeWidth="1.2" fill="none" opacity="0.1" />

          {/* the lighthouse — pale beam answering the dark */}
          <g>
            <path d="M182 512 L202 334 L234 334 L254 512 Z" fill="#0b0f1a" />
            <g stroke="#060910" strokeWidth="4">
              <path d="M188 470 L248 470 M193 428 L243 428 M198 386 L238 386 M202 352 L234 352" />
            </g>
            <rect x="196" y="302" width="44" height="34" fill="#10141f" />
            <path d="M192 302 L218 284 L244 302 Z" fill="#0b0f1a" />
            <circle cx="218" cy="319" r="9" fill={palette.glow} opacity="0.85" className="boss-pulse" />
            {/* the beam — reaches toward the chasm center, never across it */}
            <path d="M228 312 L560 386 L560 442 L228 330 Z" fill={palette.glow} opacity="0.07" />
            <path d="M228 316 L520 386 L520 420 L228 326 Z" fill={palette.glow} opacity="0.09" />
          </g>

          {/* discarded vessel shells on the right ledge */}
          <g>
            <g transform="translate(1272 520)">
              <path d="M0 16 a17 15 0 0 1 34 0 l-4 7 h-26 Z" fill="#10141f" stroke="#2a3140" strokeWidth="1.4" />
              <path d="M7 6 l-6 -11 M27 6 l6 -11" stroke="#10141f" strokeWidth="4.5" strokeLinecap="round" />
              <path d="M4 12 L12 20" stroke="#3a4260" strokeWidth="1.2" opacity="0.7" />
            </g>
            <g transform="translate(1330 548) rotate(14)">
              <path d="M0 13 a14 12 0 0 1 28 0 l-3 6 h-22 Z" fill="#0e1220" stroke="#28304a" strokeWidth="1.2" />
              <path d="M6 4 l-5 -9 M22 4 l5 -9" stroke="#0e1220" strokeWidth="4" strokeLinecap="round" />
            </g>
            <g transform="translate(1386 528) rotate(-10)">
              <path d="M0 11 a12 10 0 0 1 24 0 l-3 5 h-18 Z" fill="#0e1220" stroke="#28304a" strokeWidth="1.1" />
              <path d="M5 4 l-4 -8 M19 4 l4 -8" stroke="#0e1220" strokeWidth="3.4" strokeLinecap="round" />
              <path d="M3 9 L10 14" stroke="#3a4260" strokeWidth="1" opacity="0.6" />
            </g>
            <g transform="translate(1424 556) rotate(24)">
              <path d="M0 8 a9 8 0 0 1 18 0 l-2 4 h-14 Z" fill="#0d111d" />
              <path d="M4 2 l-3 -6 M14 2 l3 -6" stroke="#0d111d" strokeWidth="3" strokeLinecap="round" />
            </g>
            {/* one fallen shell by the pool */}
            <g transform="translate(620 690) rotate(-24)">
              <path d="M0 10 a11 9 0 0 1 22 0 l-3 5 h-16 Z" fill="#0d111d" stroke="#26304a" strokeWidth="1" />
              <path d="M4 3 l-4 -7 M18 3 l4 -7" stroke="#0d111d" strokeWidth="3" strokeLinecap="round" />
            </g>
          </g>

          {/* the altar with the faint screaming-face relief */}
          <g>
            <path d="M580 700 L600 618 L682 618 L702 700 Z" fill="#0a0e18" />
            <path d="M568 620 L712 620 L704 604 L576 604 Z" fill="#0d1220" />
            <g stroke={palette.accent} strokeWidth="1.4" fill="#02030a" opacity="0.55">
              <ellipse cx="626" cy="646" rx="7" ry="10" />
              <ellipse cx="656" cy="646" rx="7" ry="10" />
              <ellipse cx="641" cy="674" rx="10" ry="14" />
            </g>
            {/* stress cracks radiating from the mouth — the stone remembers */}
            <g stroke={palette.accent} strokeWidth="1" opacity="0.3" fill="none">
              <path d="M641 660 L634 634 M641 688 L648 700 M619 652 L606 648 M663 652 L676 648" />
            </g>
          </g>

          {/* chains hanging from the kingdom above */}
          <g stroke="#0d1119" strokeWidth="5" strokeDasharray="10 8" fill="none" className="boss-sway" style={{ transformOrigin: "470px 0px" }}>
            <path d="M470 0 L470 236" />
            <path d="M1014 0 L1014 178" strokeWidth="4" />
          </g>
          <circle cx="470" cy="242" r="7" fill="#0d1119" />
          <circle cx="1014" cy="184" r="5.5" fill="#0d1119" />

          {/* void tendrils clinging to the ledges */}
          <g stroke="#0a0e18" strokeWidth="4" fill="none" strokeLinecap="round" opacity="0.9">
            <path d="M430 596 q10 26 -2 52 q-8 18 2 34" />
            <path d="M1268 610 q-10 24 2 46" />
            <path d="M540 668 q6 22 -4 44" />
          </g>
        </svg>
      </ParallaxLayer>

      {/* L03 beam haze + abyss fog */}
      <ParallaxLayer depth={0.34} z={14}>
        <svg className="scene-svg" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice" aria-hidden>
          <defs>
            <radialGradient id="ab-beamhaze" cx="0.5" cy="0.5" r="0.5">
              <stop offset="0" stopColor={palette.glow} stopOpacity="0.12" />
              <stop offset="1" stopColor={palette.glow} stopOpacity="0" />
            </radialGradient>
            <linearGradient id="ab-fog" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor={palette.accent} stopOpacity="0" />
              <stop offset="1" stopColor={palette.accent} stopOpacity="0.14" />
            </linearGradient>
            <radialGradient id="ab-dark" cx="0.5" cy="0.85" r="0.75">
              <stop offset="0" stopColor="#000002" stopOpacity="0.55" />
              <stop offset="1" stopColor="#000002" stopOpacity="0" />
            </radialGradient>
          </defs>
          {/* the lighthouse beam dissolving into haze */}
          <ellipse cx="360" cy="352" rx="270" ry="62" fill="url(#ab-beamhaze)" opacity="0.7" />
          {/* pale fog pooling at the bottom of everything */}
          <rect y="620" width="1600" height="220" fill="url(#ab-fog)" opacity="0.6" />
          {/* the deep swallows light */}
          <rect width="1600" height="900" fill="url(#ab-dark)" />
          {/* faint shade wisps drifting far from the center */}
          <g fill="#0a0e18" stroke="#1a2030" strokeWidth="1.2">
            <g className="boss-pulse" style={{ animationDelay: "1.1s" }}>
              <ellipse cx="1345" cy="298" rx="13" ry="20" />
              <path d="M1341 316 q-4 20 2 36 M1349 316 q5 16 0 30" stroke="#0a0e18" strokeWidth="3" fill="none" />
            </g>
            <g className="boss-pulse" style={{ animationDelay: "2.4s" }}>
              <ellipse cx="152" cy="712" rx="10" ry="16" />
              <path d="M148 726 q-3 16 2 28" stroke="#0a0e18" strokeWidth="2.6" fill="none" />
            </g>
          </g>
        </svg>
      </ParallaxLayer>

      {/* L07 foreground rocks + chain */}
      <ParallaxLayer depth={0.85} z={25}>
        <svg className="scene-svg" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice" aria-hidden>
          <g fill="#020307">
            <path d="M0 900 L0 758 Q92 728 172 768 Q234 800 254 900 Z" />
            <path d="M1600 900 L1600 742 Q1500 720 1420 760 Q1360 792 1342 900 Z" />
            <path d="M320 900 Q366 818 428 848 Q458 866 466 900 Z" />
            <path d="M1040 900 Q1090 838 1160 862 Q1198 876 1206 900 Z" />
          </g>
          {/* rim light from the lighthouse catches only the left spire */}
          <path d="M0 758 Q92 728 172 768" stroke="#141a28" strokeWidth="2" fill="none" opacity="0.8" />
          <path d="M1600 742 Q1500 720 1420 760" stroke="#10141f" strokeWidth="2" fill="none" opacity="0.6" />
          {/* a broken chain swaying in the near dark */}
          <g stroke="#0a0d15" strokeWidth="7" strokeDasharray="12 9" fill="none" className="boss-sway" style={{ transformOrigin: "1560px 0px" }}>
            <path d="M1560 0 L1560 168" />
          </g>
          <circle cx="1560" cy="176" r="9" fill="#0a0d15" />
        </svg>
      </ParallaxLayer>
    </>
  );
}
