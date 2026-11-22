"use client";

import type { BossProps } from "@/components/bosses/registry";

/**
 * Troupe Master Grimm — original stylized interpretation (no game assets).
 * Scarred white mask, black scalloped cloak, scarlet inner glow, ribbed scarf.
 */
export default function Grimm({ reacting }: BossProps) {
  return (
    <svg
      width="190"
      height="230"
      viewBox="0 0 190 230"
      aria-hidden
      className={reacting ? "boss-bob" : "boss-sway"}
      style={{ filter: "drop-shadow(0 6px 24px rgba(201,86,58,0.25))" }}
    >
      <defs>
        <radialGradient id="grimm-glow" cx="0.5" cy="0.42" r="0.5">
          <stop offset="0" stopColor="#c9563a" stopOpacity="0.65" />
          <stop offset="1" stopColor="#c9563a" stopOpacity="0" />
        </radialGradient>
      </defs>
      {/* aura */}
      <ellipse cx="95" cy="105" rx="80" ry="90" fill="url(#grimm-glow)" />
      {/* cloak — scalloped silhouette */}
      <path
        d="M95 34
           C 60 34 44 62 40 96
           C 36 130 26 158 12 178
           L 30 172 L 40 196 L 52 178 L 64 200 L 76 182 L 95 208
           L 114 182 L 126 200 L 138 178 L 150 196 L 160 172 L 178 178
           C 164 158 154 130 150 96
           C 146 62 130 34 95 34 Z"
        fill="#0d0d10"
      />
      {/* cloak inner red rim */}
      <path
        d="M95 52 C 72 52 62 72 60 96 C 58 118 52 138 44 152 L 62 146 L 70 162 L 82 148 L 95 168 L 108 148 L 120 162 L 128 146 L 146 152 C 138 138 132 118 130 96 C 128 72 118 52 95 52 Z"
        fill="#c9563a"
        opacity="0.5"
        className="boss-pulse"
      />
      {/* scarf ribbons */}
      <g className={reacting ? "" : "boss-sway"} style={{ transformOrigin: "95px 70px" }}>
        <path d="M60 92 C 48 108 44 128 46 146 L 56 140 C 56 124 62 106 72 96 Z" fill="#7a2430" />
        <path d="M130 92 C 142 108 146 128 144 146 L 134 140 C 134 124 128 106 118 96 Z" fill="#7a2430" />
      </g>
      {/* head */}
      <ellipse cx="95" cy="62" rx="34" ry="36" fill="#f0ede4" />
      {/* horns */}
      <path d="M68 44 C 58 26 46 14 30 10 C 36 30 44 46 58 58 Z" fill="#f0ede4" />
      <path d="M122 44 C 132 26 144 14 160 10 C 154 30 146 46 132 58 Z" fill="#f0ede4" />
      {/* scar across left eye */}
      <path d="M74 44 L 88 80" stroke="#2a2a30" strokeWidth="4" strokeLinecap="round" />
      <path d="M78 40 L 92 76" stroke="#c9563a" strokeWidth="1.6" strokeLinecap="round" opacity="0.8" />
      {/* eyes */}
      <ellipse cx="83" cy="66" rx="8" ry="11" fill="#101014" />
      <ellipse cx="109" cy="66" rx="8" ry="11" fill="#101014" />
      <ellipse cx="83" cy="62" rx="2.6" ry="3.4" fill={reacting ? "#c9563a" : "#3a3a44"} />
      <ellipse cx="109" cy="62" rx="2.6" ry="3.4" fill={reacting ? "#c9563a" : "#3a3a44"} />
      {/* stern mouth */}
      <path d="M88 84 Q 95 88 102 84" stroke="#101014" strokeWidth="2.6" fill="none" strokeLinecap="round" />
    </svg>
  );
}
