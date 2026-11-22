"use client";

import type { BossProps } from "@/components/bosses/registry";

/**
 * Siblings — void-born encounter (not a named boss). Original stylized
 * interpretation (no game assets): three small shades of wispy black void
 * wearing pale vessel-mask faces, drifting with a slight flicker. When
 * reacting they rise, their eyes catch the light, and the dark around them
 * breathes. Reference: hollowknight.wiki/w/Siblings and
 * hollowknight.wiki/w/The_Abyss_(Hollow_Knight) (CC BY-SA, paraphrased).
 */
export default function Siblings({ reacting }: BossProps) {
  const mask = "#dfe8ee";
  const eyeIdle = "#10141c";
  return (
    <svg
      width="250"
      height="216"
      viewBox="0 0 250 216"
      aria-hidden
      className={reacting ? "boss-bob" : "boss-sway"}
      style={{
        filter: reacting
          ? "drop-shadow(0 4px 22px rgba(232,244,255,0.22))"
          : "drop-shadow(0 4px 22px rgba(232,244,255,0.09))",
      }}
    >
      <defs>
        <radialGradient id="sib-aura" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#e8f4ff" stopOpacity={reacting ? 0.16 : 0.08} />
          <stop offset="1" stopColor="#e8f4ff" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="sib-body" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#141826" />
          <stop offset="1" stopColor="#04050a" />
        </linearGradient>
      </defs>

      {/* the dark breathing around them */}
      <ellipse cx="125" cy="108" rx="118" ry="98" fill="url(#sib-aura)" className="boss-pulse" />

      {/* eldest sibling — center, tallest */}
      <g
        className="boss-pulse"
        style={{
          animationDelay: "0s",
          transform: reacting ? "translateY(-7px)" : "none",
          transition: "transform 0.6s var(--ease-out)",
        }}
      >
        {/* wispy body, trailing into the dark below */}
        <path
          d="M125 88
             C 106 92 96 108 94 128
             C 92 148 84 162 72 178
             L 88 170 L 96 188 L 106 174 L 118 194 L 125 180 L 133 196 L 143 176 L 153 188 L 161 170 L 178 178
             C 166 162 158 148 156 128
             C 154 108 144 92 125 88 Z"
          fill="url(#sib-body)"
        />
        {/* pale vessel-mask face with two short horns */}
        <path d="M106 68 C 100 56 92 48 80 44 C 84 56 90 66 100 72 Z" fill={mask} />
        <path d="M144 68 C 150 56 158 48 170 44 C 166 56 160 66 150 72 Z" fill={mask} />
        <path d="M125 58 C 112 58 104 68 103 82 C 102 94 110 104 125 104 C 140 104 148 94 147 82 C 146 68 138 58 125 58 Z" fill={mask} />
        {/* hollow eyes — they catch the beam when startled */}
        <ellipse cx="115" cy="82" rx="4.6" ry="7.2" fill={reacting ? "#eef6ff" : eyeIdle} />
        <ellipse cx="135" cy="82" rx="4.6" ry="7.2" fill={reacting ? "#eef6ff" : eyeIdle} />
        {reacting && (
          <g fill="#eef6ff" opacity="0.5" className="boss-pulse">
            <circle cx="115" cy="82" r="7.5" />
            <circle cx="135" cy="82" r="7.5" />
          </g>
        )}
      </g>

      {/* second sibling — left, mid drift */}
      <g
        className="boss-pulse"
        style={{
          animationDelay: "1.3s",
          transform: reacting ? "translate(-6px, -11px)" : "none",
          transition: "transform 0.6s var(--ease-out)",
        }}
      >
        <path
          d="M70 116
             C 56 120 48 132 47 146
             C 46 162 40 172 32 184
             L 43 178 L 50 192 L 58 180 L 68 196 L 74 184 L 82 194 L 90 178 L 97 186 L 103 172 L 110 180
             C 101 168 95 156 94 144
             C 93 130 85 119 70 116 Z"
          fill="url(#sib-body)"
          opacity="0.92"
        />
        <path d="M58 100 C 53 91 47 85 39 82 C 42 91 46 98 53 103 Z" fill={mask} />
        <path d="M84 100 C 89 91 95 85 103 82 C 100 91 96 98 89 103 Z" fill={mask} />
        <path d="M71 93 C 61 93 55 101 54 111 C 53 121 59 129 71 129 C 83 129 89 121 88 111 C 87 101 81 93 71 93 Z" fill={mask} />
        <ellipse cx="64" cy="111" rx="3.6" ry="5.6" fill={reacting ? "#eef6ff" : eyeIdle} />
        <ellipse cx="78" cy="111" rx="3.6" ry="5.6" fill={reacting ? "#eef6ff" : eyeIdle} />
        {reacting && (
          <g fill="#eef6ff" opacity="0.5" className="boss-pulse">
            <circle cx="64" cy="111" r="6" />
            <circle cx="78" cy="111" r="6" />
          </g>
        )}
      </g>

      {/* third sibling — right, smallest, half-flickered */}
      <g
        className="boss-pulse"
        style={{
          animationDelay: "2.2s",
          transform: reacting ? "translate(6px, -13px)" : "none",
          transition: "transform 0.6s var(--ease-out)",
        }}
      >
        <path
          d="M184 124
             C 172 128 165 139 164 151
             C 163 165 158 174 151 185
             L 160 180 L 166 192 L 173 181 L 182 195 L 188 184 L 195 193 L 202 179 L 208 186 L 213 173
             C 205 163 200 153 199 143
             C 198 131 194 127 184 124 Z"
          fill="url(#sib-body)"
          opacity="0.82"
        />
        <path d="M174 110 C 170 102 165 97 158 94 C 161 102 164 108 170 112 Z" fill={mask} />
        <path d="M196 110 C 200 102 205 97 212 94 C 209 102 206 108 200 112 Z" fill={mask} />
        <path d="M185 103 C 176 103 171 110 170 119 C 169 128 174 135 185 135 C 196 135 201 128 200 119 C 199 110 194 103 185 103 Z" fill={mask} />
        <ellipse cx="179" cy="119" rx="3.2" ry="5" fill={reacting ? "#eef6ff" : eyeIdle} />
        <ellipse cx="191" cy="119" rx="3.2" ry="5" fill={reacting ? "#eef6ff" : eyeIdle} />
        {reacting && (
          <g fill="#eef6ff" opacity="0.5" className="boss-pulse">
            <circle cx="179" cy="119" r="5.5" />
            <circle cx="191" cy="119" r="5.5" />
          </g>
        )}
      </g>

      {/* void flecks settling beneath them */}
      <g fill="#1a2030" className="boss-pulse" style={{ animationDelay: "0.8s" }}>
        <ellipse cx="125" cy="200" rx="26" ry="4" opacity="0.5" />
        <ellipse cx="72" cy="200" rx="18" ry="3" opacity="0.4" />
        <ellipse cx="184" cy="199" rx="15" ry="2.6" opacity="0.35" />
      </g>
    </svg>
  );
}
