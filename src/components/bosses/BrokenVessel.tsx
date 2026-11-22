"use client";

import type { BossProps } from "@/components/bosses/registry";

/**
 * Broken Vessel — original stylized interpretation (no game assets).
 * A cracked white vessel shell with horns, orange infection cracks glowing,
 * hanging in a limp, slumped posture. Composition notes after
 * hollowknight.wiki/w/Broken_Vessel (CC BY-SA, paraphrased) — no game art.
 */
export default function BrokenVessel({ reacting }: BossProps) {
  const crackPath = "M66 46 L86 62 L82 78 L96 92";
  return (
    <svg
      width="188"
      height="238"
      viewBox="0 0 190 240"
      aria-hidden
      className={reacting ? "boss-bob" : "boss-sway"}
      style={{
        filter: reacting
          ? "drop-shadow(0 6px 26px rgba(255,138,60,0.3))"
          : "drop-shadow(0 6px 26px rgba(255,138,60,0.16))",
      }}
    >
      <defs>
        <radialGradient id="bv-glow" cx="0.5" cy="0.45" r="0.55">
          <stop offset="0" stopColor="#ff8a3c" stopOpacity="0.35" />
          <stop offset="1" stopColor="#ff8a3c" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="bv-shell" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f4f1e8" />
          <stop offset="1" stopColor="#d8d4c6" />
        </linearGradient>
      </defs>

      {/* infection thread it dropped from */}
      <path d="M95 0 L95 18" stroke="#ff8a3c" strokeWidth="1.5" opacity="0.25" />

      {/* aura */}
      <ellipse cx="95" cy="120" rx="82" ry="96" fill="url(#bv-glow)" className="boss-pulse" />
      {reacting && <ellipse cx="95" cy="110" rx="52" ry="64" fill="url(#bv-glow)" />}

      {/* limp arms — hanging, or lifting slightly when reacting */}
      <g
        stroke="#0d0d12"
        strokeWidth="13"
        strokeLinecap="round"
        fill="none"
        style={{ transition: "all 0.4s var(--ease-out)" }}
      >
        {reacting ? (
          <>
            <path d="M62 108 C 48 126 44 150 50 172" />
            <path d="M128 108 C 142 126 146 150 140 172" />
          </>
        ) : (
          <>
            <path d="M62 108 C 52 130 50 158 54 184" />
            <path d="M128 108 C 138 130 140 158 136 184" />
          </>
        )}
      </g>

      {/* slumped torso */}
      <path
        d="M95 92 C 70 92 58 108 58 132 C 58 158 72 172 95 172 C 118 172 132 158 132 132 C 132 108 120 92 95 92 Z"
        fill="#0d0d12"
      />

      {/* dangling legs */}
      <g stroke="#0d0d12" strokeWidth="11" strokeLinecap="round" fill="none">
        <path d="M82 172 C 80 190 82 206 78 220" />
        <path d="M108 172 C 110 190 108 206 112 220" />
      </g>

      {/* infection cracks glowing on the shell */}
      <g stroke="#ff8a3c" strokeLinecap="round" fill="none" className="boss-pulse">
        <path d="M84 120 L90 132 L86 144" strokeWidth="2" opacity={reacting ? 0.95 : 0.7} />
        <path d="M104 116 L100 128" strokeWidth="2" opacity={reacting ? 0.85 : 0.55} />
        {reacting && <path d="M74 132 L80 142 L76 152" strokeWidth="2" opacity="0.9" />}
      </g>

      {/* head — lurching tilt, straightening slightly when reacting */}
      <g
        style={{
          transform: reacting ? "rotate(4deg) translateY(-4px)" : "rotate(-7deg) translateY(2px)",
          transformOrigin: "95px 100px",
          transition: "transform 0.6s var(--ease-out)",
        }}
      >
        {/* horns — the right one broken short */}
        <path d="M72 44 C 62 28 48 16 30 12 C 36 30 46 44 62 56 Z" fill="url(#bv-shell)" />
        <path d="M118 44 C 126 30 138 20 152 16 C 148 26 146 32 140 38 C 142 40 138 46 132 48 C 126 50 122 48 118 52 Z" fill="url(#bv-shell)" />
        {/* the cracked white shell */}
        <path
          d="M95 30 C 72 30 62 48 62 68 C 62 88 76 100 95 100 C 114 100 128 88 128 68 C 128 48 118 30 95 30 Z"
          fill="url(#bv-shell)"
        />
        {/* dark cracks over the shell */}
        <path d={crackPath} stroke="#2a2a30" strokeWidth="2.5" fill="none" strokeLinecap="round" />
        <path d="M108 40 L114 54" stroke="#2a2a30" strokeWidth="2" fill="none" strokeLinecap="round" />
        {/* the same cracks, lit from inside */}
        <path
          d={crackPath}
          stroke="#ff8a3c"
          strokeWidth="1.4"
          fill="none"
          strokeLinecap="round"
          opacity={reacting ? 0.95 : 0.55}
          className="boss-pulse"
        />
        {/* hollow eyes */}
        <ellipse cx="82" cy="66" rx="7" ry="10" fill="#0a0a0e" />
        <ellipse cx="108" cy="66" rx="7" ry="10" fill="#0a0a0e" />
        {reacting && (
          <g fill="#ff8a3c" opacity="0.8" className="boss-pulse">
            <circle cx="82" cy="66" r="3" />
            <circle cx="108" cy="66" r="3" />
          </g>
        )}
      </g>

      {/* infection wisps rising off the cracks */}
      <g stroke="#ff8a3c" strokeWidth="2.5" fill="none" strokeLinecap="round" className="boss-pulse">
        <path d="M95 88 C 90 74 98 66 92 54" opacity={reacting ? 0.7 : 0.45} />
        <path d="M108 92 C 112 80 106 70 112 58" opacity={reacting ? 0.5 : 0.3} />
        {reacting && <path d="M84 92 C 80 82 86 74 82 66" opacity="0.5" />}
      </g>
    </svg>
  );
}
