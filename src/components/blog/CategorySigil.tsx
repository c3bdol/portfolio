"use client";

/**
 * Original per-category archive sigils for the pull-out plates — each drawn
 * from the region that owns that content domain in the world (Web Security →
 * Crossroads arch, API Security → Fog Canyon orb, Tooling → Crystal Peak).
 * Crisp vector geometry, region palettes, no game assets.
 */
const SIGILS: Record<string, { accent: string; deep: string; label: string }> = {
  "Web Security": { accent: "#7fa8c9", deep: "#4a5568", label: "CROSSROADS PLATE" },
  "API Security": { accent: "#a8d8f0", deep: "#7fa8c9", label: "FOG CANYON PLATE" },
  "Tooling": { accent: "#8ae8f4", deep: "#59c8d8", label: "CRYSTAL PLATE" },
};

const DEFAULT_SIGIL = { accent: "#cfe3f5", deep: "#8a9bb0", label: "DIRTMOUTH PLATE" };

export function sigilFor(category: string) {
  return SIGILS[category] ?? DEFAULT_SIGIL;
}

export default function CategorySigil({ category }: { category: string }) {
  const { accent, deep, label } = sigilFor(category);
  return (
    <svg viewBox="0 0 200 120" className="h-full w-full" aria-hidden>
      {/* Web Security — Crossroads arch with hanging lamp */}
      {category === "Web Security" && (
        <g>
          <path d="M40 96 L40 52 Q40 30 70 30 L130 30 Q160 30 160 52 L160 96" fill="none" stroke={deep} strokeWidth="7" strokeLinecap="round" />
          <path d="M60 96 L60 58 Q60 44 78 44 L122 44 Q140 44 140 58 L140 96" fill="none" stroke={deep} strokeWidth="3.5" opacity="0.7" />
          <path d="M100 44 L100 60" stroke={accent} strokeWidth="2" />
          <circle cx="100" cy="66" r="6" fill={accent} />
          <circle cx="100" cy="66" r="11" fill={accent} opacity="0.22" />
        </g>
      )}
      {/* API Security — Fog Canyon orb with inner watcher */}
      {category === "API Security" && (
        <g>
          <circle cx="100" cy="56" r="30" fill={accent} opacity="0.14" />
          <circle cx="100" cy="56" r="26" fill="none" stroke={accent} strokeWidth="2.5" opacity="0.8" />
          <circle cx="92" cy="52" r="3.4" fill={accent} />
          <circle cx="108" cy="52" r="3.4" fill={accent} />
          <path d="M84 72 Q92 82 100 80 Q108 82 116 72" fill="none" stroke={accent} strokeWidth="2.4" strokeLinecap="round" />
          <path d="M88 84 Q94 94 90 102 M112 84 Q106 94 110 102" fill="none" stroke={accent} strokeWidth="2" strokeLinecap="round" opacity="0.7" />
        </g>
      )}
      {/* Tooling — Crystal Peak shard cluster */}
      {category === "Tooling" && (
        <g>
          <path d="M70 96 L84 44 L98 96 Z" fill={deep} opacity="0.85" />
          <path d="M96 96 L112 32 L128 96 Z" fill={accent} opacity="0.75" />
          <path d="M124 96 L136 58 L148 96 Z" fill={deep} opacity="0.7" />
          <path d="M112 32 L108 58 L116 58 Z" fill="#e0fbff" opacity="0.9" />
          <circle cx="90" cy="40" r="2" fill={accent} />
          <circle cx="132" cy="50" r="2" fill={accent} />
        </g>
      )}
      {/* default — Dirtmouth well */}
      {category !== "Web Security" && category !== "API Security" && category !== "Tooling" && (
        <g>
          <ellipse cx="100" cy="78" rx="34" ry="10" fill="none" stroke={deep} strokeWidth="4" />
          <path d="M74 76 L88 44 L112 44 L126 76" fill="none" stroke={deep} strokeWidth="4" strokeLinecap="round" />
          <path d="M100 46 L100 66" stroke={accent} strokeWidth="2" />
          <circle cx="100" cy="70" r="5" fill={accent} opacity="0.9" />
        </g>
      )}
      <text x="100" y="114" textAnchor="middle" fontSize="9" letterSpacing="3" fill={accent} opacity="0.75" fontFamily="var(--font-mono, monospace)">
        {label}
      </text>
    </svg>
  );
}
