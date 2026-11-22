"use client";

import type { Palette } from "@/lib/types";
import ParallaxLayer from "@/components/world/ParallaxLayer";

/**
 * Layer 01–03 + 07 — Godhome, original recreation of the dream-arena
 * composition: golden tiered pantheon structures descending toward a central
 * dais, floating arches, hooded Godseeker figures, and a dreamlike golden
 * space. The composition is built around the summit occupant — the center
 * (viewBox x 640–960, y 150–580) is deliberately left open for the large
 * scene position (x50 y42).
 * Composition notes: hollowknight.wiki/w/Godhome
 * (CC BY-SA text, paraphrased) — no game art reproduced.
 */
export default function GodhomeScene({ palette }: { palette: Palette }) {
  return (
    <>
      {/* L01 dreamlike golden space */}
      <ParallaxLayer depth={0.06} z={5}>
        <svg className="scene-svg" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice" aria-hidden>
          <defs>
            <linearGradient id="gh-sky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#241c0a" />
              <stop offset="0.5" stopColor="#3f3210" />
              <stop offset="1" stopColor="#5a4a1c" />
            </linearGradient>
            <radialGradient id="gh-aura" cx="0.5" cy="0.36" r="0.55">
              <stop offset="0" stopColor={palette.glow} stopOpacity="0.5" />
              <stop offset="0.55" stopColor={palette.accent} stopOpacity="0.18" />
              <stop offset="1" stopColor={palette.accent} stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="1600" height="900" fill="url(#gh-sky)" />
          <rect width="1600" height="900" fill="url(#gh-aura)" />
          {/* distant arch outlines framing the summit */}
          <g fill="none" stroke="#6a5218" strokeLinecap="round">
            <path d="M560 230 Q800 50 1040 230" strokeWidth="10" opacity="0.28" />
            <path d="M640 230 Q800 105 960 230" strokeWidth="8" opacity="0.18" />
          </g>
          {/* faint golden specks */}
          <g fill={palette.glow}>
            <circle cx="420" cy="150" r="1.8" opacity="0.5" />
            <circle cx="1180" cy="120" r="1.6" opacity="0.45" />
            <circle cx="260" cy="300" r="1.4" opacity="0.4" />
            <circle cx="1360" cy="260" r="1.8" opacity="0.4" />
            <circle cx="920" cy="90" r="1.4" opacity="0.5" />
          </g>
        </svg>
      </ParallaxLayer>

      {/* L02 pantheon architecture — tiers descend toward the central dais */}
      <ParallaxLayer depth={0.22} z={10}>
        <svg className="scene-svg" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice" aria-hidden>
          {/* left tiered structure */}
          <path
            d="M0 900 L0 430 L80 430 L80 480 L160 480 L160 530 L240 530 L240 580 L320 580 L320 630 L400 630 L400 680 L520 680 L520 720 L640 720 L640 900 Z"
            fill="#3a2c0e"
          />
          <path
            d="M0 430 L80 430 L80 480 L160 480 L160 530 L240 530 L240 580 L320 580 L320 630 L400 630 L400 680 L520 680 L520 720 L640 720"
            fill="none"
            stroke={palette.accent}
            strokeWidth="2"
            opacity="0.45"
          />
          {/* right tiered structure */}
          <path
            d="M1600 900 L1600 430 L1520 430 L1520 480 L1440 480 L1440 530 L1360 530 L1360 580 L1280 580 L1280 630 L1200 630 L1200 680 L1080 680 L1080 720 L960 720 L960 900 Z"
            fill="#3a2c0e"
          />
          <path
            d="M1600 430 L1520 430 L1520 480 L1440 480 L1440 530 L1360 530 L1360 580 L1280 580 L1280 630 L1200 630 L1200 680 L1080 680 L1080 720 L960 720"
            fill="none"
            stroke={palette.accent}
            strokeWidth="2"
            opacity="0.45"
          />
          {/* obelisks on the outer steps */}
          <g fill="#2a200a">
            <path d="M70 430 L86 430 L92 320 L64 320 Z" />
            <path d="M1496 430 L1512 430 L1518 320 L1490 320 Z" />
          </g>
          {/* floating arches */}
          <g fill="none" strokeLinecap="round">
            <path d="M210 500 Q330 150 470 500" stroke="#5a4414" strokeWidth="22" opacity="0.9" />
            <path d="M210 500 Q330 150 470 500" stroke={palette.accent} strokeWidth="6" opacity="0.4" />
            <path d="M1130 500 Q1270 150 1390 500" stroke="#5a4414" strokeWidth="22" opacity="0.9" />
            <path d="M1130 500 Q1270 150 1390 500" stroke={palette.accent} strokeWidth="6" opacity="0.4" />
          </g>
          {/* floating discs */}
          <ellipse cx="520" cy="380" rx="34" ry="12" fill="none" stroke={palette.accent} strokeWidth="3" opacity="0.35" />
          <ellipse cx="1080" cy="350" rx="34" ry="12" fill="none" stroke={palette.accent} strokeWidth="3" opacity="0.35" />
          {/* hooded Godseeker figures on the tiers (interactable x78 y50) */}
          <g fill="#1a1408">
            <g>
              <circle cx="270" cy="568" r="7" />
              <path d="M254 580 C 254 560 261 550 270 550 C 279 550 286 560 286 580 Z" />
              <path d="M286 580 L286 542" stroke="#c9b06a" strokeWidth="2.5" fill="none" />
            </g>
            <g>
              <circle cx="356" cy="618" r="7" />
              <path d="M340 630 C 340 610 347 600 356 600 C 365 600 372 610 372 630 Z" />
            </g>
            <g>
              <circle cx="1316" cy="568" r="7" />
              <path d="M1300 580 C 1300 560 1307 550 1316 550 C 1325 550 1332 560 1332 580 Z" />
              <path d="M1332 580 L1332 542" stroke="#c9b06a" strokeWidth="2.5" fill="none" />
            </g>
            <g>
              <circle cx="1236" cy="618" r="7" />
              <path d="M1220 630 C 1220 610 1227 600 1236 600 C 1245 600 1252 610 1252 630 Z" />
            </g>
          </g>
          {/* central dais below the summit (interactable x50 y56) */}
          <g>
            <ellipse cx="800" cy="762" rx="320" ry="46" fill="#2a200a" />
            <path d="M550 648 L550 714 Q550 756 800 756 Q1050 756 1050 714 L1050 648" fill="#33280e" />
            <ellipse cx="800" cy="648" rx="250" ry="42" fill="#4a3a16" />
            <ellipse cx="800" cy="648" rx="250" ry="42" fill="none" stroke={palette.accent} strokeWidth="3" opacity="0.6" />
            <ellipse cx="800" cy="656" rx="190" ry="30" fill="none" stroke={palette.accent} strokeWidth="1.6" opacity="0.4" />
            {/* caryatid stumps on the dais rim */}
            <path d="M566 640 q10 -22 22 0 Z" fill="#2a200a" />
            <path d="M1012 640 q10 -22 22 0 Z" fill="#2a200a" />
          </g>
          {/* lower floor band */}
          <path d="M0 900 L0 812 Q400 792 800 800 Q1200 792 1600 812 L1600 900 Z" fill="#1c1608" />
        </svg>
      </ParallaxLayer>

      {/* L03 atmosphere — god-rays and golden haze */}
      <ParallaxLayer depth={0.34} z={14}>
        <svg className="scene-svg" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice" aria-hidden>
          <defs>
            <linearGradient id="gh-haze" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor={palette.accent} stopOpacity="0" />
              <stop offset="1" stopColor={palette.accent} stopOpacity="0.2" />
            </linearGradient>
          </defs>
          {/* god-rays falling on the summit */}
          <path d="M760 0 L840 0 L980 560 L700 560 Z" fill={palette.glow} opacity="0.06" />
          <path d="M700 0 L740 0 L620 480 L560 480 Z" fill={palette.glow} opacity="0.05" />
          <path d="M860 0 L900 0 L1040 480 L980 480 Z" fill={palette.glow} opacity="0.05" />
          <rect x="0" y="560" width="1600" height="180" fill="url(#gh-haze)" opacity="0.7" />
          {/* rising essence motes */}
          <g fill={palette.glow}>
            <circle cx="380" cy="420" r="2.2" opacity="0.6" className="boss-pulse" />
            <circle cx="560" cy="300" r="1.8" opacity="0.5" className="boss-pulse" />
            <circle cx="1080" cy="380" r="2.4" opacity="0.6" className="boss-pulse" />
            <circle cx="1280" cy="300" r="1.8" opacity="0.5" className="boss-pulse" />
            <circle cx="240" cy="480" r="2" opacity="0.45" className="boss-pulse" />
            <circle cx="1460" cy="440" r="2" opacity="0.5" className="boss-pulse" />
          </g>
        </svg>
      </ParallaxLayer>

      {/* L07 foreground — ornate balustrade and pillar stumps */}
      <ParallaxLayer depth={0.85} z={25}>
        <svg className="scene-svg" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice" aria-hidden>
          <g fill="#171106">
            <rect x="0" y="826" width="1600" height="74" />
            {[90, 220, 350, 480, 610, 740, 870, 1000, 1130, 1260, 1390].map((x) => (
              <path key={`ghbal-${x}`} d={`M${x} 826 L${x + 14} 826 L${x + 11} 790 L${x + 3} 790 Z`} />
            ))}
            <rect x="0" y="700" width="72" height="200" />
            <rect x="1528" y="700" width="72" height="200" />
          </g>
          <rect x="0" y="824" width="1600" height="3" fill={palette.accent} opacity="0.35" />
          {/* godseeker spiral ornaments on the pillar stumps */}
          <g fill="none" stroke="#c9b06a" opacity="0.3">
            <circle cx="36" cy="800" r="26" />
            <circle cx="36" cy="800" r="17" />
            <circle cx="36" cy="800" r="8" />
            <circle cx="1564" cy="800" r="26" />
            <circle cx="1564" cy="800" r="17" />
            <circle cx="1564" cy="800" r="8" />
          </g>
        </svg>
      </ParallaxLayer>
    </>
  );
}
