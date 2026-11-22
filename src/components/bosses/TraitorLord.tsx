"use client";

/**
 * Traitor Lord — original stylized interpretation (no game assets).
 * A bulky four-limbed mantis, hunched under jagged back plates, three visible
 * arms (two scythes and one raised claw), weathered shell cracked with a sickly
 * amber glow. Reacting: the hunch rears up, the scythes lift and the cracks flare.
 * Notes after hollowknight.wiki/w/Traitor_Lord (CC BY-SA, paraphrased).
 */
export default function TraitorLord({ reacting }: { reacting: boolean }) {
  return (
    <svg
      width="250"
      height="270"
      viewBox="0 0 250 270"
      aria-hidden
      className={reacting ? "boss-bob" : "boss-sway"}
      style={{ filter: "drop-shadow(0 8px 26px rgba(232,160,90,0.28))" }}
    >
      <defs>
        <linearGradient id="traitor-shell" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8f8a7c" />
          <stop offset="1" stopColor="#57534a" />
        </linearGradient>
        <radialGradient id="traitor-aura" cx="0.5" cy="0.45" r="0.55">
          <stop offset="0" stopColor="#e8a05a" stopOpacity={reacting ? 0.48 : 0.26} />
          <stop offset="1" stopColor="#e8a05a" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="traitor-crack-glow" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#ffb45a" stopOpacity={reacting ? 0.7 : 0.4} />
          <stop offset="1" stopColor="#ffb45a" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* corrupted aura */}
      <ellipse cx="125" cy="135" rx="115" ry="112" fill="url(#traitor-aura)" className="boss-pulse" />

      {/* rear leg */}
      <path d="M150 192 C 160 210 168 226 172 246 L 156 246 C 152 228 146 212 140 198 Z" fill="#55514a" />
      {/* front leg */}
      <path d="M84 186 C 76 206 70 224 66 246 L 82 246 C 86 226 92 208 98 194 Z" fill="#6e6a5e" />

      {/* hunched body with jagged plates */}
      <path
        d="M56 132 C 52 98 80 64 122 58 C 162 52 194 68 200 94
           L 188 100 L 200 110 L 190 118
           C 196 144 188 168 170 182 C 146 196 112 196 90 182
           C 68 166 58 150 56 132 Z"
        fill="url(#traitor-shell)"
      />
      {/* jagged back ridge */}
      <g fill="#57534a">
        <path d="M86 84 L94 60 L104 82 Z" />
        <path d="M112 76 L120 50 L130 74 Z" />
        <path d="M140 72 L148 48 L158 70 Z" />
        <path d="M166 74 L176 54 L184 82 Z" />
      </g>

      {/* lowered triangular head */}
      <g
        style={{
          transform: reacting ? "rotate(-8deg)" : "rotate(0deg)",
          transformOrigin: "58px 130px",
          transition: "transform 0.6s var(--ease-out, ease-out)",
        }}
      >
        <path d="M58 118 L30 138 L44 148 L28 158 L54 162 C 64 156 68 142 64 130 Z" fill="#7a7568" />
        <ellipse cx="44" cy="142" rx="3" ry="4" fill={reacting ? "#ffb45a" : "#1c1913"} />
        <ellipse cx="52" cy="148" rx="2.5" ry="3.5" fill={reacting ? "#ffb45a" : "#1c1913"} />
        <path d="M32 156 L22 166 L36 164 Z" fill="#57534a" />
      </g>

      {/* front scythe arm — raised when reacting */}
      <g
        style={{
          transform: reacting ? "rotate(-18deg)" : "rotate(0deg)",
          transformOrigin: "66px 140px",
          transition: "transform 0.6s var(--ease-out, ease-out)",
        }}
      >
        <path d="M66 140 L 40 120" stroke="#8f8a7c" strokeWidth="7" strokeLinecap="round" />
        <path
          d="M40 120 C 30 136 26 158 34 182 L 44 170 L 48 186 L 58 168
             C 60 148 54 130 46 122 Z"
          fill="#b8b2a2"
        />
        <path d="M38 132 C 33 146 32 160 36 172" stroke="#8a8478" strokeWidth="1.6" fill="none" />
      </g>

      {/* second scythe, held back */}
      <path d="M92 112 C 78 104 66 92 60 78 L 68 82 L 66 72 L 76 84 C 84 92 90 100 96 108 Z" fill="#8f8a7c" />

      {/* third arm raised from the back */}
      <g
        style={{
          transform: reacting ? "rotate(10deg)" : "rotate(0deg)",
          transformOrigin: "168px 92px",
          transition: "transform 0.6s var(--ease-out, ease-out)",
        }}
      >
        <path d="M168 92 C 176 76 184 62 196 50" stroke="#7a7568" strokeWidth="6" fill="none" strokeLinecap="round" />
        <path d="M196 50 L204 36 L206 52 Z" fill="#7a7568" />
        <path d="M192 54 L184 40 L198 50 Z" fill="#7a7568" />
      </g>

      {/* sickness cracks */}
      <g stroke="#e8a05a" strokeWidth="2.6" fill="none" strokeLinecap="round" className="boss-pulse" opacity="0.9">
        <path d="M108 92 L118 106 L110 120" />
        <path d="M138 86 L148 102 L142 114" />
        <path d="M118 140 L128 152" />
        <path d="M92 128 L102 140" />
      </g>
      <circle cx="126" cy="104" r="22" fill="url(#traitor-crack-glow)" className="boss-pulse" />

      {/* jagged limb spikes */}
      <g fill="#57534a">
        <path d="M92 206 L102 198 L98 214 Z" />
        <path d="M152 212 L162 204 L158 220 Z" />
      </g>
    </svg>
  );
}
