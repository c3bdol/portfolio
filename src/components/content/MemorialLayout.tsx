"use client";

import { useTravel } from "@/components/world/TransitionDirector";
import { useAudio } from "@/lib/audio/AudioProvider";
import type { RegionConfig } from "@/lib/types";

/**
 * Layer 09 — Resting Grounds: memorial and milestone presentation.
 * Education stands as a row of memorial stones engraved in chronological
 * order, and a dream stone reveals hidden study notes — the Dream Nail's
 * lesson: touch what is remembered and it speaks. Composition notes:
 * hollowknight.wiki/w/Resting_Grounds (CC BY-SA, paraphrased) — no game art
 * reproduced.
 */

interface Stone {
  id: string;
  tag: string;
  title: string;
  engraving: string;
  blank?: boolean;
}

const STONES: Stone[] = [
  {
    id: "foundations",
    tag: "STONE I · FIRST STEPS",
    title: "Foundations",
    engraving:
      "First languages, first networks, first machines taken apart on purpose. The base courses everything after was carved from.",
  },
  {
    id: "ctf",
    tag: "STONE II · THE ARENAS",
    title: "First CTF",
    engraving:
      "A first flag captured, then more boards entered — each one closed with a writeup, win or lose, so the lesson keeps longer than the adrenaline.",
  },
  {
    id: "certs",
    tag: "STONE III · THE PAPER",
    title: "Certifications",
    engraving:
      "This face stays blank until the paper exists. Letters are engraved only once earned — the empty stone is the policy, not a gap.",
    blank: true,
  },
  {
    id: "degree",
    tag: "STONE IV · THE PALE PROJECT",
    title: "Degree — ForensIQ",
    engraving:
      "A graduation project that grew into a full forensic platform: memory analysis, artifact correlation, timeline reconstruction. It stands on its own in the palace's featured works.",
  },
];

const DREAM_NOTES: string[] = [
  "Course notes condensed to a single page each — if it does not fit, it was not understood yet.",
  "A lab notebook habit: every attempt logged, including the failed ones. Especially those.",
  "Spaced repetition for exam bodies — short daily passes beat cramming every time.",
  "Certification prep scheduled around engagements, so study stays attached to real work.",
  "CTF writeups drafted the same week — memory fades faster than the deadline.",
  "The unglamorous middle of every certification is where the learning happens; the paper only dates it.",
];

function StoneMarker({ blank }: { blank?: boolean }) {
  return (
    <svg width="56" height="40" viewBox="0 0 56 40" aria-hidden className="mx-auto">
      <path d="M14 40 L14 14 Q14 2 28 2 Q42 2 42 14 L42 40 Z" fill="#b6c2d6" />
      {!blank && (
        <g stroke="#5a6a84" strokeWidth="2" opacity="0.8">
          <path d="M20 16 L36 16 M20 22 L32 22 M20 28 L34 28" />
        </g>
      )}
      {blank && <circle cx="28" cy="20" r="2.4" fill="#5a6a84" />}
      <rect x="6" y="38" width="44" height="3" rx="1.5" fill="#8a99b2" />
    </svg>
  );
}

