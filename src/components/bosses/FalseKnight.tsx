"use client";

import type { BossProps } from "@/components/bosses/registry";

/**
 * False Knight — original stylized interpretation (no game assets).
 * A small maggot peeking through the eye-slit of a stolen, oversized suit of
 * armor, hauling a mace far too large for it. Reference:
 * hollowknight.wiki/w/False_Knight (CC BY-SA, paraphrased) — no game art
 * reproduced.
 */
export default function FalseKnight({ reacting }: BossProps) {
  return (
    <svg
      width="250"
      height="272"
      viewBox="0 0 250 272"
      aria-hidden
      className={reacting ? "boss-bob" : "boss-sway"}
      style={{
        filter: reacting
          ? "drop-shadow(0 6px 26px rgba(127,168,201,0.3))"
          : "drop-shadow(0 6px 26px rgba(127,168,201,0.16))",
      }}
    >
      <defs>
        <radialGradient id="fk-aura" cx="0.5" cy="0.46" r="0.55">
          <stop offset="0" stopColor="#7fa8c9" stopOpacity="0.2" />
          <stop offset="1" stopColor="#7fa8c9" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="fk-armor" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#46525f" />
          <stop offset="1" stopColor="#2a323e" />
        </linearGradient>
        <linearGradient id="fk-helm" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#525f6d" />
          <stop offset="1" stopColor="#39434f" />
        </linearGradient>
      </defs>
      <ellipse cx="122" cy="140" rx="108" ry="120" fill="url(#fk-aura)" />

      {/* the stolen mace — lifts on reaction */}
      <g
        style={{
          transform: reacting ? "rotate(-16deg)" : "none",
          transformOrigin: "150px 152px",
          transition: "transform 0.55s var(--ease-out)",
        }}
      >
        <path d="M150 152 L212 58" stroke="#1e2530" strokeWidth="9" strokeLinecap="round" />
        <path d="M150 152 L212 58" stroke="#3a4552" strokeWidth="4" strokeLinecap="round" />
        <circle cx="216" cy="48" r="27" fill="#39434f" stroke="#1e2530" strokeWidth="3" />
        <g fill="#1e2530">
          <path d="M216 16 L222 30 L210 30 Z" />
          <path d="M246 40 L236 48 L242 56 Z" />
          <path d="M240 74 L230 64 L242 60 Z" />
          <path d="M192 74 L202 64 L190 60 Z" />
          <path d="M186 40 L196 48 L190 56 Z" />
        </g>
        <circle cx="210" cy="44" r="3.4" fill="#525f6d" />
        <circle cx="224" cy="56" r="3.4" fill="#525f6d" />
        <circle cx="206" cy="58" r="3.4" fill="#525f6d" />
      </g>

      {/* the borrowed armor — shakes on reaction */}
      <g
        style={{
          transform: reacting ? "rotate(-2deg) translateY(-2px)" : "none",
          transformOrigin: "122px 200px",
          transition: "transform 0.5s var(--ease-out)",
        }}
      >
        {/* stubby armored legs */}
        <path d="M96 224 L96 254 Q96 262 106 262 L118 262 L118 224 Z" fill="#242c37" />
        <path d="M132 224 L132 262 L144 262 Q154 262 154 254 L154 224 Z" fill="#242c37" />
        <ellipse cx="110" cy="262" rx="18" ry="7" fill="#1a212b" />
        <ellipse cx="140" cy="262" rx="18" ry="7" fill="#1a212b" />
        {/* oversized torso plate */}
        <path d="M122 88 Q66 92 56 142 Q48 192 70 220 Q100 240 148 236 Q190 228 194 184 Q198 128 168 100 Q148 84 122 88 Z" fill="url(#fk-armor)" stroke="#1e2530" strokeWidth="3" />
        {/* pauldrons */}
        <ellipse cx="70" cy="122" rx="30" ry="24" fill="#46525f" stroke="#1e2530" strokeWidth="3" />
        <ellipse cx="174" cy="122" rx="30" ry="24" fill="#46525f" stroke="#1e2530" strokeWidth="3" />
        {/* rivets */}
        <g fill="#525f6d">
          <circle cx="104" cy="160" r="3.4" />
          <circle cx="140" cy="160" r="3.4" />
          <circle cx="122" cy="186" r="3.4" />
          <circle cx="90" cy="196" r="3.4" />
          <circle cx="154" cy="196" r="3.4" />
        </g>
        {/* gauntlet gripping the haft */}
        <circle cx="150" cy="152" r="14" fill="#46525f" stroke="#1e2530" strokeWidth="3" />
        {/* the great helm with its eye-slit */}
        <path d="M122 26 Q78 30 70 76 Q70 106 104 112 L140 112 Q174 106 174 76 Q166 30 122 26 Z" fill="url(#fk-helm)" stroke="#1e2530" strokeWidth="3" />
        <path d="M122 26 Q104 34 100 54" stroke="#5d6a78" strokeWidth="3" fill="none" opacity="0.7" />
        {/* the maggot peeking through — recoils when provoked */}
        <g style={{ transform: reacting ? "translateY(4px)" : "none", transition: "transform 0.4s var(--ease-out)" }}>
          <rect x="88" y="72" width="68" height="14" rx="7" fill="#0c1016" />
          <circle cx="106" cy="79" r="6" fill="#e6dcc0" />
          <circle cx="120" cy="80" r="6.6" fill="#e6dcc0" />
          <circle cx="134" cy="79" r="6" fill="#e6dcc0" />
          <ellipse cx="114" cy="77" rx="1.8" ry="2.2" fill={reacting ? "#7fa8c9" : "#14181f"} />
          <ellipse cx="127" cy="77" rx="1.8" ry="2.2" fill={reacting ? "#7fa8c9" : "#14181f"} />
        </g>
      </g>
    </svg>
  );
}
