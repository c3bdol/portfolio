"use client";

import { useTravel } from "@/components/world/TransitionDirector";
import { useAudio } from "@/lib/audio/AudioProvider";
import type { RegionConfig } from "@/lib/types";

/**
 * Layer 09 — Greenpath: natural layered editorial. Overlapping leaf-shaped
 * blocks carry the introduction, the security philosophy, and the research
 * interests as mossy tags. Composition notes after
 * hollowknight.wiki/w/Greenpath (CC BY-SA, paraphrased) — no game art
 * reproduced.
 */

const INTERESTS = [
  "web exploitation",
  "API authorization",
  "authentication flows",
  "GraphQL surfaces",
  "recon automation",
  "CTF web challenges",
  "responsible disclosure",
  "mobile basics",
];

const LEAF_A = "32px 96px 32px 96px";
const LEAF_B = "96px 32px 96px 32px";
const LEAF_C = "64px 28px 64px 28px";

export default function LayeredEditorialLayout({ config, isHome }: { config: RegionConfig; isHome?: boolean }) {
  const { travel } = useTravel();
  const { playSfx } = useAudio();
  const accent = config.palette.accent;

  return (
    <section className="min-h-dvh relative px-6 md:px-14 pt-24 pb-28">
      <div className="max-w-5xl mx-auto w-full">
        <p className="region-eyebrow mb-4">
          {config.number} · {config.name} — {isHome ? "the wild half begins here" : "the wild half of the craft"}
        </p>
        <h1 className="region-title">GROWN OFF THE ROAD</h1>
        <p className="prose-hk mt-5 max-w-2xl">
          The interesting bugs live off the paved road: the odd edge cases, the
          bypasses, the behavior nobody scripted. This page is the person behind
          the reports: background, learning approach, and what comes next.
        </p>
        <div className="hk-rule my-10" />
      </div>

      {/* layered editorial blocks, overlapping like leaves */}
      <div id="about" className="max-w-5xl mx-auto w-full relative scroll-mt-24">
        {/* block 1 — introduction */}
        <article
          className="hk-frame relative z-10 p-7 md:p-9 max-w-2xl"
          style={{ borderRadius: LEAF_A, background: "color-mix(in srgb, var(--ink) 78%, transparent)" }}
        >
          <p className="region-eyebrow mb-3">The traveler</p>
          <h2 className="font-display text-[clamp(20px,2.6vw,28px)] tracking-[0.08em]" style={{ color: "var(--bone)" }}>
            ABDOL
          </h2>
          <p className="prose-hk text-[15px] mt-1">Junior penetration tester — web &amp; API security</p>
          <div className="hk-rule my-4" />
          <p className="prose-hk text-[14.5px]">
            The work happens beneath polished interfaces, in the overgrowth
            where assumptions grow fastest. The toolkit mirrors this region: a
            precise needle for the tested point, a quick cloak for the retreat,
            and the patience to watch a surface before touching it.
          </p>
        </article>

        {/* block 2 — philosophy, overlapping */}
        <article
          className="hk-frame relative z-20 p-7 md:p-9 max-w-2xl mt-6 md:ml-32 md:-mt-8"
          style={{ borderRadius: LEAF_B, background: `color-mix(in srgb, var(--ink) 70%, color-mix(in srgb, ${accent} 8%, transparent))` }}
        >
          <p className="region-eyebrow mb-3">Philosophy</p>
          <p className="font-display text-[clamp(19px,2.4vw,26px)] tracking-[0.02em] leading-snug" style={{ color: "var(--bone)" }}>
            Assume nothing. Verify everything.
          </p>
          <div className="hk-rule my-4" />
          <p className="prose-hk text-[14.5px]">
            Research here is curiosity-driven: take the surface apart, ask what
            each component trusts, and prove every answer with evidence. A
            finding is only as strong as the demonstration behind it — and a
            retreat is not a defeat, it is reconnaissance.
          </p>
        </article>

        {/* block 3 — research interests as mossy tags */}
        <article
          className="hk-frame relative z-30 p-7 md:p-9 max-w-3xl mt-6 md:ml-10 md:-mt-6"
          style={{ borderRadius: LEAF_C, background: "color-mix(in srgb, var(--ink) 74%, transparent)" }}
        >
          <p className="region-eyebrow mb-4">Research interests</p>
          <ul className="flex flex-wrap gap-3">
            {INTERESTS.map((t, i) => (
              <li
                key={t}
                className="px-4 py-1.5 rounded-full border text-[12.5px] tracking-[0.03em]"
                style={{
                  borderColor: `color-mix(in srgb, ${accent} ${i % 2 ? 40 : 60}%, transparent)`,
                  background: `color-mix(in srgb, ${accent} ${i % 2 ? 8 : 14}%, transparent)`,
                  color: "var(--bone)",
                  transform: `rotate(${i % 2 ? -1 : 1}deg)`,
                }}
              >
                {t}
              </li>
            ))}
          </ul>
        </article>
      </div>

      {/* onward */}
      <div className="max-w-5xl mx-auto w-full mt-14 flex flex-col items-center gap-4">
        <div className="hk-rule w-56" aria-hidden />
        <nav className="flex flex-wrap justify-center gap-4" aria-label="Continue the journey">
          <button
            onClick={() => { playSfx("journal"); travel("/blog"); }}
            className="hk-frame px-7 py-3.5 font-display text-[12.5px] tracking-[0.18em] hover:bg-white/5 transition-colors"
            style={{ color: "var(--bone)" }}
          >
            READ THE JOURNAL
          </button>
          <button
            onClick={() => { playSfx("journal"); travel("/"); }}
            className="hk-frame px-7 py-3.5 font-display text-[12.5px] tracking-[0.18em] hover:bg-white/5 transition-colors"
            style={{ color: "var(--bone)" }}
          >
            OPEN THE WORLD MAP
          </button>
        </nav>
      </div>
    </section>
  );
}
