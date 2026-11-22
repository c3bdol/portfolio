"use client";

import { useTravel } from "@/components/world/TransitionDirector";
import { useAudio } from "@/lib/audio/AudioProvider";
import type { RegionConfig } from "@/lib/types";

/**
 * Layer 09 — Queen's Gardens: monument and garden discovery layout.
 * Community records stand as garden monuments along a winding stone path,
 * alternating sides of the walk; each monument is an hk-frame stone carrying
 * a short original dedication — growth that only happens with others.
 * Composition notes: hollowknight.wiki/w/Queen's_Gardens (CC BY-SA,
 * paraphrased) — no game art reproduced.
 */

interface Monument {
  id: string;
  tag: string;
  title: string;
  dedication: string;
  side: "left" | "right";
}

const MONUMENTS: Monument[] = [
  {
    id: "study",
    tag: "MONUMENT I · STUDY GROUPS",
    title: "The reading circles",
    dedication: "For the circles that kept their lamps lit: shared reading nights, certification study sessions, and the slow stubborn work of learning in company rather than alone.",
    side: "left",
  },
  {
    id: "mentoring",
    tag: "MONUMENT II · MENTORING",
    title: "The passing of the trowel",
    dedication: "For reviews given freely — report drafts read line by line, first payloads paired on, and the patience that turns a newcomer into a peer.",
    side: "right",
  },
  {
    id: "volunteering",
    tag: "MONUMENT III · VOLUNTEERING",
    title: "The tended commons",
    dedication: "For time given back to the community: events helped staff, questions answered after hours, and the quiet upkeep nobody was ever asked to do.",
    side: "left",
  },
  {
    id: "ctf",
    tag: "MONUMENT IV · CTF TEAM EVENTS",
    title: "The arena in company",
    dedication: "For the challenges entered together — team events solved side by side, flags shared, losses debriefed over tea, and rivalries kept friendly.",
    side: "right",
  },
];

export default function MonumentGardenLayout({ config, isHome }: { config: RegionConfig; isHome?: boolean }) {
  const { travel } = useTravel();
  const { playSfx } = useAudio();
  const accent = config.palette.accent;

  return (
    <section className="min-h-dvh relative px-6 md:px-14 pt-24 pb-28">
      <div className="max-w-4xl mx-auto w-full">
        <p className="region-eyebrow mb-4">
          {config.number} · {config.name} — tended in company
        </p>
        <h1 className="region-title">THE GARDEN REMEMBERS</h1>
        <p className="prose-hk mt-5 max-w-2xl">
          A garden survives on care given by many hands. This one records the same work — study
          groups, mentoring, volunteering and team challenges — each stone a short dedication.
          No ledger of numbers, only what was tended together.
        </p>
        <div className="hk-rule my-10" />

        {/* the winding garden path with its monuments */}
        <div id="community" className="relative scroll-mt-24">
          <svg
            className="absolute inset-0 w-full h-full pointer-events-none"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            aria-hidden
          >
            <path
              d="M50 0 C 20 14 20 26 50 36 C 80 46 80 58 50 68 C 20 78 22 90 50 100"
              fill="none"
              stroke={accent}
              strokeOpacity="0.3"
              strokeWidth="1.4"
              vectorEffect="non-scaling-stroke"
              strokeDasharray="5 6"
            />
          </svg>
          <ol className="relative space-y-14">
            {MONUMENTS.map((m) => (
              <li key={m.id} className={`flex ${m.side === "left" ? "md:justify-start" : "md:justify-end"}`}>
                <div className="w-full md:w-[46%]">
                  <div className="flex justify-center mb-3" aria-hidden>
                    <svg width="66" height="30" viewBox="0 0 66 30">
                      <path d="M6 30 C 6 12 16 4 33 4 C 50 4 60 12 60 30 Z" fill="#a8b8a6" />
                      <path d="M20 30 L20 20 M33 30 L33 14 M46 30 L46 22" stroke="#5e7260" strokeWidth="2" />
                    </svg>
                  </div>
                  <div className="hk-frame p-6 md:p-8">
                    <p className="region-eyebrow mb-3" style={{ color: accent }}>
                      {m.tag}
                    </p>
                    <h2
                      className="font-display text-[clamp(18px,2.2vw,25px)] tracking-[0.07em]"
                      style={{ color: "var(--bone)" }}
                    >
                      {m.title}
                    </h2>
                    <p className="prose-hk mt-3">{m.dedication}</p>
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </div>

        {/* onward travel */}
        <div className="mt-16 flex flex-wrap justify-center gap-4">
          <button
            onClick={() => { playSfx("journal"); travel("/kingdoms-edge"); }}
            className="hk-frame px-8 py-4 font-display text-[13px] tracking-[0.2em] hover:bg-white/5 transition-colors"
            style={{ color: "var(--bone)" }}
          >
            ONWARD TO THE KINGDOM&apos;S EDGE — CONTACT
          </button>
          <button
            onClick={() => { playSfx("journal"); travel("/"); }}
            className="hk-frame px-8 py-4 font-display text-[13px] tracking-[0.2em] hover:bg-white/5 transition-colors"
            style={{ color: "var(--bone)" }}
          >
            BACK TO HOME
          </button>
        </div>
      </div>
      {!isHome && null}
    </section>
  );
}
