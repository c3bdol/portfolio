"use client";

/**
 * Xero — original stylized interpretation (no game assets).
 * The lingering dream of a betrayed loyalist: a hooded shroud that fades to
 * transparency at its trailing hem, hovering over its own grave while the
 * greatnail it once carried stands planted in the ground. Reacting: the
 * shroud thins, the eyes flare, and the greatnail lifts in salute.
 * Notes after hollowknight.wiki/w/Xero (CC BY-SA, paraphrased).
 */
export default function Xero({ reacting }: { reacting: boolean }) {
  return (
    <svg
      width="230"
      height="320"
      viewBox="0 0 240 330"
      aria-hidden
      className={reacting ? "boss-bob" : "boss-sway"}
      style={{ filter: "drop-shadow(0 8px 28px rgba(200,216,240,0.25))" }}
    >
      <defs>
        <radialGradient id="xr-aura" cx="0.5" cy="0.35" r="0.55">
          <stop offset="0" stopColor="#c8d8f0" stopOpacity={reacting ? 0.4 : 0.2} />
          <stop offset="1" stopColor="#c8d8f0" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="xr-shroud" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#e8f0ff" stopOpacity={reacting ? 0.75 : 0.92} />
          <stop offset="0.45" stopColor="#c8d8f0" stopOpacity={reacting ? 0.4 : 0.6} />
          <stop offset="1" stopColor="#c8d8f0" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="xr-nail" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#8a99ae" />
          <stop offset="0.5" stopColor="#cdd8e6" />
          <stop offset="1" stopColor="#6a7888" />
        </linearGradient>
        <radialGradient id="xr-eye" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor={reacting ? "#ffffff" : "#e8f0ff"} />
          <stop offset="1" stopColor="#c8d8f0" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* aura */}
      <ellipse cx="115" cy="130" rx="102" ry="110" fill="url(#xr-aura)" className="boss-pulse" />

      {/* the greatnail — planted in the grave; lifts in salute when reacting */}
      <g
        style={{
          transform: reacting
            ? "translate(-14px, -42px) rotate(-8deg)"
            : "translate(0px, 0px) rotate(0deg)",
          transformOrigin: "158px 318px",
          transition: "transform 0.8s var(--ease-out, ease-out)",
        }}
      >
        <rect x="146" y="150" width="24" height="164" fill="url(#xr-nail)" />
        <path d="M146 314 L170 314 L158 334 Z" fill="#7a8898" />
        <rect x="120" y="132" width="76" height="24" rx="6" fill="url(#xr-nail)" />
        <rect x="150" y="152" width="5" height="160" fill="#eef4fc" opacity="0.5" />
      </g>
      {/* grave mound around the planted tip */}
      <ellipse cx="158" cy="322" rx="36" ry="8" fill="#141b28" opacity="0.85" />

      {/* the shrouded dream */}
      <g className="boss-bob" style={{ animationDuration: "5.2s" }} opacity={reacting ? 0.82 : 1}>
        {/* hood and cloak, fading to transparency at the hem */}
        <path
          d="M110 44
             C 76 44 60 74 58 106
             C 56 140 46 168 34 190
             L 52 182 L 60 202 L 74 188 L 86 208 L 100 192 L 110 212
             L 120 192 L 134 208 L 146 188 L 160 202 L 168 182 L 186 190
             C 174 168 164 140 162 106
             C 160 74 144 44 110 44 Z"
          fill="url(#xr-shroud)"
        />
        {/* hood opening — dark, with pale dreaming eyes */}
        <ellipse cx="110" cy="88" rx="26" ry="24" fill="#0d1420" opacity="0.9" />
        <ellipse cx="100" cy="86" rx="6" ry="8" fill="url(#xr-eye)" className="boss-pulse" />
        <ellipse cx="120" cy="86" rx="6" ry="8" fill="url(#xr-eye)" className="boss-pulse" />
        {/* trailing sleeve wisps */}
        <g stroke="#c8d8f0" strokeWidth="6" fill="none" strokeLinecap="round" opacity="0.55" className="boss-sway" style={{ transformOrigin: "66px 120px" }}>
          <path d="M64 118 Q 52 148 56 172" />
        </g>
        <g stroke="#c8d8f0" strokeWidth="6" fill="none" strokeLinecap="round" opacity="0.55" className="boss-sway" style={{ transformOrigin: "154px 120px" }}>
          <path d="M156 118 Q 168 148 164 172" />
        </g>
      </g>
    </svg>
  );
}
