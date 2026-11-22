"use client";

/**
 * Mantis Lords — original stylized interpretation (no game assets).
 * Two tall mantis warriors standing side by side: elegant triangular heads,
 * plumed crests, scythe-like forelimbs. Reacting: both lean forward, blades
 * rise and eyes flare — the synchronized salute of a duel accepted.
 * Notes after hollowknight.wiki/w/Mantis_Lords (CC BY-SA, paraphrased).
 */

function MantisWarrior({ reacting }: { reacting: boolean }) {
  return (
    <g>
      {/* crest plumes */}
      <g
        stroke="#e8dcc8"
        strokeWidth="2.6"
        fill="none"
        strokeLinecap="round"
        opacity="0.9"
        style={{
          transform: reacting ? "rotate(10deg)" : "rotate(0deg)",
          transformOrigin: "0px 40px",
          transition: "transform 0.6s var(--ease-out, ease-out)",
        }}
      >
        <path d="M0 38 C -6 22 -18 12 -30 8" />
        <path d="M0 38 C 6 22 18 12 30 8" />
      </g>
      {/* head — elegant triangle */}
      <g
        style={{
          transform: reacting ? "rotate(8deg)" : "rotate(0deg)",
          transformOrigin: "0px 76px",
          transition: "transform 0.6s var(--ease-out, ease-out)",
        }}
      >
        <path d="M0 32 L -14 64 Q -8 74 0 76 Q 8 74 14 64 Z" fill="#efe6d8" />
        <ellipse cx="-5.5" cy="60" rx="2.6" ry="4.2" fill={reacting ? "#e878a8" : "#16101c"} />
        <ellipse cx="5.5" cy="60" rx="2.6" ry="4.2" fill={reacting ? "#e878a8" : "#16101c"} />
      </g>
      {/* neck + thorax */}
      <path d="M-3.5 76 L3.5 76 L5 90 L-5 90 Z" fill="#2c1628" />
      <path d="M0 88 C -13 98 -17 120 -13 142 C -10 160 -5 172 0 176 C 5 172 10 160 13 142 C 17 120 13 98 0 88 Z" fill="url(#mantis-plate)" />
      <ellipse cx="0" cy="124" rx="10" ry="4" fill="#1f0f1e" opacity="0.6" />
      {/* abdomen */}
      <path d="M-8 176 C -11 202 -7 226 0 246 C 7 226 11 202 8 176 Z" fill="#2c1628" />
      <g stroke="#1f0f1e" strokeWidth="2" opacity="0.7">
        <path d="M-7 196 Q0 200 7 196 M-6 212 Q0 216 6 212 M-4 228 Q0 231 4 228" />
      </g>
      {/* scythe forelimbs */}
      <g
        style={{
          transform: reacting ? "rotate(-16deg)" : "rotate(0deg)",
          transformOrigin: "11px 100px",
          transition: "transform 0.6s var(--ease-out, ease-out)",
        }}
      >
        <path d="M11 100 L 32 84" stroke="#e8dcc8" strokeWidth="6" strokeLinecap="round" />
        <path
          d="M32 84 C 44 94 48 116 44 138 C 41 154 34 166 26 172
             C 32 154 33 134 28 116 C 25 103 20 94 14 90 Z"
          fill="url(#mantis-blade)"
        />
        <path d="M30 92 C 38 102 40 120 37 138" stroke="#b8a896" strokeWidth="1.6" fill="none" />
      </g>
      {/* rear small blade */}
      <path d="M8 118 C 16 124 19 136 15 150 L 10 144 C 12 134 11 126 8 118 Z" fill="#cfc0b0" />
      {/* legs */}
      <g stroke="#2c1628" strokeWidth="5.5" fill="none" strokeLinecap="round">
        <path d="M6 180 C 18 206 28 230 34 258" />
        <path d="M-6 180 C -16 208 -24 234 -28 258" />
        <path d="M34 258 l8 2 M-28 258 l-8 2" />
      </g>
    </g>
  );
}

export default function MantisLords({ reacting }: { reacting: boolean }) {
  return (
    <svg
      width="320"
      height="300"
      viewBox="0 0 320 300"
      aria-hidden
      className={reacting ? "boss-bob" : "boss-sway"}
      style={{ filter: "drop-shadow(0 8px 26px rgba(216,106,138,0.22))" }}
    >
      <defs>
        <linearGradient id="mantis-plate" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#5c3054" />
          <stop offset="1" stopColor="#2c1628" />
        </linearGradient>
        <linearGradient id="mantis-blade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f2e9d8" />
          <stop offset="1" stopColor="#cdbfae" />
        </linearGradient>
        <radialGradient id="mantis-aura" cx="0.5" cy="0.45" r="0.55">
          <stop offset="0" stopColor="#d86a8a" stopOpacity={reacting ? 0.4 : 0.2} />
          <stop offset="1" stopColor="#d86a8a" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* shared duel aura */}
      <ellipse cx="160" cy="150" rx="150" ry="132" fill="url(#mantis-aura)" className="boss-pulse" />

      {/* left sister — facing right */}
      <g transform="translate(112 0)">
        <MantisWarrior reacting={reacting} />
      </g>
      {/* right sister — mirrored, facing left */}
      <g transform="translate(208 0) scale(-1 1)">
        <MantisWarrior reacting={reacting} />
      </g>
    </svg>
  );
}
