"use client";

import type { BossProps } from "@/components/bosses/registry";

/**
 * Elder Baldur — original stylized interpretation (no game assets).
 * An armored, snail-like guardian: a dome of rolled stone plates over a soft
 * body, a small face at the front, a wide creeping foot. It blocks the road by
 * simply being in the way. Reference: hollowknight.wiki/w/Elder_Baldur
 * (CC BY-SA, paraphrased) — no game art reproduced.
 */
export default function ElderBaldur({ reacting }: BossProps) {
  return (
    <svg
      width="230"
      height="200"
      viewBox="0 0 230 200"
      aria-hidden
      className={reacting ? "boss-sway" : "boss-bob"}
      style={{
        filter: reacting
          ? "drop-shadow(0 6px 24px rgba(158,196,212,0.3))"
          : "drop-shadow(0 6px 24px rgba(158,196,212,0.16))",
      }}
    >
      <defs>
        <radialGradient id="eb-aura" cx="0.5" cy="0.5" r="0.55">
          <stop offset="0" stopColor="#9ec4d4" stopOpacity="0.2" />
          <stop offset="1" stopColor="#9ec4d4" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="eb-shell" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#5d6c7c" />
          <stop offset="1" stopColor="#39434f" />
        </linearGradient>
      </defs>
      <ellipse cx="112" cy="112" rx="102" ry="82" fill="url(#eb-aura)" />

      {/* the whole creature compresses inward when provoked */}
      <g
        style={{
          transform: reacting ? "scale(0.93) translateY(7px)" : "none",
          transformOrigin: "114px 140px",
          transition: "transform 0.5s var(--ease-out)",
        }}
      >
        {/* creeping foot */}
        <ellipse cx="114" cy="166" rx="80" ry="17" fill="#1b222c" />
        {/* soft body under the shell */}
        <ellipse cx="114" cy="126" rx="86" ry="52" fill="#333d4a" />
        {/* rolled shell dome */}
        <path d="M114 40 Q30 50 26 116 Q66 132 114 132 Q162 132 202 116 Q198 50 114 40 Z" fill="url(#eb-shell)" stroke="#232b35" strokeWidth="3" />
        {/* plate seams */}
        <g stroke="#2a333e" strokeWidth="3" fill="none">
          <path d="M64 60 Q58 88 64 116" />
          <path d="M114 44 L114 130" />
          <path d="M164 60 Q170 88 164 116" />
          <path d="M36 96 Q114 108 192 96" />
        </g>
        {/* rim scutes */}
        <g fill="#4d5a68">
          <ellipse cx="44" cy="122" rx="13" ry="9" />
          <ellipse cx="72" cy="130" rx="14" ry="9" />
          <ellipse cx="102" cy="133" rx="14" ry="9" />
          <ellipse cx="132" cy="132" rx="14" ry="9" />
          <ellipse cx="162" cy="126" rx="14" ry="9" />
          <ellipse cx="188" cy="116" rx="12" ry="9" />
        </g>
        {/* face at the front */}
        <ellipse cx="42" cy="128" rx="26" ry="21" fill="#4a5462" />
        <ellipse cx="42" cy="142" rx="20" ry="8" fill="#2b333e" />
        <g>
          <ellipse cx="34" cy="122" rx="4" ry={reacting ? 2 : 4.5} fill={reacting ? "#9ec4d4" : "#10141a"} />
          <ellipse cx="52" cy="122" rx="4" ry={reacting ? 2 : 4.5} fill={reacting ? "#9ec4d4" : "#10141a"} />
        </g>
        <path d="M38 136 Q44 139 50 136" stroke="#10141a" strokeWidth="2" fill="none" strokeLinecap="round" />
      </g>

      {/* the shell rim flares while it curls */}
      {reacting && (
        <path d="M30 118 Q114 140 198 118" stroke="#9ec4d4" strokeOpacity="0.4" strokeWidth="4" fill="none" className="boss-pulse" />
      )}
    </svg>
  );
}
