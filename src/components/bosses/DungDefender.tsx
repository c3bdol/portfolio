"use client";

import type { BossProps } from "@/components/bosses/registry";

/**
 * Dung Defender — original stylized interpretation (no game assets).
 * A round, jovial beetle knight: helmet crest, wide grin, hugging a dung ball.
 * Composition notes after hollowknight.wiki/w/Dung_Defender (CC BY-SA,
 * paraphrased) — no game art reproduced.
 */
export default function DungDefender({ reacting }: BossProps) {
  return (
    <svg
      width="208"
      height="198"
      viewBox="0 0 210 200"
      aria-hidden
      className={reacting ? "boss-bob" : "boss-sway"}
      style={{ filter: "drop-shadow(0 6px 22px rgba(168,196,138,0.28))" }}
    >
      <defs>
        <radialGradient id="dd-glow" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#a8c48a" stopOpacity="0.32" />
          <stop offset="1" stopColor="#a8c48a" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="dd-shell" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8a6438" />
          <stop offset="1" stopColor="#5a3f22" />
        </linearGradient>
        <radialGradient id="dd-ball" cx="0.35" cy="0.3" r="0.75">
          <stop offset="0" stopColor="#6a4c2c" />
          <stop offset="1" stopColor="#2a1c0e" />
        </radialGradient>
      </defs>

      {/* aura */}
      <ellipse cx="105" cy="106" rx="96" ry="92" fill="url(#dd-glow)" className="boss-pulse" />
      {reacting && <ellipse cx="105" cy="106" rx="66" ry="62" fill="url(#dd-glow)" />}

      {/* shell dome (body behind the ball) */}
      <path
        d="M25 128 C 25 74 58 40 105 40 C 152 40 185 74 185 128 L 185 140 C 160 158 50 158 25 140 Z"
        fill="url(#dd-shell)"
      />
      <g stroke="#4a331c" strokeWidth="3" fill="none" opacity="0.7">
        <path d="M45 84 Q105 60 165 84" />
        <path d="M38 106 Q105 84 172 106" />
      </g>

      {/* helmet + crest */}
      <path d="M77 46 C 84 24 126 24 133 46 L133 36 C 120 16 90 16 77 36 Z" fill="#c8b98c" />
      <path d="M97 22 Q105 0 113 22 Q105 16 97 22 Z" fill="#d9c9a4" />

      {/* face */}
      <ellipse cx="105" cy="52" rx="29" ry="24" fill="#d9c9a4" />
      {/* eyes — open and bright, or squeezed into happy arcs */}
      {reacting ? (
        <g stroke="#241608" strokeWidth="3.5" fill="none" strokeLinecap="round">
          <path d="M85 54 Q92 45 99 54" />
          <path d="M111 54 Q118 45 125 54" />
        </g>
      ) : (
        <g>
          <ellipse cx="92" cy="52" rx="6" ry="8" fill="#241608" />
          <ellipse cx="118" cy="52" rx="6" ry="8" fill="#241608" />
          <circle cx="94" cy="49" r="2" fill="#f4ecda" opacity="0.9" />
          <circle cx="120" cy="49" r="2" fill="#f4ecda" opacity="0.9" />
        </g>
      )}

      {/* big open grin */}
      <path d={reacting ? "M72 56 Q105 102 138 56 Z" : "M76 58 Q105 96 134 58 Z"} fill="#1c0f04" />
      <g fill="#e8dcc0">
        <path d="M88 56 L92 68 L96 56 Z" />
        <path d="M99 56 L104 71 L109 56 Z" />
        <path d="M111 56 L115 68 L119 56 Z" />
      </g>

      {/* stubby legs peeking below */}
      <g fill="#4a331c">
        <ellipse cx="70" cy="192" rx="13" ry="9" />
        <ellipse cx="105" cy="197" rx="14" ry="9" />
        <ellipse cx="140" cy="192" rx="13" ry="9" />
      </g>

      {/* the dung ball */}
      <circle cx="105" cy="136" r="54" fill="url(#dd-ball)" />
      <g stroke="#1e1409" strokeWidth="4" fill="none" opacity="0.6">
        <path d="M64 118 Q105 100 146 118" />
        <path d="M58 142 Q105 124 152 142" />
      </g>
      {reacting && <circle cx="80" cy="108" r="6" fill="#a8845c" opacity="0.5" className="boss-pulse" />}

      {/* arms hugging the ball — lifted mid-toss when reacting */}
      <g
        stroke="#6a4a2e"
        strokeWidth="16"
        strokeLinecap="round"
        fill="none"
        style={{ transition: "all 0.4s var(--ease-out)" }}
      >
        {reacting ? (
          <>
            <path d="M44 104 C 30 118 34 142 56 150" />
            <path d="M166 104 C 180 118 176 142 154 150" />
          </>
        ) : (
          <>
            <path d="M44 104 C 34 132 48 156 78 162" />
            <path d="M166 104 C 176 132 162 156 132 162" />
          </>
        )}
      </g>
      {/* claws */}
      <g fill="#e8dcc0">
        {reacting ? (
          <>
            <path d="M56 150 l-12 6 l12 6 Z" />
            <path d="M154 150 l12 6 l-12 6 Z" />
          </>
        ) : (
          <>
            <path d="M78 162 l-12 6 l12 6 Z" />
            <path d="M132 162 l12 6 l-12 6 Z" />
          </>
        )}
      </g>

      {/* joy flecks while reacting */}
      {reacting && (
        <g fill="#a8c48a" className="boss-pulse">
          <circle cx="26" cy="58" r="4" />
          <circle cx="184" cy="58" r="4" />
        </g>
      )}
    </svg>
  );
}
