"use client";

import { useTravel } from "@/components/world/TransitionDirector";
import { useAudio } from "@/lib/audio/AudioProvider";
import type { RegionConfig } from "@/lib/types";

/**
 * Layer 09 — Deepnest: dark investigation panels.
 * Findings sit in shadowed plates barely separated from the background —
 * thin pale borders, dim headings that brighten on hover.
 * Composition notes after hollowknight.wiki/w/Deepnest (CC BY-SA, paraphrased)
 * — no game art reproduced.
 */

const PANELS = [
  {
    id: "method",
    tag: "FIELD NOTE 01",
    title: "Vulnerability research",
    body: "Method before findings: how a bug class is mapped, probed and understood — the slow part of the craft that happens in the dark, before anything is worth reporting.",
  },
  {
    id: "bounty",
    tag: "FIELD NOTE 02",
    title: "Bug bounty findings",
    body: "Reports filed within program scope and summarized with care: impact explained plainly, duplicates acknowledged, nothing claimed beyond the evidence. New entries land here after each disclosure window closes.",
  },
  {
    id: "chains",
    tag: "FIELD NOTE 03",
    title: "Advanced investigations",
    body: "The long tunnels: chained issues, logic abused in sequence, trust misplaced twice. Cases that begin as a hunch in the dark and end as an architecture conversation.",
  },
  {
    id: "disclosure",
    tag: "FIELD NOTE 04",
    title: "Secure disclosure reports",
    body: "Coordinated disclosure done politely: timelines honored, patches verified together with maintainers, writeups published only once the fix has shipped.",
  },
];

/** small original web-corner ornament */
function WebMark({ accent }: { accent: string }) {
  return (
    <svg width="26" height="26" viewBox="0 0 26 26" aria-hidden className="opacity-40 transition-opacity duration-500 group-hover:opacity-80">
      <g stroke={accent} strokeWidth="1.1" fill="none">
        <path d="M13 2 L13 24 M2 13 L24 13 M5 5 L21 21 M21 5 L5 21" />
        <path d="M13 7 Q17 10 19 13 Q17 16 13 19 Q9 16 7 13 Q9 10 13 7 Z" opacity="0.8" />
      </g>
    </svg>
  );
}

export default function DarkPanelsLayout({ config, isHome }: { config: RegionConfig; isHome?: boolean }) {
  const { travel } = useTravel();
  const { playSfx } = useAudio();
  const accent = config.palette.accent;

  return (
    <section className="min-h-dvh relative px-6 md:px-14 pt-24 pb-28">
      {/* web ornament, top-right corner */}
      <svg
        width="120"
        height="120"
        viewBox="0 0 120 120"
        aria-hidden
        className="hidden md:block absolute top-24 right-8 opacity-30"
      >
        <g stroke={accent} strokeWidth="1.2" fill="none">
          <path d="M120 0 L10 110 M120 0 L60 100 M120 0 L100 60 M120 0 L110 20" />
          <path d="M40 80 Q60 68 78 80 Q64 96 40 80 Z" />
          <path d="M70 50 Q88 40 104 50 Q90 62 70 50 Z" />
        </g>
      </svg>

      <div className="max-w-5xl mx-auto w-full">
        <p className="region-eyebrow mb-4">
          {config.number} · {config.name} — what wears a friendly shape
        </p>
        <h1 className="region-title">FINDINGS IN THE DARK</h1>
        <p className="prose-hk mt-5 max-w-2xl">
          Deepnest keeps what the light never reached. This floor files the darker work:
          research method, program findings, and the reports published carefully, after the
          fixes landed.
        </p>
        <div className="hk-rule my-10" />

        {/* shadowed investigation panels */}
        <div className="grid md:grid-cols-2 gap-6 md:gap-8">
          {PANELS.map((p) => (
            <article
              key={p.id}
              className="hk-frame group p-7"
              style={{ background: "color-mix(in srgb, var(--ink) 55%, transparent)" }}
            >
              <div className="flex items-center justify-between mb-4">
                <p className="region-eyebrow">{p.tag}</p>
                <WebMark accent={accent} />
              </div>
              <h2
                className="font-display text-[clamp(18px,2.2vw,24px)] tracking-[0.02em] transition-colors duration-500 text-[color:var(--dim)] group-hover:text-[color:var(--bone)]"
              >
                {p.title}
              </h2>
              <p className="prose-hk mt-3">{p.body}</p>
            </article>
          ))}
        </div>

        {/* link plate to the journal writeups */}
        <div className="mt-14 flex flex-col items-center gap-4">
          <div className="hk-rule w-56" aria-hidden />
          <button
            onClick={() => { playSfx("journal"); travel("/blog"); }}
            className="hk-frame px-8 py-4 font-display text-[13px] tracking-[0.2em] hover:bg-white/5 transition-colors"
            style={{ color: "var(--bone)" }}
          >
            INTO THE WEB — READ THE WRITEUPS
          </button>
        </div>
      </div>
      {!isHome && null}
    </section>
  );
}
