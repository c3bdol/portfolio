"use client";

/**
 * Crystal Guardian — original stylized interpretation (no game assets).
 * A mine overseer fused with the crystal he was hired to cut: cyan crystal
 * plating over a miner's frame, pick at rest on the shoulder, a lantern still
 * lit, and the parachute shard of crystal that lowers him into the claim.
 * Reacting: the pick rises, the visor flares, the shard hums brighter.
 * Notes after hollowknight.wiki/w/Crystal_Guardian (CC BY-SA, paraphrased).
 */
export default function CrystalGuardian({ reacting }: { reacting: boolean }) {
  return (
    <svg
      width="210"
      height="270"
      viewBox="0 0 220 280"
      aria-hidden
      className={reacting ? "boss-bob" : "boss-sway"}
      style={{ filter: "drop-shadow(0 8px 26px rgba(90,200,216,0.28))" }}
    >
      <defs>
        <radialGradient id="cg-aura" cx="0.5" cy="0.45" r="0.55">
          <stop offset="0" stopColor="#59c8d8" stopOpacity={reacting ? 0.42 : 0.22} />
          <stop offset="1" stopColor="#59c8d8" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="cg-plate" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#aef0f8" />
          <stop offset="0.55" stopColor="#59c8d8" />
          <stop offset="1" stopColor="#2b7f95" />
        </linearGradient>
        <radialGradient id="cg-visor" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor={reacting ? "#e0fbff" : "#8ae8f4"} stopOpacity="0.9" />
          <stop offset="1" stopColor="#59c8d8" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="cg-shard" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#e0fbff" />
          <stop offset="1" stopColor="#3ba2b8" />
        </linearGradient>
      </defs>

      {/* aura */}
      <ellipse cx="110" cy="150" rx="95" ry="105" fill="url(#cg-aura)" className="boss-pulse" />

      {/* parachute shard — lowers the guardian into the claim */}
      <g
        style={{
          transform: reacting ? "translateY(-6px)" : "translateY(0px)",
          transition: "transform 0.7s var(--ease-out, ease-out)",
        }}
      >
        <g className="boss-bob" style={{ animationDuration: "6s" }}>
          <path d="M110 8 L124 30 L110 52 L96 30 Z" fill="url(#cg-shard)" stroke="#bff2f8" strokeWidth="1.5" />
          <path d="M110 8 L110 52" stroke="#e0fbff" strokeWidth="1.2" opacity="0.7" />
          <path d="M100 46 L88 92 M110 52 L110 96 M120 46 L132 92" stroke="#9adbe6" strokeWidth="1.6" opacity="0.65" fill="none" />
        </g>
      </g>

      {/* pick arm — rest across the shoulder; raised when reacting */}
      <g
        style={{
          transform: reacting ? "rotate(-16deg)" : "rotate(0deg)",
          transformOrigin: "86px 148px",
          transition: "transform 0.6s var(--ease-out, ease-out)",
        }}
      >
        <path d="M96 142 L52 88" stroke="#6b5136" strokeWidth="8" strokeLinecap="round" />
        <path d="M50 90 Q30 62 46 38 Q52 62 74 78 Z" fill="#8a99a8" />
        <path
          d="M46 40 Q44 30 52 24"
          stroke={reacting ? "#e0fbff" : "#8ae8f4"}
          strokeWidth="3"
          fill="none"
          strokeLinecap="round"
          className="boss-pulse"
        />
        <path d="M92 146 L64 118" stroke="#182430" strokeWidth="10" strokeLinecap="round" />
      </g>

      {/* body — stocky miner under crystal plate */}
      <g>
        <path d="M92 196 L88 238 L104 238 L106 198 Z" fill="#121c26" />
        <path d="M116 198 L118 238 L134 238 L130 196 Z" fill="#121c26" />
        <path d="M82 236 L108 236 L108 246 L80 246 Z" fill="#0d151d" />
        <path d="M114 236 L140 236 L142 246 L114 246 Z" fill="#0d151d" />
        <path d="M78 138 Q78 122 96 118 L124 118 Q142 122 142 138 L146 196 Q124 206 96 206 L76 196 Z" fill="#182430" />
        {/* crystal chest plates */}
        <path d="M96 126 L110 118 L124 128 L118 152 L102 154 Z" fill="url(#cg-plate)" opacity="0.92" />
        <path d="M86 148 L100 156 L96 176 L82 170 Z" fill="url(#cg-plate)" opacity="0.8" />
        <path d="M124 152 L138 146 L140 168 L126 174 Z" fill="url(#cg-plate)" opacity="0.8" />
        <path d="M110 128 L114 142" stroke="#e0fbff" strokeWidth="1.6" opacity="0.8" />
      </g>

      {/* shoulder pauldrons */}
      <g>
        <path d="M74 128 L84 112 L98 122 L94 140 L78 142 Z" fill="url(#cg-plate)" opacity="0.85" />
        <path d="M126 122 L138 110 L148 126 L144 142 L130 142 Z" fill="url(#cg-plate)" opacity="0.85" />
      </g>

      {/* lantern arm — the overseer's lamp still lit */}
      <g>
        <path d="M136 142 L162 158" stroke="#182430" strokeWidth="10" strokeLinecap="round" />
        <path d="M162 158 L162 176" stroke="#3a4a58" strokeWidth="3" />
        <rect x="152" y="176" width="20" height="24" rx="4" fill="#0f1822" stroke="#3a4a58" strokeWidth="2" />
        <circle cx="162" cy="188" r="7" fill={reacting ? "#ffe9b0" : "#ffd98a"} className="boss-pulse" />
        <circle cx="162" cy="188" r="14" fill="#ffd98a" opacity="0.16" />
      </g>

      {/* head — helm with crystal growths */}
      <g>
        <ellipse cx="110" cy="100" rx="30" ry="25" fill="#131e28" />
        <path d="M96 82 L102 62 L110 80 Z" fill="url(#cg-plate)" />
        <path d="M110 80 L120 58 L128 82 Z" fill="url(#cg-plate)" opacity="0.95" className="boss-pulse" />
        <path d="M128 84 L136 70 L140 88 Z" fill="#2b7f95" />
        <path d="M86 96 L134 96 L134 108 Q110 114 86 108 Z" fill="#0a121b" />
        <ellipse cx="99" cy="102" rx="6" ry="5" fill={reacting ? "#e0fbff" : "#8ae8f4"} className="boss-pulse" />
        <ellipse cx="122" cy="102" rx="6" ry="5" fill={reacting ? "#e0fbff" : "#8ae8f4"} className="boss-pulse" />
        <ellipse cx="110" cy="102" rx="26" ry="10" fill="url(#cg-visor)" opacity={reacting ? 0.5 : 0.25} />
      </g>

      {/* ground shadow */}
      <ellipse cx="110" cy="258" rx="52" ry="8" fill="#052028" opacity="0.4" />
    </svg>
  );
}
