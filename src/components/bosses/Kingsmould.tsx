"use client";

/**
 * Kingsmould — original stylized interpretation (no game assets).
 * A tall white-armored void construct: crown-like helmet spikes, tattered
 * wing nubs, a vertical spear planted at its post. Reacting: the visor
 * glow flares and the wing nubs flicker.
 * Composition notes: hollowknight.wiki/w/White_Palace (CC BY-SA,
 * paraphrased) — all shapes hand-authored.
 */
export default function Kingsmould({ reacting }: { reacting: boolean }) {
  return (
    <svg
      width="140"
      height="230"
      viewBox="0 0 170 280"
      aria-hidden
      className={reacting ? "boss-bob" : "boss-sway"}
      style={{ filter: "drop-shadow(0 6px 22px rgba(255,251,232,0.25))" }}
    >
      <defs>
        <radialGradient id="km-visor" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#fff8dc" stopOpacity={reacting ? "0.85" : "0.45"} />
          <stop offset="1" stopColor="#fff8dc" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="km-aura" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#fffbe8" stopOpacity="0.14" />
          <stop offset="1" stopColor="#fffbe8" stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse cx="85" cy="145" rx="75" ry="115" fill="url(#km-aura)" />
      <ellipse cx="84" cy="266" rx="54" ry="8" fill="#000" opacity="0.3" />

      {/* planted spear */}
      <g>
        <path d="M136 34 L136 252" stroke="#d8d2c0" strokeWidth="5" strokeLinecap="round" />
        <path d="M136 12 L144 34 L136 42 L128 34 Z" fill="#f0ece0" stroke="#c8b878" strokeWidth="1" />
        <rect x="126" y="252" width="20" height="8" rx="2" fill="#c8b878" opacity="0.85" />
      </g>

      {/* wing nubs — flicker when reacting */}
      <g className={reacting ? "boss-pulse" : ""} opacity={reacting ? 1 : 0.85}>
        <path d="M44 108 C 24 92 16 72 24 52 C 36 64 46 84 52 102 Z" fill="#efe9d8" stroke="#c8b878" strokeWidth="1" />
        <path d="M116 108 C 136 92 144 72 136 52 C 124 64 114 84 108 102 Z" fill="#efe9d8" stroke="#c8b878" strokeWidth="1" />
      </g>

      {/* legs */}
      <path d="M64 182 L58 246 L74 246 L72 184 Z" fill="#ddd6c4" />
      <path d="M86 184 L84 246 L100 246 L92 182 Z" fill="#ddd6c4" />
      <g stroke="#c8b878" strokeWidth="1.6" opacity="0.8">
        <path d="M62 226 L72 226 M86 226 L98 226" />
      </g>
      <rect x="54" y="246" width="22" height="7" rx="2" fill="#c2b896" />
      <rect x="82" y="246" width="22" height="7" rx="2" fill="#c2b896" />

      {/* torso breastplate with void gap */}
      <path d="M52 122 C 52 98 62 84 80 82 C 98 84 108 98 108 122 L 104 184 L 56 184 Z" fill="#e8e4d8" />
      <path d="M80 84 L80 182" stroke="#c8b878" strokeWidth="2" opacity="0.8" />
      <rect x="58" y="168" width="44" height="8" fill="#c8b878" opacity="0.7" />
      <ellipse cx="80" cy="146" rx="9" ry="14" fill="#14160f" />

      {/* pauldrons */}
      <circle cx="48" cy="114" r="12" fill="#f0ece0" stroke="#c8b878" strokeWidth="1.5" />
      <circle cx="112" cy="114" r="12" fill="#f0ece0" stroke="#c8b878" strokeWidth="1.5" />
      {/* arms — right hand grips the spear */}
      <path d="M56 118 C 48 130 46 142 50 154" stroke="#e8e4d8" strokeWidth="8" fill="none" strokeLinecap="round" />
      <path d="M104 118 C 118 122 128 130 132 140" stroke="#e8e4d8" strokeWidth="8" fill="none" strokeLinecap="round" />
      <circle cx="132" cy="142" r="5.5" fill="#cfc8b4" />
      <circle cx="50" cy="155" r="5" fill="#cfc8b4" />

      {/* helmet — crowned dome */}
      <rect x="74" y="96" width="12" height="12" fill="#ddd6c4" />
      <path d="M60 92 C 60 68 68 52 80 48 C 92 52 100 68 100 92 Z" fill="#f2eee2" />
      <path d="M64 60 L58 34 L72 50 Z" fill="#f2eee2" stroke="#c8b878" strokeWidth="0.8" />
      <path d="M80 48 L80 22 L90 46 Z" fill="#f2eee2" stroke="#c8b878" strokeWidth="0.8" />
      <path d="M96 60 L104 36 L86 52 Z" fill="#f2eee2" stroke="#c8b878" strokeWidth="0.8" />
      <path d="M62 78 L98 78" stroke="#c8b878" strokeWidth="3" />

      {/* void face with glowing eyes */}
      <ellipse cx="80" cy="84" rx="11" ry="12" fill="#10120e" />
      <ellipse cx="80" cy="84" rx="18" ry="20" fill="url(#km-visor)" className="boss-pulse" />
      <ellipse cx="75" cy="82" rx="2.2" ry="4.5" fill={reacting ? "#fff8dc" : "#d8d2c0"} />
      <ellipse cx="85" cy="82" rx="2.2" ry="4.5" fill={reacting ? "#fff8dc" : "#d8d2c0"} />
    </svg>
  );
}
