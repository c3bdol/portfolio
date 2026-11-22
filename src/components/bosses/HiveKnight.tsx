"use client";

import type { BossProps } from "@/components/bosses/registry";

/**
 * Hive Knight — sworn protector of the Hive. Original stylized interpretation
 * (no game assets): a round golden-armored body with dark wax bands, a hive
 * crown of little comb cells, a dripping stinger, and a small bee companion
 * circling him on patrol. When reacting the stinger glows honey-bright, the
 * crown glints, and the bee quickens. Reference: hollowknight.wiki/w/Hive_Knight
 * and hollowknight.wiki/w/The_Hive (CC BY-SA, paraphrased).
 */
export default function HiveKnight({ reacting }: BossProps) {
  const orbitDur = reacting ? "2.4s" : "7s";
  return (
    <svg
      width="230"
      height="260"
      viewBox="0 0 230 260"
      aria-hidden
      className={reacting ? "boss-bob" : "boss-sway"}
      style={{
        filter: reacting
          ? "drop-shadow(0 6px 26px rgba(244,208,96,0.32))"
          : "drop-shadow(0 6px 26px rgba(244,208,96,0.16))",
      }}
    >
      <defs>
        <radialGradient id="hvk-aura" cx="0.5" cy="0.48" r="0.55">
          <stop offset="0" stopColor="#f4d060" stopOpacity={reacting ? 0.28 : 0.15} />
          <stop offset="1" stopColor="#f4d060" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="hvk-gold" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f4d060" />
          <stop offset="0.55" stopColor="#d8a832" />
          <stop offset="1" stopColor="#a87818" />
        </linearGradient>
        <radialGradient id="hvk-sting" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#f4d060" stopOpacity={reacting ? 0.85 : 0.4} />
          <stop offset="1" stopColor="#f4d060" stopOpacity="0" />
        </radialGradient>
      </defs>

      <ellipse cx="115" cy="140" rx="105" ry="112" fill="url(#hvk-aura)" />
      {/* patrol path of the companion bee */}
      <circle cx="115" cy="148" r="88" fill="none" stroke="#f4d060" strokeOpacity="0.12" strokeDasharray="5 9" />

      {/* the knight's body — leans into his guard when reacting */}
      <g
        style={{
          transform: reacting ? "rotate(-3deg)" : "none",
          transformOrigin: "115px 160px",
          transition: "transform 0.55s var(--ease-out)",
        }}
      >
        {/* abdomen — round, banded, golden-armored */}
        <ellipse cx="122" cy="162" rx="60" ry="56" fill="url(#hvk-gold)" />
        <g stroke="#3a2a08" strokeWidth="11" fill="none" strokeLinecap="round" opacity="0.85">
          <path d="M78 136 Q118 122 164 142" />
          <path d="M70 162 Q116 150 170 170" />
          <path d="M76 190 Q118 180 162 196" />
        </g>
        <g fill="#fff4c0" opacity="0.5">
          <circle cx="100" cy="130" r="2.6" />
          <circle cx="146" cy="136" r="2.6" />
          <circle cx="88" cy="168" r="2.4" />
          <circle cx="158" cy="186" r="2.4" />
        </g>

        {/* thorax plate */}
        <ellipse cx="100" cy="112" rx="36" ry="30" fill="#c89828" />
        <ellipse cx="100" cy="106" rx="28" ry="20" fill="url(#hvk-gold)" />

        {/* stub arms with round gauntlets */}
        <path d="M74 122 L54 142" stroke="#b8860b" strokeWidth="8" strokeLinecap="round" />
        <circle cx="52" cy="145" r="8" fill="url(#hvk-gold)" />
        <path d="M128 120 L152 134" stroke="#b8860b" strokeWidth="8" strokeLinecap="round" />
        <circle cx="155" cy="137" r="8" fill="url(#hvk-gold)" />

        {/* stinger — dripping honey */}
        <ellipse cx="196" cy="222" rx="16" ry="12" fill="url(#hvk-sting)" className="boss-pulse" />
        <path d="M168 192 L200 230 L172 210 Z" fill="#3a2a08" />
        <path d="M174 198 L192 221 L179 208 Z" fill="#241a06" />
        <path d="M197 230 q4 12 0 20 q-1 6 5 4 q6 2 5 -5 q-3 -10 1 -19 Z" fill="#f4d060" opacity={reacting ? 0.9 : 0.6} className="boss-pulse" />

        {/* helmet with the hive crown — little comb cells in wax */}
        <g>
          <circle cx="90" cy="72" r="26" fill="url(#hvk-gold)" />
          <path d="M70 58 Q90 40 110 58" stroke="#3a2a08" strokeWidth="3" fill="none" />
          {/* the crown: three hex cells and a center spire */}
          <g fill="url(#hvk-gold)" stroke="#3a2a08" strokeWidth="1.8">
            <path d="M66 44 L72 33 L84 33 L90 44 L84 55 L72 55 Z" />
            <path d="M90 38 L96 27 L108 27 L114 38 L108 49 L96 49 Z" />
            <path d="M114 46 L120 35 L132 35 L138 46 L132 57 L120 57 Z" />
          </g>
          <path d="M102 27 L102 12" stroke="#d8a832" strokeWidth="4" strokeLinecap="round" />
          <circle cx="102" cy="10" r="4" fill="#f4d060" className="boss-pulse" />
          {/* crown glint when reacting */}
          {reacting && (
            <path d="M64 40 L138 24" stroke="#fff4c0" strokeWidth="2" strokeLinecap="round" opacity="0.7" className="boss-pulse" />
          )}
        </g>

        {/* visor with two warm eyes */}
        <rect x="70" y="62" width="42" height="17" rx="8" fill="#2a1c06" />
        <circle cx="82" cy="70" r="3.6" fill="#fff4c0" className="boss-pulse" />
        <circle cx="99" cy="70" r="3.6" fill="#fff4c0" className="boss-pulse" />

        {/* four armored legs planted wide */}
        <g stroke="#3a2a08" strokeWidth="7" strokeLinecap="round">
          <path d="M84 204 L64 234" />
          <path d="M112 210 L102 240" />
          <path d="M142 208 L148 238" />
          <path d="M166 196 L184 226" />
        </g>
        <g fill="#241a06">
          <ellipse cx="62" cy="237" rx="8" ry="4" />
          <ellipse cx="101" cy="243" rx="8" ry="4" />
          <ellipse cx="149" cy="241" rx="8" ry="4" />
          <ellipse cx="187" cy="229" rx="8" ry="4" />
        </g>
      </g>

      {/* the small bee companion — circles him, quicker when he stirs */}
      <g>
        <animateTransform
          attributeName="transform"
          type="rotate"
          from="0 115 148"
          to="360 115 148"
          dur={orbitDur}
          repeatCount="indefinite"
        />
        <g>
          <animateTransform
            attributeName="transform"
            type="rotate"
            from="360 203 148"
            to="0 203 148"
            dur={orbitDur}
            repeatCount="indefinite"
          />
          <ellipse cx="203" cy="148" rx="9" ry="6" fill="#f4d060" />
          <ellipse cx="199" cy="148" rx="2.6" ry="6" fill="#241a06" />
          <ellipse cx="206" cy="148" rx="2.4" ry="6" fill="#241a06" />
          <ellipse cx="201" cy="140" rx="5" ry="2.6" fill="#fff4c0" opacity="0.65" />
          <ellipse cx="208" cy="140" rx="5" ry="2.6" fill="#fff4c0" opacity="0.65" />
          <path d="M212 148 L217 148" stroke="#241a06" strokeWidth="1.6" strokeLinecap="round" />
        </g>
      </g>
    </svg>
  );
}
