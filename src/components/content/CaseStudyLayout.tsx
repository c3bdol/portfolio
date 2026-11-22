"use client";

import { useTravel } from "@/components/world/TransitionDirector";
import { useAudio } from "@/lib/audio/AudioProvider";
import type { RegionConfig } from "@/lib/types";

/**
 * Layer 09 — Ancient Basin: forensic case-study presentation.
 * The ForensIQ project presented as a full case file — plate rows for memory
 * analysis, artifact correlation, incident reconstruction, timeline
 * generation, the investigation workflow, architecture and the verified tech
 * stack. Composition notes after hollowknight.wiki/w/Ancient_Basin (CC BY-SA,
 * paraphrased) — no game art reproduced.
 */

const ROWS = [
  {
    no: "01",
    title: "Memory analysis",
    body: "Read a memory image the way water leaves sediment: process lists, injected regions, network remnants — a machine's last moments preserved in layers.",
  },
  {
    no: "02",
    title: "Artifact correlation",
    body: "Registry, filesystem, logs and network traces checked against each other until one story fits all of them. Where artifacts disagree, the disagreement itself is a finding.",
  },
  {
    no: "03",
    title: "Incident reconstruction",
    body: "Attacker actions rebuilt step by step from evidence, every claim tied back to the artifact that supports it. Reconstruction, not speculation.",
  },
  {
    no: "04",
    title: "Timeline generation",
    body: "Scattered timestamps merged into a single ordered narrative, so the moments that matter surface first and the gaps show plainly.",
  },
  {
    no: "05",
    title: "Investigation workflow",
    body: "A repeatable pipeline — acquire, process, correlate, reconstruct, report — built as a graduation project and documented end to end.",
  },
  {
    no: "06",
    title: "Architecture",
    body: "The platform in outline: acquisition at the edge, a processing core, a correlation layer, and a reporting surface. REPLACE with final architecture notes before publishing.",
  },
];

const STACK_PLACEHOLDERS = [
  "REPLACE — stack item 01",
  "REPLACE — stack item 02",
  "REPLACE — stack item 03",
];

export default function CaseStudyLayout({ config, isHome }: { config: RegionConfig; isHome?: boolean }) {
  const { travel } = useTravel();
  const { playSfx } = useAudio();
  const accent = config.palette.accent;

  return (
    <section className="min-h-dvh relative px-6 md:px-14 pt-24 pb-28">
      {/* case-file stamp */}
      <div
        className="hidden md:block absolute right-14 top-28 rotate-2 border px-4 py-2 font-display text-[11px] tracking-[0.3em]"
        style={{ borderColor: "rgba(196,204,216,0.35)", color: "rgba(196,204,216,0.6)" }}
        aria-hidden
      >
        CASE FILE · {config.number}
      </div>

      <div className="max-w-4xl mx-auto w-full">
        <p className="region-eyebrow mb-4">
          {config.number} · {config.name} — the case below the kingdom
        </p>
        <h1 className="region-title">FORENSIQ</h1>
        <p className="font-display text-[clamp(15px,2vw,20px)] tracking-[0.12em] mt-3" style={{ color: "var(--soul)" }}>
          A FORENSIC CASE STUDY — MEMORY IMAGE TO RECONSTRUCTED TIMELINE
        </p>
        <p className="prose-hk mt-5 max-w-2xl">
          ForensIQ reassembles an incident from the artifacts a system leaves
          behind, plate by plate, until the story holds together. Computers make
          terrible witnesses but excellent evidence, and ForensIQ works with the
          second kind.
        </p>
        <div className="hk-rule my-10" />

        {/* the case file */}
        <div id="forensiq" className="space-y-5">
          {ROWS.map((r) => (
            <article key={r.no} className="hk-frame px-6 py-6 md:px-8 flex gap-6 md:gap-10 items-start">
              <span className="font-display text-[26px] leading-none pt-1 shrink-0" style={{ color: accent, opacity: 0.85 }}>
                {r.no}
              </span>
              <div className="flex-1 border-l pl-6 md:pl-8" style={{ borderColor: "var(--hairline)" }}>
                <h2
                  className="font-display text-[clamp(18px,2.2vw,24px)] tracking-[0.08em]"
                  style={{ color: "var(--bone)" }}
                >
                  {r.title}
                </h2>
                <p className="prose-hk mt-3">{r.body}</p>
              </div>
            </article>
          ))}

          {/* verified tech stack — placeholder-safe plate */}
          <article className="hk-frame px-6 py-6 md:px-8 flex gap-6 md:gap-10 items-start">
            <span className="font-display text-[26px] leading-none pt-1 shrink-0" style={{ color: accent, opacity: 0.85 }}>
              07
            </span>
            <div className="flex-1 border-l pl-6 md:pl-8" style={{ borderColor: "var(--hairline)" }}>
              <h2
                className="font-display text-[clamp(18px,2.2vw,24px)] tracking-[0.08em]"
                style={{ color: "var(--bone)" }}
              >
                Verified tech stack
              </h2>
              <p className="prose-hk mt-3">
                REPLACE with verified stack items once each tool is confirmed against the
                repository — no assumed entries on a forensic plate.
              </p>
              <div className="flex flex-wrap gap-2 mt-4">
                {STACK_PLACEHOLDERS.map((c) => (
                  <span
                    key={c}
                    className="border border-dashed px-3 py-1.5 font-display text-[12px] tracking-[0.14em]"
                    style={{ borderColor: "rgba(196,204,216,0.35)", color: "var(--dim)" }}
                  >
                    {c}
                  </span>
                ))}
              </div>
            </div>
          </article>
        </div>

        {/* prominent link to the projects wing */}
        <div className="mt-14 flex flex-col items-center gap-4">
          <p className="region-eyebrow">IMPLEMENTATION STATUS — REPORTED HONESTLY</p>
          <button
            onClick={() => { playSfx("journal"); travel("/projects"); }}
            className="hk-frame px-10 py-5 font-display text-[14px] tracking-[0.22em] hover:bg-white/5 transition-colors"
            style={{ color: "var(--bone)" }}
          >
            OPEN THE FULL CASE STUDY
          </button>
        </div>
      </div>
      {!isHome && null}
    </section>
  );
}
