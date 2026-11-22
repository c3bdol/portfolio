"use client";

import { useTravel } from "@/components/world/TransitionDirector";
import { useAudio } from "@/lib/audio/AudioProvider";
import type { RegionConfig } from "@/lib/types";

/**
 * Layer 09 — King's Pass: the vertical milestone path. Learning milestones
 * rendered as carved stone plaques strung along one marker line down the
 * page, deepest entry last. Composition notes after
 * hollowknight.wiki/w/King%27s_Pass (CC BY-SA, paraphrased) — no game art.
 */

const MILESTONES = [
  {
    tag: "MILESTONE 01",
    title: "Foundations — networking & Linux",
    body: "The road starts with bedrock: how networks carry traffic, how Linux behaves under the hood, and the habit of reading documentation before touching a keyboard.",
  },
  {
    tag: "MILESTONE 02",
    title: "First language & tooling",
    body: "Python for automation, Bash for glue, Git for memory. Small scripts that scan, parse and report — tools built to stay useful after the exercise ends.",
  },
  {
    tag: "MILESTONE 03",
    title: "Certifications — listed only when earned",
    body: "This plaque stays honest: a certification is carved here only once it is actually held. No aspirational initials in stone before the exam is passed.",
  },
  {
    tag: "MILESTONE 04",
    title: "First engagement",
    body: "The first authorized engagement: scoping, recon, testing strictly within the rules, and a report written so its reader can act on every finding.",
  },
  {
    tag: "MILESTONE 05",
    title: "Ongoing study",
    body: "The pass never really ends: labs, writeups and the slow accumulation of pattern knowledge. The final marker is left uncarved, on purpose.",
  },
];

export default function VerticalPathLayout({ config, isHome }: { config: RegionConfig; isHome?: boolean }) {
  const { travel } = useTravel();
  const { playSfx } = useAudio();
  const accent = config.palette.accent;

  return (
    <section className="min-h-dvh relative px-6 md:px-14 pt-24 pb-28">
      <div className="max-w-5xl mx-auto w-full">
        <p className="region-eyebrow mb-4">
          {config.number} · {config.name} — {isHome ? "the journey begins here" : "the first road down"}
        </p>
        <h1 className="region-title">THE VERTICAL PATH</h1>
        <p className="prose-hk mt-5 max-w-2xl">
          Every descent into Hallownest starts down this worn road, and every
          security career starts the same way: one carved marker at a time.
          The plaques below record the route so far — foundations, tools, a
          first engagement — each entry as honest as the stone it is cut into.
        </p>
        <div className="hk-rule my-10" />
      </div>

      {/* the vertical milestone path */}
      <div id="milestones" className="max-w-5xl mx-auto w-full relative scroll-mt-24">
        {/* the connecting marker line */}
        <div
          aria-hidden
          className="absolute left-[17px] md:left-1/2 md:-translate-x-1/2 top-3 bottom-3 w-px"
          style={{
            background: `linear-gradient(180deg, transparent, color-mix(in srgb, ${accent} 45%, transparent) 7%, color-mix(in srgb, ${accent} 45%, transparent) 93%, transparent)`,
          }}
        />
        {MILESTONES.map((m, i) => {
          const right = i % 2 === 1;
          return (
            <div key={m.tag} className="relative pb-12 last:pb-0">
              {/* stone marker node on the line */}
              <span
                aria-hidden
                className="absolute left-[10px] md:left-1/2 md:-translate-x-1/2 top-8 w-[15px] h-[15px] rotate-45 border"
                style={{
                  borderColor: accent,
                  background: "var(--ink)",
                  boxShadow: `0 0 12px color-mix(in srgb, ${accent} 35%, transparent)`,
                }}
              />
              <div className={right ? "pl-12 md:pl-14 md:ml-auto md:w-1/2" : "pl-12 md:pl-0 md:w-1/2 md:pr-14"}>
                <article className="hk-frame p-6 relative">
                  <span aria-hidden className="absolute top-3 right-5 font-display text-[30px] leading-none opacity-15">
                    {`0${i + 1}`}
                  </span>
                  <p className="region-eyebrow mb-2">{m.tag}</p>
                  <h2 className="font-display text-[clamp(17px,2vw,22px)] tracking-[0.06em]" style={{ color: "var(--bone)" }}>
                    {m.title}
                  </h2>
                  <div className="hk-rule my-3" />
                  <p className="prose-hk text-[14.5px]">{m.body}</p>
                </article>
              </div>
            </div>
          );
        })}
      </div>

      {/* onward */}
      <div className="max-w-5xl mx-auto w-full mt-14 flex flex-col items-center gap-4">
        <div className="hk-rule w-56" aria-hidden />
        <nav className="flex flex-wrap justify-center gap-4" aria-label="Continue the journey">
          <button
            onClick={() => { playSfx("journal"); travel("/"); }}
            className="hk-frame px-7 py-3.5 font-display text-[12.5px] tracking-[0.18em] hover:bg-white/5 transition-colors"
            style={{ color: "var(--bone)" }}
          >
            CONTINUE INTO THE CROSSROADS
          </button>
          <button
            onClick={() => { playSfx("journal"); travel("/blog"); }}
            className="hk-frame px-7 py-3.5 font-display text-[12.5px] tracking-[0.18em] hover:bg-white/5 transition-colors"
            style={{ color: "var(--bone)" }}
          >
            READ THE JOURNAL
          </button>
        </nav>
      </div>
    </section>
  );
}
