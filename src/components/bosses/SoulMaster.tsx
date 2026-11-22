"use client";

/**
 * Soul Master — original stylized interpretation (no game assets).
 * The Sanctum's head scholar: a tall robe that droops and pools at its hem,
 * a dark mask crested with a shell curl, and small soul orbs that orbit the
 * body. Reacting: the orbs flare bright, the robe swells, and a burst of
 * soul gathers beneath the hem. Notes after hollowknight.wiki/w/Soul_Master
 * (CC BY-SA, paraphrased).
 */
export default function SoulMaster({ reacting }: { reacting: boolean }) {
  return (
    <svg
      width="200"
      height="290"
      viewBox="0 0 210 300"
      aria-hidden
      className={reacting ? "boss-bob" : "boss-sway"}
      style={{ filter: "drop-shadow(0 8px 26px rgba(232,244,255,0.22))" }}
    >
      <defs>
        <radialGradient id="sm-aura" cx="0.5" cy="0.4" r="0.55">
          <stop offset="0" stopColor="#e8f4ff" stopOpacity={reacting ? 0.32 : 0.16} />
          <stop offset="1" stopColor="#e8f4ff" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="sm-robe" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2c3c56" />
          <stop offset="0.6" stopColor="#1c2838" />
          <stop offset="1" stopColor="#141e2c" />
        </linearGradient>
        <radialGradient id="sm-orb" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor={reacting ? "#ffffff" : "#e8f4ff"} />
          <stop offset="0.5" stopColor="#bfe0ff" stopOpacity="0.85" />
          <stop offset="1" stopColor="#8fb4d8" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="sm-burst" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#e8f4ff" stopOpacity={reacting ? 0.55 : 0} />
          <stop offset="1" stopColor="#e8f4ff" stopOpacity="0" />
        </radialGradient>
      </defs>

      <ellipse cx="105" cy="140" rx="92" ry="105" fill="url(#sm-aura)" className="boss-pulse" />

      {/* tall drooping robe */}
      <g
        style={{
          transform: reacting ? "scale(1.03)" : "scale(1)",
          transformOrigin: "105px 70px",
          transition: "transform 0.6s var(--ease-out, ease-out)",
        }}
      >
        <path
          d="M105 58
             C 78 58 64 84 62 112
             C 60 148 50 196 44 232
             Q 42 254 58 258
             Q 70 260 78 252
             Q 92 264 105 256
             Q 118 264 132 252
             Q 140 260 152 258
             Q 168 254 166 232
             C 160 196 150 148 148 112
             C 146 84 132 58 105 58 Z"
          fill="url(#sm-robe)"
        />
        {/* drooping fold lines */}
        <g stroke="#0e1622" strokeWidth="4" fill="none" strokeLinecap="round" opacity="0.8">
          <path d="M84 120 Q 76 180 66 236" />
          <path d="M105 126 Q 104 190 102 250" />
          <path d="M126 120 Q 134 180 144 236" />
        </g>
        {/* pale trim down the front */}
        <path d="M98 66 Q 92 160 90 240" stroke="#8fb4d8" strokeWidth="2.4" fill="none" opacity="0.5" />
        <path d="M112 66 Q 118 160 120 240" stroke="#8fb4d8" strokeWidth="2.4" fill="none" opacity="0.5" />
        {/* sleeve nubs */}
        <path d="M64 118 Q 46 138 50 160 Q 60 152 68 142 Z" fill="#1c2838" />
        <path d="M146 118 Q 164 138 160 160 Q 150 152 142 142 Z" fill="#1c2838" />
      </g>

      {/* dark mask with shell crest */}
      <g>
        <path
          d="M105 20 Q 128 20 132 42 Q 136 62 120 66 Q 105 70 92 64 Q 76 58 80 40 Q 84 22 105 20 Z"
          fill="#10161f"
        />
        <path
          d="M105 22 Q 96 10 106 4 Q 118 0 120 12 Q 121 20 112 20"
          fill="none"
          stroke="#dfe8f4"
          strokeWidth="5"
          strokeLinecap="round"
        />
        <circle cx="113" cy="12" r="3.5" fill="#dfe8f4" />
        <ellipse cx="94" cy="44" rx="5" ry="7" fill={reacting ? "#ffffff" : "#cfe4ff"} className="boss-pulse" />
        <ellipse cx="116" cy="44" rx="5" ry="7" fill={reacting ? "#ffffff" : "#cfe4ff"} className="boss-pulse" />
      </g>

      {/* orbiting soul orbs */}
      <g className="boss-bob" style={{ animationDelay: "-1.4s", animationDuration: "4.6s" }} opacity={reacting ? 1 : 0.75}>
        <circle cx="52" cy="120" r="9" fill="url(#sm-orb)" />
        <circle cx="52" cy="120" r="3.4" fill="#eef6ff" />
      </g>
      <g className="boss-bob" style={{ animationDelay: "-2.9s", animationDuration: "5.2s" }} opacity={reacting ? 1 : 0.7}>
        <circle cx="166" cy="96" r="7.5" fill="url(#sm-orb)" />
        <circle cx="166" cy="96" r="2.8" fill="#eef6ff" />
      </g>
      <g className="boss-bob" style={{ animationDelay: "-3.8s", animationDuration: "4.9s" }} opacity={reacting ? 1 : 0.75}>
        <circle cx="162" cy="186" r="8" fill="url(#sm-orb)" />
        <circle cx="162" cy="186" r="3" fill="#eef6ff" />
      </g>

      {/* soul gathering beneath the hem */}
      <ellipse cx="105" cy="258" rx="60" ry="18" fill="url(#sm-burst)" className="boss-pulse" />
      <ellipse cx="105" cy="274" rx="46" ry="7" fill="#0a1626" opacity="0.4" />
    </svg>
  );
}
