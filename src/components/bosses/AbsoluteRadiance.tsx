"use client";

/**
 * Absolute Radiance — original stylized interpretation (no game assets).
 * A radiant moth-like being of pure light: a glowing robe of light for a
 * body, concentric wing arcs, a halo, and small light-swords slowly
 * orbiting. No facial features. Reacting: the aura intensifies and the
 * orbit of light-swords quickens.
 * Composition notes: hollowknight.wiki/w/Godhome (CC BY-SA, paraphrased)
 * — all shapes hand-authored.
 */
export default function AbsoluteRadiance({ reacting }: { reacting: boolean }) {
  const swords = [
    { x: 288, y: 160, a: 90 },
    { x: 224, y: 270.9, a: 150 },
    { x: 96, y: 270.9, a: 210 },
    { x: 32, y: 160, a: 270 },
    { x: 96, y: 49.1, a: 330 },
    { x: 224, y: 49.1, a: 30 },
  ];

  return (
    <svg
      width="300"
      height="300"
      viewBox="0 0 320 320"
      aria-hidden
      className={reacting ? "boss-bob" : "boss-sway"}
      style={{ filter: "drop-shadow(0 0 34px rgba(255,248,220,0.45))" }}
    >
      <defs>
        <radialGradient id="ar-aura" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#fffbe8" stopOpacity={reacting ? "0.55" : "0.34"} />
          <stop offset="0.6" stopColor="#f4dc8a" stopOpacity="0.14" />
          <stop offset="1" stopColor="#f4dc8a" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="ar-core" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fffef4" />
          <stop offset="0.55" stopColor="#f4dc8a" />
          <stop offset="1" stopColor="#f4dc8a" stopOpacity="0.15" />
        </linearGradient>
      </defs>
      <style>{`@keyframes ar-orbit { to { transform: rotate(360deg); } }`}</style>

      {/* aura */}
      <ellipse cx="160" cy="150" rx="145" ry="145" fill="url(#ar-aura)" className="boss-pulse" />

      {/* halo rings */}
      <circle cx="160" cy="150" r="92" fill="none" stroke="#fff8dc" strokeWidth="1.6" opacity="0.32" />
      <circle cx="160" cy="150" r="112" fill="none" stroke="#fff8dc" strokeWidth="1.2" opacity="0.15" className="boss-pulse" />

      {/* upper wing arcs (left) */}
      <g fill="none" stroke="#fff8dc" strokeLinecap="round">
        <path d="M78 168 A 82 82 0 0 1 150 68" strokeWidth="7" opacity="0.8" />
        <path d="M64 186 A 104 104 0 0 1 148 52" strokeWidth="5" opacity="0.5" />
        <path d="M52 204 A 126 126 0 0 1 146 38" strokeWidth="3" opacity="0.3" />
        {/* upper wing arcs (right) */}
        <path d="M242 168 A 82 82 0 0 0 170 68" strokeWidth="7" opacity="0.8" />
        <path d="M256 186 A 104 104 0 0 0 172 52" strokeWidth="5" opacity="0.5" />
        <path d="M268 204 A 126 126 0 0 0 174 38" strokeWidth="3" opacity="0.3" />
        {/* lower wing arcs */}
        <path d="M96 196 A 56 56 0 0 0 148 236" strokeWidth="5" opacity="0.45" />
        <path d="M224 196 A 56 56 0 0 1 172 236" strokeWidth="5" opacity="0.45" />
      </g>

      {/* body — a robe of light, no face */}
      <path
        d="M160 96 C 138 100 126 118 124 142 C 122 172 132 204 142 236 C 148 254 152 262 160 262 C 168 262 172 254 178 236 C 188 204 198 172 196 142 C 194 118 182 100 160 96 Z"
        fill="url(#ar-core)"
      />
      <path
        d="M160 112 C 147 116 140 128 139 146 C 138 170 145 198 152 224 C 155 235 157 240 160 240 C 163 240 165 235 168 224 C 175 198 182 170 181 146 C 180 128 173 116 160 112 Z"
        fill="#fffef4"
        opacity="0.9"
        className="boss-pulse"
      />
      {/* shoulder light wisps */}
      <path d="M136 112 C 128 116 124 124 126 132 C 133 130 138 124 140 116 Z" fill="#fffef4" opacity="0.7" />
      <path d="M184 112 C 192 116 196 124 194 132 C 187 130 182 124 180 116 Z" fill="#fffef4" opacity="0.7" />

      {/* head — a radiant orb, featureless */}
      <ellipse cx="160" cy="88" rx="44" ry="44" fill="url(#ar-aura)" />
      <circle cx="160" cy="86" r="20" fill="#fffef4" />
      {/* crown of thin light rays */}
      <g stroke="#fff8dc" strokeWidth="2.4" strokeLinecap="round" opacity="0.85">
        <path d="M160 60 L160 44" />
        <path d="M144 64 L138 50" />
        <path d="M176 64 L182 50" />
      </g>

      {/* orbiting light-swords */}
      <g
        style={{
          transformBox: "view-box",
          transformOrigin: "160px 160px",
          animation: `ar-orbit ${reacting ? "7s" : "22s"} linear infinite`,
        }}
      >
        {swords.map((s, i) => (
          <g key={`sword-${i}`} transform={`translate(${s.x} ${s.y}) rotate(${s.a})`}>
            <path
              d="M0 -16 L3.2 -5 L1.6 -5 L1.6 9 L-1.6 9 L-1.6 -5 L-3.2 -5 Z"
              fill={reacting ? "#fffef4" : "#fff8dc"}
              opacity={reacting ? 1 : 0.85}
            />
            <path d="M-6 -3 L6 -3" stroke="#fff8dc" strokeWidth="1.6" strokeLinecap="round" />
          </g>
        ))}
      </g>
    </svg>
  );
}
