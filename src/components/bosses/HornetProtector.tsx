"use client";

import type { BossProps } from "@/components/bosses/registry";

/**
 * Hornet — Protector of Greenpath. Original stylized interpretation
 * (no game assets): a white horned mask, deep red cloak, a long needle held
 * low until the reaction raises it to guard, a trailing silk thread.
 * Reference: hollowknight.wiki/w/Hornet (CC BY-SA, paraphrased) — no game
 * art reproduced.
 */
export default function HornetProtector({ reacting }: BossProps) {
  return (
    <svg
      width="210"
      height="252"
      viewBox="0 0 210 252"
      aria-hidden
      className={reacting ? "boss-bob" : "boss-sway"}
      style={{
        filter: reacting
          ? "drop-shadow(0 6px 24px rgba(176,48,48,0.34))"
          : "drop-shadow(0 6px 24px rgba(176,48,48,0.18))",
      }}
    >
      <defs>
        <radialGradient id="hp-aura" cx="0.5" cy="0.42" r="0.55">
          <stop offset="0" stopColor="#b03030" stopOpacity="0.22" />
          <stop offset="1" stopColor="#b03030" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="hp-cloak" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#a02c34" />
          <stop offset="1" stopColor="#6e1a24" />
        </linearGradient>
      </defs>
      <ellipse cx="105" cy="120" rx="88" ry="104" fill="url(#hp-aura)" />

      {/* the silk thread she arrives on — pulls taut when reacting */}
      <path
        d="M105 0 L105 30"
        stroke="#e8f0d8"
        strokeWidth={reacting ? 2 : 1.2}
        strokeOpacity={reacting ? 0.6 : 0.3}
      />

      {/* the needle — rises to a guard on reaction */}
      <g
        style={{
          transform: reacting ? "rotate(-30deg)" : "rotate(6deg)",
          transformOrigin: "128px 168px",
          transition: "transform 0.55s var(--ease-out)",
        }}
      >
        <path d="M96 216 L178 88" stroke="#cfd6dc" strokeWidth="3.6" strokeLinecap="round" />
        <path d="M178 88 L186 76 L176 84 Z" fill="#cfd6dc" />
        <rect x="104" y="196" width="10" height="18" rx="3" transform="rotate(35 109 205)" fill="#3a2a30" />
        <circle cx="122" cy="186" r="5" fill="#2a2026" />
      </g>

      {/* the cloak — flares on reaction */}
      <g
        style={{
          transform: reacting ? "scale(1.1, 0.98)" : "none",
          transformOrigin: "105px 96px",
          transition: "transform 0.5s var(--ease-out)",
        }}
      >
        <path d="M105 84 Q76 90 66 128 Q58 168 44 204 L62 194 L72 214 L86 198 L105 220 L124 198 L138 214 L148 194 L166 204 Q152 168 144 128 Q134 90 105 84 Z" fill="url(#hp-cloak)" />
        <path d="M105 84 Q88 92 82 128 Q76 168 66 198 L80 190 L88 204 L98 192 L105 210 L105 84 Z" fill="#5c141d" opacity="0.7" />
        {/* legs beneath the hem */}
        <path d="M92 214 L88 236" stroke="#241a20" strokeWidth="4.5" strokeLinecap="round" />
        <path d="M118 214 L122 236" stroke="#241a20" strokeWidth="4.5" strokeLinecap="round" />
      </g>

      {/* the white mask */}
      <g
        style={{
          transform: reacting ? "rotate(-4deg) translateY(-2px)" : "none",
          transformOrigin: "105px 66px",
          transition: "transform 0.5s var(--ease-out)",
        }}
      >
        {/* horns sweeping outward */}
        <path d="M86 44 Q60 12 30 10 Q44 32 48 54 Q68 48 86 56 Z" fill="#f0ede4" />
        <path d="M124 44 Q150 12 180 10 Q166 32 162 54 Q142 48 124 56 Z" fill="#f0ede4" />
        <path d="M105 28 Q82 30 78 54 Q76 70 88 80 Q97 86 105 86 Q113 86 122 80 Q134 70 132 54 Q128 30 105 28 Z" fill="#f0ede4" />
        {/* eyes */}
        <ellipse cx="94" cy="56" rx="4.6" ry="8" fill="#101418" />
        <ellipse cx="116" cy="56" rx="4.6" ry="8" fill="#101418" />
        {reacting && (
          <g fill="#b03030" opacity="0.55" className="boss-pulse">
            <circle cx="94" cy="52" r="2.4" />
            <circle cx="116" cy="52" r="2.4" />
          </g>
        )}
      </g>
    </svg>
  );
}
