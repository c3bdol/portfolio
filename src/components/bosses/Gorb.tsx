"use client";

/**
 * Gorb — original stylized interpretation (no game assets).
 * A small floating spirit with a striped pot-like body, a glowing
 * brain-coral crown and a very big grin. Reacting: the crown flares and
 * the whole body does an excited little sway.
 * Composition notes: hollowknight.wiki/w/Howling_Cliffs (CC BY-SA,
 * paraphrased) — all shapes hand-authored.
 */
export default function Gorb({ reacting }: { reacting: boolean }) {
  return (
    <svg
      width="162"
      height="180"
      viewBox="0 0 180 200"
      aria-hidden
      className="boss-bob"
      style={{ filter: "drop-shadow(0 0 18px rgba(232,154,196,0.3))" }}
    >
      <defs>
        <radialGradient id="gorb-aura" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#e89ac4" stopOpacity="0.22" />
          <stop offset="1" stopColor="#e89ac4" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="gorb-crown" cx="0.5" cy="0.4" r="0.6">
          <stop offset="0" stopColor="#f4c4dc" />
          <stop offset="0.7" stopColor="#e89ac4" />
          <stop offset="1" stopColor="#c86a9e" />
        </radialGradient>
        <radialGradient id="gorb-crown-glow" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#f4c4dc" stopOpacity={reacting ? "0.75" : "0.45"} />
          <stop offset="1" stopColor="#f4c4dc" stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse cx="90" cy="100" rx="80" ry="86" fill="url(#gorb-aura)" />

      {/* body — gentle sway on hover, like an excited wiggle */}
      <g className={reacting ? "boss-sway" : ""} style={{ transformOrigin: "90px 170px" }}>
        {/* stubby fins */}
        <path d="M46 122 C 36 118 30 124 32 132 C 38 134 44 130 48 126 Z" fill="#6a7076" />
        <path d="M134 122 C 144 118 150 124 148 132 C 142 134 136 130 132 126 Z" fill="#6a7076" />
        {/* pot body */}
        <path
          d="M72 60 L108 60 C 114 84 124 98 130 114 C 138 134 132 154 118 164 C 104 172 76 172 62 164 C 48 154 42 134 50 114 C 56 98 66 84 72 60 Z"
          fill="#8e949c"
          stroke="#5a6168"
          strokeWidth="1.5"
        />
        <ellipse cx="90" cy="60" rx="18" ry="5" fill="#6a7076" />
        {/* dark stripes */}
        <g fill="#2e343a" opacity="0.85">
          <path d="M52 106 C 72 98 108 98 128 106 L 126 116 C 108 108 72 108 54 116 Z" />
          <path d="M48 128 C 70 120 110 120 132 128 L 130 138 C 108 130 72 130 50 138 Z" />
          <path d="M56 148 C 74 141 106 141 124 148 L 122 157 C 106 151 74 151 58 157 Z" />
        </g>
        {/* eyes */}
        <ellipse cx="74" cy="86" rx="5.5" ry="7" fill="#14181c" />
        <ellipse cx="106" cy="86" rx="5.5" ry="7" fill="#14181c" />
        <circle cx="75.5" cy="83.5" r="1.5" fill="#cfd6da" />
        <circle cx="107.5" cy="83.5" r="1.5" fill="#cfd6da" />
        {/* the big grin — wider when reacting */}
        {reacting ? (
          <path d="M60 100 Q 90 130 120 100 Q 90 114 60 100 Z" fill="#14181c" stroke="#14181c" strokeWidth="2" strokeLinejoin="round" />
        ) : (
          <path d="M62 100 Q 90 124 118 100 Q 90 112 62 100 Z" fill="#14181c" stroke="#14181c" strokeWidth="2" strokeLinejoin="round" />
        )}
      </g>

      {/* glowing brain-coral crown */}
      <g
        style={{
          transform: reacting ? "scale(1.12)" : "scale(1)",
          transformOrigin: "90px 38px",
          transition: "transform 0.5s cubic-bezier(0.23,1,0.32,1)",
        }}
      >
        <circle cx="90" cy="38" r="30" fill="url(#gorb-crown-glow)" className="boss-pulse" />
        <path
          d="M64 52 C 58 40 62 26 74 22 C 78 12 92 10 98 18 C 108 12 120 20 118 32 C 126 38 124 50 114 55 C 106 59 98 56 90 56 C 82 56 72 58 64 52 Z"
          fill="url(#gorb-crown)"
        />
        <g stroke="#c86a9e" strokeWidth="1.6" fill="none" opacity="0.8">
          <path d="M76 22 C 78 30 84 34 90 36" />
          <path d="M104 22 C 102 30 96 34 92 36" />
          <path d="M70 44 C 78 46 84 46 90 44" />
        </g>
      </g>
    </svg>
  );
}
