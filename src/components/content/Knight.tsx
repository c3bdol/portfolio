"use client";

/**
 * The Knight — original hand-authored illustration matching the canonical
 * design language documented at hollowknight.wiki/w/The_Knight (CC BY-SA
 * reference, paraphrased): oversized white mask with two horns sweeping
 * upward, black face region with pale glowing eyes, small compact body in a
 * black cloak, thin nail at the side. No game asset is used.
 */
export default function Knight({ reacting = false, className }: { reacting?: boolean; className?: string }) {
  return (
    <svg
      viewBox="0 0 200 280"
      className={className}
      role="img"
      aria-label="The Knight — small vessel with a white horned mask, black cloak, and nail"
    >
      <defs>
        <linearGradient id="kn-mask" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f4f1e8" />
          <stop offset="0.55" stopColor="#e9e5d8" />
          <stop offset="1" stopColor="#cfcabb" />
        </linearGradient>
        <linearGradient id="kn-cloak" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#181b23" />
          <stop offset="1" stopColor="#0e1015" />
        </linearGradient>
        <radialGradient id="kn-eye" cx="0.5" cy="0.4" r="0.6">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="0.6" stopColor="#dceeff" />
          <stop offset="1" stopColor="#9ec4e8" />
        </radialGradient>
      </defs>

      {/* ground shadow */}
      <ellipse cx="100" cy="263" rx="42" ry="7" fill="#000000" opacity="0.4" />

      {/* horns — behind the mask, sweeping up and slightly out */}
      <path d="M72 42 C 56 32 48 18 48 4 C 60 14 74 26 86 36 Z" fill="url(#kn-mask)" stroke="#b9b3a2" strokeWidth="1.2" />
      <path d="M128 42 C 144 32 152 18 152 4 C 140 14 126 26 114 36 Z" fill="url(#kn-mask)" stroke="#b9b3a2" strokeWidth="1.2" />

      {/* cloak — compact body, hem lifted by wind */}
      <g className={reacting ? "boss-bob" : ""}>
        <path
          d="M100 148 C 84 150 70 158 65 172 C 60 188 56 208 46 222 C 58 232 74 238 92 240 L 110 240 C 128 236 142 226 148 212 C 142 196 138 178 136 168 C 128 156 114 150 100 148 Z"
          fill="url(#kn-cloak)"
        />
        {/* cloak folds + rim light */}
        <path d="M92 158 C 86 178 82 202 76 222 M108 158 C 114 178 118 200 124 218" stroke="#232a36" strokeWidth="1.6" fill="none" opacity="0.9" />
        <path d="M136 168 C 138 186 142 200 148 212" stroke="#3a4353" strokeWidth="1.5" fill="none" opacity="0.8" />
        {/* wind ribbons at the hem */}
        <path d="M148 214 C 156 220 162 228 166 238 M140 224 C 148 230 154 236 158 244" stroke="#15181f" strokeWidth="4" strokeLinecap="round" fill="none" />
      </g>

      {/* legs */}
      <path d="M90 238 L 88 252 L 95 252 L 97 238 Z M104 238 L 106 252 L 113 252 L 111 238 Z" fill="#0f1116" />

      {/* arm + nail at rest */}
      <path d="M128 168 C 138 176 144 186 147 196" stroke="#15181f" strokeWidth="9" strokeLinecap="round" fill="none" />
      <g className={reacting ? "boss-bob" : ""} style={{ transformOrigin: "147px 198px" }}>
        {/* nail: thin blade, simple guard */}
        <path d="M145 197 L 163 243 L 167 245 L 149 199 Z" fill="#d7dde6" />
        <path d="M138 201 L 156 196" stroke="#8a93a6" strokeWidth="3.5" strokeLinecap="round" />
        <path d="M142 195 L 149 200" stroke="#8a93a6" strokeWidth="5" strokeLinecap="round" />
      </g>
      <circle cx="147" cy="198" r="4.6" fill="#1a1e26" />

      {/* mask — oversized, bone white, chin tapered */}
      <path
        d="M100 26 C 64 26 48 58 48 96 C 48 132 70 158 100 162 C 130 158 152 132 152 96 C 152 58 136 26 100 26 Z"
        fill="url(#kn-mask)"
        stroke="#b9b3a2"
        strokeWidth="1.4"
      />
      {/* mask sheen */}
      <path d="M62 66 C 57 82 57 102 62 118" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" fill="none" opacity="0.4" />

      {/* black face region */}
      <path
        d="M100 86 C 84 86 76 100 76 116 C 76 136 86 148 100 150 C 114 148 124 136 124 116 C 124 100 116 86 100 86 Z"
        fill="#0a0c11"
      />
      {/* rim shadow cast by the mask over the face */}
      <path d="M76 104 C 84 92 116 92 124 104 C 118 96 82 96 76 104 Z" fill="#000000" opacity="0.5" />

      {/* eyes — pale glow in the dark face */}
      <ellipse cx="88" cy="118" rx={reacting ? 9 : 7} ry={reacting ? 13 : 11} fill="#9ec4e8" opacity={reacting ? 0.5 : 0.28} />
      <ellipse cx="112" cy="118" rx={reacting ? 9 : 7} ry={reacting ? 13 : 11} fill="#9ec4e8" opacity={reacting ? 0.5 : 0.28} />
      <ellipse cx="88" cy="116" rx="4.6" ry="8" fill="url(#kn-eye)" />
      <ellipse cx="112" cy="116" rx="4.6" ry="8" fill="url(#kn-eye)" />
      {reacting && (
        <>
          <circle cx="89.5" cy="113" r="1.4" fill="#ffffff" />
          <circle cx="113.5" cy="113" r="1.4" fill="#ffffff" />
        </>
      )}
    </svg>
  );
}
