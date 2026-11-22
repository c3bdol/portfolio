"use client";

/**
 * God Tamer — original stylized interpretation (no game assets).
 * An armored tamer with crested helm and lance, standing beside a hulking
 * beast silhouette. Reacting: the lance lowers, the beast rears, eyes flare.
 * Composition notes: hollowknight.wiki/w/Colosseum_of_Fools (CC BY-SA,
 * paraphrased) — all shapes hand-authored.
 */
export default function GodTamer({ reacting }: { reacting: boolean }) {
  return (
    <svg
      width="252"
      height="198"
      viewBox="0 0 280 220"
      aria-hidden
      className={reacting ? "boss-bob" : "boss-sway"}
      style={{ filter: "drop-shadow(0 6px 22px rgba(232,168,96,0.22))" }}
    >
      <defs>
        <radialGradient id="gt-glow" cx="0.5" cy="0.55" r="0.55">
          <stop offset="0" stopColor="#e8a860" stopOpacity={reacting ? "0.4" : "0.22"} />
          <stop offset="1" stopColor="#e8a860" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="gt-eye" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#ffd090" stopOpacity="0.9" />
          <stop offset="1" stopColor="#ffd090" stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse cx="150" cy="128" rx="130" ry="95" fill="url(#gt-glow)" />
      {/* ground shadow */}
      <ellipse cx="140" cy="206" rx="102" ry="10" fill="#000" opacity="0.35" />

      {/* ── the beast (rears when reacting) ── */}
      <g
        style={{
          transform: reacting ? "rotate(-5deg)" : "rotate(0deg)",
          transformOrigin: "232px 176px",
          transition: "transform 0.7s cubic-bezier(0.23,1,0.32,1)",
        }}
      >
        {/* tail */}
        <path d="M240 128 C256 120 260 104 252 92" stroke="#1a0f08" strokeWidth="7" fill="none" strokeLinecap="round" />
        <circle cx="252" cy="92" r="5" fill="#1a0f08" />
        {/* hulking body, head low to the left */}
        <path
          d="M92 152
             C 88 138 96 122 112 116
             C 120 96 144 84 172 88
             C 204 82 234 96 242 122
             C 248 144 244 164 230 174
             L 236 198 L 220 198 L 214 176
             L 186 180 L 182 200 L 166 200 L 164 178
             L 136 176 L 134 198 L 118 198 L 120 174
             C 106 172 96 164 92 152 Z"
          fill="#1a0f08"
        />
        {/* horns */}
        <path d="M108 118 C 102 106 104 94 112 88 L 120 102 C 116 108 112 112 110 120 Z" fill="#2c1c10" />
        <path d="M124 108 C 120 98 124 88 132 84 L 138 96 C 134 102 128 106 126 112 Z" fill="#2c1c10" />
        {/* belly scutes */}
        <g stroke="#2c1c10" strokeWidth="3" fill="none" opacity="0.9">
          <path d="M122 168 Q 142 176 162 172" />
          <path d="M132 158 Q 152 166 172 162" />
          <path d="M180 168 Q 200 172 218 166" />
        </g>
        {/* eye */}
        <circle cx="106" cy="132" r="10" fill="url(#gt-eye)" className="boss-pulse" />
        <circle cx="106" cy="132" r="3.6" fill={reacting ? "#ffd090" : "#c98a4a"} />
        {/* nostril */}
        <circle cx="94" cy="142" r="2" fill="#2c1c10" />
      </g>

      {/* ── the tamer ── */}
      <g>
        {/* legs */}
        <path d="M44 148 L36 196 L46 196 L52 152 Z" fill="#20140b" />
        <path d="M62 150 L58 196 L68 196 L70 152 Z" fill="#20140b" />
        <rect x="33" y="192" width="15" height="7" rx="2" fill="#17100a" />
        <rect x="55" y="192" width="15" height="7" rx="2" fill="#17100a" />
        {/* torso armor */}
        <path d="M36 100 C 36 82 44 70 56 68 C 68 70 76 82 76 100 L 72 150 L 40 150 Z" fill="#34200f" />
        <path d="M42 92 L 70 92 M44 108 L 68 108 M46 124 L 66 124" stroke="#c98a4a" strokeWidth="1.6" opacity="0.7" />
        {/* pauldron */}
        <circle cx="40" cy="96" r="11" fill="#3e2614" stroke="#c98a4a" strokeWidth="1.4" />
        {/* lance — lowers when reacting */}
        <g
          style={{
            transform: reacting ? "rotate(16deg)" : "rotate(-2deg)",
            transformOrigin: "95px 147px",
            transition: "transform 0.7s cubic-bezier(0.23,1,0.32,1)",
          }}
        >
          <path d="M72 168 L190 60" stroke="#4a2e16" strokeWidth="5" strokeLinecap="round" />
          <path d="M206 44 L 194 64 L 186 57 Z" fill="#e8a860" />
          <circle cx="72" cy="168" r="5" fill="#2c1c10" />
        </g>
        {/* arm to the grip */}
        <path d="M70 100 C 82 106 90 122 93 140" stroke="#2c1c10" strokeWidth="9" fill="none" strokeLinecap="round" />
        <circle cx="94" cy="143" r="5.5" fill="#20140b" />
        {/* helmet with crest */}
        <circle cx="56" cy="54" r="15" fill="#3a2414" />
        <rect x="46" y="52" width="20" height="5" rx="2.5" fill="#0e0804" />
        <circle cx="52" cy="54.5" r="1.6" fill="#ffd090" className="boss-pulse" />
        <path d="M44 44 Q 56 24 70 40 Q 63 34 56 36 Q 49 36 44 44 Z" fill="#e8a860" opacity="0.85" />
      </g>
    </svg>
  );
}
