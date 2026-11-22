"use client";

import type { BossProps } from "@/components/bosses/registry";

/**
 * Hornet — Sentinel of Kingdom's Edge. Original stylized interpretation
 * (no game assets): the same white horned mask and deep red cloak as her
 * Greenpath self, but planted in a resolute combat stance — feet braced,
 * needle leveled straight ahead, cloak hem shredded to ribbons by the ash
 * wind. When reacting she thrusts the needle forward and the cloak flares
 * back. Reference: hollowknight.wiki/w/Hornet and
 * hollowknight.wiki/w/Kingdom%27s_Edge (CC BY-SA, paraphrased).
 */
export default function HornetSentinel({ reacting }: BossProps) {
  return (
    <svg
      width="300"
      height="252"
      viewBox="0 0 300 252"
      aria-hidden
      className={reacting ? "boss-bob" : "boss-sway"}
      style={{
        filter: reacting
          ? "drop-shadow(0 6px 24px rgba(176,48,48,0.32))"
          : "drop-shadow(0 6px 24px rgba(176,48,48,0.16))",
      }}
    >
      <defs>
        <radialGradient id="hs-aura" cx="0.42" cy="0.44" r="0.55">
          <stop offset="0" stopColor="#b03030" stopOpacity={reacting ? 0.3 : 0.18} />
          <stop offset="1" stopColor="#b03030" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="hs-cloak" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#a02c34" />
          <stop offset="1" stopColor="#5c141d" />
        </linearGradient>
      </defs>
      <ellipse cx="120" cy="120" rx="112" ry="104" fill="url(#hs-aura)" />

      {/* ash motes caught in the wind around her */}
      <g fill="#e8dcc4" className="boss-pulse">
        <circle cx="228" cy="70" r="1.8" opacity="0.5" />
        <circle cx="256" cy="112" r="1.4" opacity="0.4" />
        <circle cx="208" cy="182" r="1.6" opacity="0.4" />
        <circle cx="52" cy="92" r="1.4" opacity="0.35" />
      </g>

      {/* the needle — leveled forward, thrusts when reacting */}
      <g
        style={{
          transform: reacting ? "translateX(12px) rotate(-2deg)" : "none",
          transformOrigin: "150px 150px",
          transition: "transform 0.55s var(--ease-out)",
        }}
      >
        <path d="M134 158 L284 140" stroke="#d6dde2" strokeWidth="3.6" strokeLinecap="round" />
        <path d="M284 140 L296 135 L287 149 Z" fill="#d6dde2" />
        {/* grip wrapped in silk */}
        <rect x="126" y="150" width="28" height="9" rx="3" transform="rotate(-7 140 154)" fill="#33242a" />
        <circle cx="126" cy="156" r="5" fill="#241a20" />
      </g>

      {/* the cloak — hem shredded to ash-tattered ribbons */}
      <g
        style={{
          transform: reacting ? "scale(1.08, 0.97) translateX(-6px)" : "none",
          transformOrigin: "110px 92px",
          transition: "transform 0.5s var(--ease-out)",
        }}
      >
        <path
          d="M110 84
             C 86 88 72 104 64 130
             C 56 156 42 176 26 196
             L 44 188 L 52 208 L 66 192 L 78 210 L 92 194 L 108 218 L 122 196 L 134 210 L 148 190 L 160 206 L 172 188 L 186 196
             C 174 172 166 152 162 128
             C 158 104 138 86 110 84 Z"
          fill="url(#hs-cloak)"
        />
        <path d="M110 84 C 94 92 88 118 84 142 C 80 166 72 184 62 200 L 76 192 L 84 206 L 94 194 L 106 214 L 110 84 Z" fill="#4c101a" opacity="0.75" />
        {/* ash-bleached ribbon tips */}
        <g fill="#8a8274" opacity="0.8">
          <path d="M52 208 L58 194 L66 198 L60 214 Z" />
          <path d="M92 194 L98 186 L106 192 L100 204 Z" />
          <path d="M134 210 L140 198 L148 200 L142 214 Z" />
          <path d="M26 196 L34 186 L40 192 L32 202 Z" opacity="0.6" />
        </g>
        {/* legs braced wide — a stance that does not give ground */}
        <path d="M96 212 L78 244" stroke="#241a20" strokeWidth="5" strokeLinecap="round" />
        <path d="M120 212 L142 242" stroke="#241a20" strokeWidth="5" strokeLinecap="round" />
        <path d="M72 246 L84 244" stroke="#241a20" strokeWidth="5" strokeLinecap="round" />
        <path d="M136 244 L148 242" stroke="#241a20" strokeWidth="5" strokeLinecap="round" />
      </g>

      {/* the white mask — leveled stare, horns swept back against the wind */}
      <g
        style={{
          transform: reacting ? "rotate(-3deg) translateY(-2px)" : "none",
          transformOrigin: "110px 64px",
          transition: "transform 0.5s var(--ease-out)",
        }}
      >
        <path d="M92 44 Q74 16 48 8 Q58 28 60 50 Q78 46 94 56 Z" fill="#f0ede4" />
        <path d="M128 44 Q148 18 176 10 Q166 30 162 52 Q144 48 128 56 Z" fill="#f0ede4" />
        <path d="M110 28 Q88 30 84 52 Q82 68 96 78 Q104 84 110 84 Q116 84 124 78 Q138 68 136 52 Q132 30 110 28 Z" fill="#f0ede4" />
        {/* narrow, unblinking eyes */}
        <ellipse cx="100" cy="54" rx="4.2" ry="7.4" fill="#101418" />
        <ellipse cx="121" cy="54" rx="4.2" ry="7.4" fill="#101418" />
        {reacting && (
          <g fill="#b03030" opacity="0.6" className="boss-pulse">
            <circle cx="100" cy="50" r="2.4" />
            <circle cx="121" cy="50" r="2.4" />
          </g>
        )}
      </g>
    </svg>
  );
}
