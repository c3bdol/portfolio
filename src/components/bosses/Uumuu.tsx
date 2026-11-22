"use client";

/**
 * Uumuu — original stylized interpretation (no game assets).
 * A huge translucent membrane bell shepherding a small squid-like scholar,
 * attended by lesser jellies that drift in slow orbit. Reacting: the membrane
 * brightens, the scholar turns, and the small jellies close in.
 * Notes after hollowknight.wiki/w/Uumuu (CC BY-SA, paraphrased).
 */
export default function Uumuu({ reacting }: { reacting: boolean }) {
  return (
    <svg
      width="270"
      height="300"
      viewBox="0 0 270 300"
      aria-hidden
      className={reacting ? "boss-bob" : "boss-sway"}
      style={{ filter: "drop-shadow(0 8px 30px rgba(168,216,240,0.3))" }}
    >
      <defs>
        <radialGradient id="uumuu-aura" cx="0.5" cy="0.42" r="0.55">
          <stop offset="0" stopColor="#a8d8f0" stopOpacity={reacting ? 0.5 : 0.28} />
          <stop offset="1" stopColor="#a8d8f0" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="uumuu-membrane" cx="0.5" cy="0.3" r="0.75">
          <stop offset="0" stopColor="#eaf8ff" stopOpacity="0.5" />
          <stop offset="0.55" stopColor="#a8d8f0" stopOpacity="0.28" />
          <stop offset="1" stopColor="#7fb4d4" stopOpacity="0.14" />
        </radialGradient>
        <radialGradient id="uumuu-core" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor={reacting ? "#d8eeff" : "#9fd0ea"} stopOpacity="0.85" />
          <stop offset="1" stopColor="#9fd0ea" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* aura */}
      <ellipse cx="135" cy="130" rx="120" ry="118" fill="url(#uumuu-aura)" className="boss-pulse" />
      {/* faint orbit ring */}
      <ellipse cx="135" cy="128" rx="112" ry="104" fill="none" stroke="#cfe8fa" strokeOpacity="0.18" strokeDasharray="4 12" />

      {/* membrane bell */}
      <g style={{ transition: "opacity 0.6s" }} opacity={reacting ? 1 : 0.85}>
        <path
          d="M135 18 C 82 18 48 60 44 112 C 42 140 52 164 72 180
             Q 86 192 100 180 Q 114 192 128 180 Q 142 192 156 180 Q 170 192 184 180
             C 204 164 228 140 226 112 C 222 60 188 18 135 18 Z"
          fill="url(#uumuu-membrane)"
          stroke="#cfe8fa"
          strokeOpacity="0.7"
          strokeWidth="2"
        />
        <path
          d="M135 42 C 100 42 76 74 74 112 C 73 130 80 146 92 156
             L 98 148 L 106 158 L 114 150 L 122 160 L 135 152 L 148 160 L 156 150 L 164 158 L 172 148 L 178 156
             C 190 146 197 130 196 112 C 194 74 170 42 135 42 Z"
          fill="#dff2ff"
          opacity="0.22"
          className="boss-pulse"
        />
        {/* rim highlight */}
        <path d="M52 96 C 58 62 88 32 130 28" fill="none" stroke="#f0faff" strokeOpacity="0.6" strokeWidth="3" strokeLinecap="round" />
      </g>

      {/* trailing tendrils */}
      <g stroke="#bfe2f4" strokeWidth="4" fill="none" strokeLinecap="round" opacity="0.6" className="boss-sway" style={{ transformOrigin: "135px 180px" }}>
        <path d="M92 178 q-8 34 4 62 q8 22 -2 40" />
        <path d="M135 184 q4 40 -4 70 q-6 24 6 44" />
        <path d="M178 178 q10 32 0 60 q-8 22 4 38" />
      </g>

      {/* the squid scholar inside */}
      <g
        style={{
          transform: reacting ? "rotate(9deg)" : "rotate(0deg)",
          transformOrigin: "135px 120px",
          transition: "transform 0.7s var(--ease-out, ease-out)",
        }}
      >
        <circle cx="135" cy="116" r="34" fill="url(#uumuu-core)" />
        <ellipse cx="135" cy="102" rx="20" ry="24" fill="#e8f6ff" opacity="0.92" />
        <path d="M115 120 q20 12 40 0 l0 7 q-20 12 -40 0 Z" fill="#bfe0f2" opacity="0.9" />
        <ellipse cx="127" cy="106" rx="3.4" ry="4.6" fill={reacting ? "#2c7ba8" : "#22323c"} />
        <ellipse cx="143" cy="106" rx="3.4" ry="4.6" fill={reacting ? "#2c7ba8" : "#22323c"} />
        <g stroke="#cfe6f6" strokeWidth="3.4" fill="none" strokeLinecap="round" className={reacting ? "boss-sway" : undefined}>
          <path d="M124 130 q-6 18 2 32" />
          <path d="M135 132 q2 20 -4 34" />
          <path d="M146 130 q8 16 2 30" />
        </g>
      </g>

      {/* orbiting small jellies */}
      <g className="boss-bob" style={{ animationDelay: "-1.2s", animationDuration: "5s" }} opacity={reacting ? 0.95 : 0.7}>
        <path d="M40 206 q14 -13 28 0 q4 5 2 11 l-32 0 q-2 -6 2 -11 Z" fill="#d6ecfa" />
        <path d="M48 219 q-3 10 1 18 M60 220 q3 9 -1 16" stroke="#d6ecfa" strokeWidth="2.4" fill="none" strokeLinecap="round" />
      </g>
      <g className="boss-bob" style={{ animationDelay: "-3.1s", animationDuration: "5.8s" }} opacity={reacting ? 0.95 : 0.65}>
        <path d="M214 140 q12 -11 24 0 q4 5 2 10 l-28 0 q-2 -5 2 -10 Z" fill="#d6ecfa" />
        <path d="M222 151 q-3 9 1 16 M232 152 q3 8 -1 14" stroke="#d6ecfa" strokeWidth="2.2" fill="none" strokeLinecap="round" />
      </g>
      <g className="boss-bob" style={{ animationDelay: "-4.4s", animationDuration: "5.4s" }} opacity={reacting ? 0.95 : 0.7}>
        <path d="M74 258 q12 -11 24 0 q4 5 2 10 l-28 0 q-2 -5 2 -10 Z" fill="#d6ecfa" />
        <path d="M82 269 q-3 8 1 14 M92 270 q3 7 -1 12" stroke="#d6ecfa" strokeWidth="2.2" fill="none" strokeLinecap="round" />
      </g>
    </svg>
  );
}