export default function MemorialLayout({ config, isHome }: { config: RegionConfig; isHome?: boolean }) {
  const { travel } = useTravel();
  const { playSfx } = useAudio();
  const accent = config.palette.accent;

  return (
    <section className="min-h-dvh relative px-6 md:px-14 pt-24 pb-28">
      <div className="max-w-5xl mx-auto w-full">
        <p className="region-eyebrow mb-4">
          {config.number} · {config.name} — the record outlives the moment
        </p>
        <h1 className="region-title">WHAT THE STONES REMEMBER</h1>
        <p className="prose-hk mt-5 max-w-2xl">
          Education here is kept the way this ground keeps its dead: in stone, in order, without
          embellishment. Four memorial stones mark the road so far, engraved in the sequence it
          actually happened — and one face is left blank on purpose.
        </p>
        <div className="hk-rule my-10" />

        {/* the memorial row — chronological */}
        <div id="education" className="scroll-mt-24">
          <div className="grid md:grid-cols-4 gap-6 items-end">
            {STONES.map((s) => (
              <article key={s.id} className="hk-frame p-6 flex flex-col">
                <div className="mb-4" aria-hidden>
                  <StoneMarker blank={s.blank} />
                </div>
                <p className="region-eyebrow mb-3" style={{ color: accent }}>
                  {s.tag}
                </p>
                <h2
                  className="font-display text-[clamp(17px,2vw,22px)] tracking-[0.06em]"
                  style={{ color: "var(--bone)" }}
                >
                  {s.title}
                </h2>
                <p className="prose-hk mt-3 text-[14px]">{s.engraving}</p>
              </article>
            ))}
          </div>
          {/* the ground the stones stand on */}
          <svg className="w-full" height="26" viewBox="0 0 1200 26" preserveAspectRatio="none" aria-hidden>
            <path d="M0 6 L1200 6" stroke="var(--hairline-strong)" strokeWidth="1" />
            <g stroke="#3a4a66" strokeWidth="2" fill="none" strokeLinecap="round">
              <path d="M80 6 q4 -10 10 -14 M96 6 q5 -8 12 -11 M320 6 q4 -9 10 -13 M700 6 q5 -9 11 -12 M980 6 q4 -10 10 -14 M1120 6 q5 -8 11 -11" />
            </g>
          </svg>
          <p className="prose-hk text-[13px] mt-4">
            Read left to right: the order is the point. Each stone was placed only after the thing
            it records actually happened.
          </p>
        </div>

        {/* the dream stone — hidden study notes */}
        <details className="hk-frame mt-16">
          <summary className="flex items-center gap-4 px-6 py-5 cursor-pointer list-none select-none">
            <svg width="26" height="26" viewBox="0 0 26 26" aria-hidden>
              <path d="M13 2 L17 13 L13 24 L9 13 Z" fill="none" stroke={accent} strokeWidth="1.6" />
              <circle cx="13" cy="13" r="3" fill={accent} className="boss-pulse" />
            </svg>
            <span className="font-display text-[14px] tracking-[0.18em]" style={{ color: accent }}>
              TOUCH THE DREAM STONE — study notes surface
            </span>
            <span className="ml-auto text-[11px] tracking-[0.2em]" style={{ color: "var(--dim)" }}>
              [ DREAM REVEAL ]
            </span>
          </summary>
          <div className="px-6 pb-6 pt-4 border-t" style={{ borderColor: "var(--hairline)" }}>
            <p className="prose-hk">
              Strike the stone and what the milestones skim over rises up — the study habits behind
              the stones, kept exactly as noted:
            </p>
            <ul className="mt-4 grid md:grid-cols-2 gap-x-8 gap-y-3">
              {DREAM_NOTES.map((n) => (
                <li key={n} className="prose-hk text-[14px] flex gap-2">
                  <span aria-hidden style={{ color: accent }}>
                    ✦
                  </span>
                  <span>{n}</span>
                </li>
              ))}
            </ul>
          </div>
        </details>

        {/* onward travel */}
        <div className="mt-16 flex flex-wrap justify-center gap-4">
          <button
            onClick={() => { playSfx("journal"); travel("/city-of-tears"); }}
            className="hk-frame px-8 py-4 font-display text-[13px] tracking-[0.2em] hover:bg-white/5 transition-colors"
            style={{ color: "var(--bone)" }}
          >
            ONWARD TO THE CITY OF TEARS — RESEARCH
          </button>
          <button
            onClick={() => { playSfx("journal"); travel("/"); }}
            className="hk-frame px-8 py-4 font-display text-[13px] tracking-[0.2em] hover:bg-white/5 transition-colors"
            style={{ color: "var(--bone)" }}
          >
            RETURN TO THE MAP
          </button>
        </div>
      </div>
      {!isHome && null}
    </section>
  );
}
