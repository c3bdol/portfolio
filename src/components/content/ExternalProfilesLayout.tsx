"use client";

import type { ReactNode } from "react";
import { useTravel } from "@/components/world/TransitionDirector";
import { useAudio } from "@/lib/audio/AudioProvider";
import type { RegionConfig } from "@/lib/types";

/**
 * Layer 09 — Howling Cliffs: the external profile and connection layout.
 * Professional external profiles stand here as carved markers along the
 * edge — GitHub, LinkedIn, email — each visibly marked REPLACE until the
 * real addresses are etched in. The generosity copy nods to the traveler
 * buried at Joni's Rest. Composition notes:
 * hollowknight.wiki/w/Howling_Cliffs (CC BY-SA text, paraphrased) —
 * original copy only, no game assets.
 */

interface Marker {
  name: string;
  kind: string;
  note: string;
  href: string;
  glyph: ReactNode;
}

const MARKERS: Marker[] = [
  {
    name: "GitHub",
    kind: "REPLACE — profile URL",
    note: "Code, labs and tooling in the open — the repositories behind the relics shown deeper in the kingdom.",
    href: "#external", // placeholder: replace with the real GitHub profile URL
    glyph: (
      <g strokeWidth="1.6" fill="none" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="11" cy="11" r="8.4" />
        <path d="M7.2 15.4 C 7.2 12.4 8 11.6 8 10 C 8 8.2 9.2 7 11 7 C 12 7 12.6 7.4 13 7.9 C 13.6 7.7 14.2 7.9 14.8 7.5 C 15.6 8.3 15.4 9.6 14.8 10 C 15.4 12.4 14.6 14.2 14 15.2" />
        <path d="M8 16.2 C 6 16.8 5.4 15 4.6 14.6" />
      </g>
    ),
  },
  {
    name: "LinkedIn",
    kind: "REPLACE — profile URL",
    note: "The professional record — roles, engagements and the road walked so far, kept current.",
    href: "#external", // placeholder: replace with the real LinkedIn profile URL
    glyph: (
      <g strokeWidth="1.6" fill="none" strokeLinecap="round" strokeLinejoin="round">
        <rect x="4" y="4" width="14" height="14" rx="2" />
        <path d="M7.6 10.2 L7.6 14.8" />
        <circle cx="7.6" cy="7.6" r="0.9" fill="currentColor" stroke="none" />
        <path d="M11 14.8 L11 10.2 M11 12 C 11 10.6 14.4 10.4 14.4 12.2 L14.4 14.8" />
      </g>
    ),
  },
  {
    name: "Email",
    kind: "REPLACE — address",
    note: "The direct line — open to junior pentest roles, collaborations and CTF teams. Write first, ascend later.",
    href: "#external", // placeholder: replace with a mailto: link
    glyph: (
      <g strokeWidth="1.6" fill="none" strokeLinecap="round" strokeLinejoin="round">
        <rect x="4" y="6" width="14" height="11" rx="1.6" />
        <path d="M4.6 7.2 L11 12 L17.4 7.2" />
      </g>
    ),
  },
];

export default function ExternalProfilesLayout({ config, isHome }: { config: RegionConfig; isHome?: boolean }) {
  const { travel } = useTravel();
  const { playSfx } = useAudio();

  const go = (href: string) => {
    playSfx("journal");
    travel(href);
  };
  const jump = (id: string) => {
    playSfx("journal");
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section id="external" className="min-h-dvh flex flex-col justify-center px-6 md:px-14 pt-24 pb-28">
      <div className="max-w-6xl mx-auto w-full">
        <p className="region-eyebrow mb-4">{config.number} · {config.name} — beyond the kingdom&apos;s edge</p>
        <h1 className="region-title">EXTERNAL PROFILES</h1>
        <p className="prose-hk mt-5 max-w-3xl">
          The kingdom ends at this marker, and the wind takes over. Everything
          professional that lives outside this site stands carved here —{" "}
          <strong>each stone points outward, and none of them gates anything</strong>.
          Joni&apos;s rest sits just past the last stone: a stranger who left
          everything to the road itself. Kind hearts leave the road better;
          these profiles are how the trail stays open — work shared, writeups
          published, doors unlocked.
        </p>
        <div className="hk-rule my-9 max-w-xl" />

        {/* carved markers, staggered like stones in a gust */}
        <div className="grid md:grid-cols-3 gap-8">
          {MARKERS.map((m, i) => (
            <figure
              key={m.name}
              className="hk-frame p-6 flex flex-col"
              style={{
                transform: `translateY(${[0, 26, 12][i]}px)`,
                background: "rgba(16,22,26,0.7)",
              }}
            >
              <div className="flex items-center gap-3">
                <svg width="22" height="22" viewBox="0 0 22 22" aria-hidden style={{ color: config.palette.accent }}>
                  {m.glyph}
                </svg>
                <figcaption className="font-display text-[19px] tracking-[0.08em]" style={{ color: "var(--bone)" }}>
                  {m.name}
                </figcaption>
              </div>
              <p className="prose-hk text-[14px] mt-3 flex-1">{m.note}</p>
              {/* placeholder marker link: replace href + label with the real profile */}
              <a
                href={m.href}
                title="Placeholder — replace with the real profile link"
                className="mt-5 inline-flex items-center gap-2 px-3 py-2 border border-dashed font-display text-[11px] tracking-[0.14em] hover:bg-white/5 transition-colors self-start"
                style={{ borderColor: config.palette.accent, color: config.palette.accent }}
              >
                {m.kind}
              </a>
            </figure>
          ))}
        </div>

        <p className="prose-hk text-[13.5px] mt-10 max-w-2xl">
          The dashed tags are etching placeholders — REPLACE each marker&apos;s link
          and label with the real profile address as it goes public. Until then the
          stones stay honest: visible, named, and not pretending to point anywhere.
        </p>

        <nav className="flex flex-wrap gap-4 mt-10" aria-label="External profiles navigation">
          <button
            onClick={() => jump("external")}
            className="hk-frame px-6 py-3 font-display text-[12.5px] tracking-[0.18em] hover:bg-white/5 transition-colors"
            style={{ color: "var(--bone)" }}
          >
            WALK THE MARKERS AGAIN
          </button>
          <button
            onClick={() => go("/blog")}
            className="hk-frame px-6 py-3 font-display text-[12.5px] tracking-[0.18em] hover:bg-white/5 transition-colors"
            style={{ color: "var(--bone)" }}
          >
            READ THE JOURNAL
          </button>
        </nav>

        {!isHome && (
          <div className="mt-10">
            <button
              onClick={() => go("/")}
              className="region-eyebrow hover:opacity-80 transition-opacity"
            >
              ← RETURN TO THE WELL
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
