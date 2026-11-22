"use client";

import type { BossProps } from "@/components/bosses/registry";

/**
 * Nosk — original stylized interpretation (no game assets).
 * An unsettling dark, spider-bodied creature wearing a slightly WRONG fake
 * horned mask: asymmetric horns, drooping mismatched eye holes, a seam crack.
 * Composition notes after hollowknight.wiki/w/Nosk (CC BY-SA, paraphrased)
 * — no game art reproduced.
 */
export default function Nosk({ reacting }: BossProps) {
  return (
    <svg
      width="240"
      height="210"
      viewBox="0 0 240 210"
      aria-hidden
      className={reacting ? "boss-bob" : "boss-sway"}
      style={{
        filter: reacting
          ? "drop-shadow(0 6px 26px rgba(154,138,184,0.3))"
          : "drop-shadow(0 6px 26px rgba(154,138,184,0.16))",
      }}
    >
      <defs>
        <radialGradient id="nosk-aura" cx="0.5" cy="0.45" r="0.55">
          <stop offset="0" stopColor="#9a8ab8" stopOpacity="0.28" />
          <stop offset="1" stopColor="#9a8ab8" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* aura */}
      <ellipse cx="140" cy="90" rx="92" ry="72" fill="url(#nosk-aura)" className="boss-pulse" />
      {reacting && <ellipse cx="162" cy="58" rx="40" ry="34" fill="url(#nosk-aura)" />}

      {/* abdomen + thorax, low and hunched */}
      <ellipse cx="62" cy="148" rx="58" ry="44" fill="#150f1d" />
      <path d="M20 130 Q60 96 108 118" stroke="#241a30" strokeWidth="3" fill="none" opacity="0.8" />
      <ellipse cx="128" cy="112" rx="40" ry="32" fill="#1b1426" />
      <path d="M150 92 Q160 70 156 56 L170 62 Q172 84 162 100 Z" fill="#1b1426" />

      {/* elongated legs — front leg reaches higher when reacting */}
      <g stroke="#221a30" strokeWidth="6" strokeLinecap="round" fill="none">
        <path d="M100 92 C 70 60 40 56 18 70" />
        <path d="M110 130 C 60 130 30 150 12 176" />
        <path d="M92 160 C 60 178 40 196 24 206" />
        <path d="M150 138 C 170 160 186 184 196 206" />
        <path d="M160 120 C 190 130 212 150 228 168" />
        {reacting ? (
          <path d="M150 96 C 184 72 208 40 224 12" />
        ) : (
          <path d="M150 96 C 180 76 200 52 216 30" />
        )}
      </g>

      {/* head — tilts the wrong way when reacting */}
      <g
        style={{
          transform: reacting ? "rotate(10deg) translateY(-2px)" : "rotate(-3deg)",
          transformOrigin: "162px 92px",
          transition: "transform 0.6s var(--ease-out)",
        }}
      >
        {/* horns — the right one bends where it should not */}
        <path d="M146 36 C 138 22 126 12 110 8 C 116 24 126 34 140 44 Z" fill="#cfc7b6" />
        <path d="M178 38 C 188 26 198 18 212 14 C 204 26 200 30 192 34 C 196 38 192 44 184 44 C 180 44 178 42 178 44 Z" fill="#cfc7b6" />
        {/* the borrowed mask, faintly off */}
        <path
          d="M162 30 C 142 30 136 48 140 66 C 144 80 152 88 162 88 C 172 88 180 80 184 66 C 188 48 182 30 162 30 Z"
          fill="#cfc7b6"
        />
        {/* eye holes — mismatched, one drooping lower */}
        <ellipse cx="152" cy="56" rx="6" ry="9" fill="#0a0710" />
        <ellipse cx="172" cy="62" rx="7" ry="10" fill="#0a0710" />
        {reacting && (
          <g fill="#9a8ab8" opacity="0.55" className="boss-pulse">
            <circle cx="152" cy="56" r="3" />
            <circle cx="172" cy="62" r="3.4" />
          </g>
        )}
        {/* seam crack down the mask */}
        <path d="M162 30 L160 50 L164 68" stroke="#8a8274" strokeWidth="1.6" fill="none" opacity="0.8" />
        {/* chipped edge */}
        <path d="M140 66 L146 62 L144 70 Z" fill="#8a8274" opacity="0.6" />
        {/* slightly off-center mouth slit */}
        <path d="M150 78 Q156 82 162 79" stroke="#8a8274" strokeWidth="1.5" fill="none" strokeLinecap="round" />
      </g>
    </svg>
  );
}
