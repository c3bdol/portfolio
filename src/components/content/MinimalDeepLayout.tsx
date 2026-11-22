"use client";

import { useTravel } from "@/components/world/TransitionDirector";
import { useAudio } from "@/lib/audio/AudioProvider";
import type { RegionConfig } from "@/lib/types";

/**
 * Layer 09 — The Abyss: minimal deep-space composition. One sparse centered
 * column, generous negative space, tiny dim labels — a page that behaves
 * like the region it belongs to: the darker the room, the more the small
 * lights matter. Original personal statement on investigation and unknown
 * attack surfaces; philosophy, deeper interests, and experimental concepts
 * held apart by distance rather than boxes. Composition notes:
 * hollowknight.wiki/w/The_Abyss_(Hollow_Knight) (CC BY-SA text, paraphrased)
 * — original copy only, no game assets.
 */

const PHILOSOPHY: Array<{ label: string; text: string }> = [
  {
    label: "GO PAST THE MAP",
    text: "Checklists end where documentation ends. The interesting failures start a few requests past the last documented feature.",
  },
  {
    label: "SIT WITH THE ANOMALY",
    text: "A response that is merely strange is data. Oddities get recorded and revisited, not smoothed over until they look intentional.",
  },
  {
    label: "PROVE IT OR SHELF IT",
    text: "A hypothesis without a reproduction is a feeling. Everything that goes in a report goes with a request, a response, and a consequence.",
  },
];

const INTERESTS: string[] = [
  "memory forensics & artifact reconstruction",
  "protocol behavior under unusual states",
  "the gap between documented and actual behavior",
];

const EXPERIMENTS: Array<{ title: string; text: string }> = [
  {
    title: "TIME-BOXED UNKNOWN SWEEPS",
    text: "A fixed hour, an unmapped surface, nothing but enumeration and notes — the sweep ends when the timer does, not when the surface does.",
  },
  {
    title: "TEARDOWN-FIRST PROTOTYPES",
    text: "Every tool prototype gets a teardown note before it earns a second commit: what it found, what it missed, what it should never grow into.",
  },
  {
    title: "VAGUE REPORT REPRODUCTION",
    text: "Practice on the worst bug reports that can be found — no steps, no version, one screenshot — until they become precise enough to act on.",
  },
];

export default function MinimalDeepLayout({ config, isHome }: { config: RegionConfig; isHome?: boolean }) {
  const { travel } = useTravel();
  const { playSfx } = useAudio();
  const go = (href: string) => {
    playSfx("journal");
    travel(href);
  };

  return (
    <section className="min-h-dvh flex flex-col justify-center px-6 md:px-14 pt-24 pb-28">
      <div className="max-w-2xl mx-auto w-full text-center">
        <p className="region-eyebrow mb-6">
          {config.number} · {config.name} — {isHome ? "the descent ends here" : "the bottom of the map"}
        </p>
        <h1 className="region-title" style={{ letterSpacing: "0.1em" }}>
          WHERE THE MAP GOES DARK
        </h1>

        <div className="hk-rule my-12 max-w-[200px] mx-auto" />

        {/* the statement — one voice, no furniture around it */}
        <p className="prose-hk text-[15.5px] leading-[1.85]">
          Most surfaces are mapped long before anyone looks closely at them.
          My work starts at the edge of that map: the endpoints nobody
          documented, the states a feature passes through only when pushed
          past its intent, the parameter that has been quietly ignored since
          before anyone now on the team arrived. Investigation is the
          discipline of going down anyway — enumerate what is known, sit with
          what is not, and let the unknown decide the next question. The dark
          is not empty. It just has not been read yet.
        </p>

        {/* research philosophy — three dim marks, far apart */}
        <div className="mt-24">
          <p className="region-eyebrow text-[10px] opacity-70 mb-10">RESEARCH PHILOSOPHY</p>
          <ul className="space-y-12">
            {PHILOSOPHY.map((p) => (
              <li key={p.label}>
                <p className="font-display text-[11px] tracking-[0.26em]" style={{ color: "var(--dim)" }}>
                  {p.label}
                </p>
                <p className="prose-hk text-[14px] mt-2 max-w-md mx-auto">{p.text}</p>
              </li>
            ))}
          </ul>
        </div>

        {/* deeper interests — a quiet inventory */}
        <div className="mt-24">
          <p className="region-eyebrow text-[10px] opacity-70 mb-6">DEEPER INTERESTS</p>
          <ul className="space-y-3">
            {INTERESTS.map((i) => (
              <li key={i} className="prose-hk text-[13.5px] opacity-80">{i}</li>
            ))}
          </ul>
        </div>

        {/* experimental concepts — one dim panel, mostly empty */}
        <div className="mt-24">
          <p className="region-eyebrow text-[10px] opacity-70 mb-10">EXPERIMENTAL CONCEPTS</p>
          <div className="hk-frame p-8 text-left">
            <ul className="space-y-8">
              {EXPERIMENTS.map((e) => (
                <li key={e.title}>
                  <p className="font-display text-[11.5px] tracking-[0.2em]" style={{ color: "var(--dim)" }}>
                    {e.title}
                  </p>
                  <p className="prose-hk text-[13.5px] mt-1.5">{e.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* onward — two small doors, nothing loud */}
        <div className="mt-24 flex flex-col items-center gap-8">
          <div className="hk-rule w-40" aria-hidden />
          <nav className="flex flex-wrap justify-center gap-6" aria-label="Continue the descent">
            <button
              onClick={() => go("/blog")}
              className="region-eyebrow hover:opacity-70 transition-opacity"
            >
              THE JOURNAL
            </button>
            <button
              onClick={() => go("/")}
              className="region-eyebrow hover:opacity-70 transition-opacity"
            >
              BACK TO HOME
            </button>
          </nav>
          {!isHome && (
            <button
              onClick={() => go("/")}
              className="region-eyebrow text-[10px] opacity-60 hover:opacity-90 transition-opacity"
            >
              ← RETURN TO THE WELL
            </button>
          )}
          <p className="prose-hk text-[12px] opacity-50 max-w-sm">
            There is nothing else down here on purpose. Whatever was discarded
            on the way down stays where it fell — some shells are best left as
            they lie.
          </p>
        </div>
      </div>
    </section>
  );
}
