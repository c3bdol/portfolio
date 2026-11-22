"use client";

import { useTravel } from "@/components/world/TransitionDirector";
import { useAudio } from "@/lib/audio/AudioProvider";
import type { RegionConfig } from "@/lib/types";

/**
 * Layer 09 — The Hive: honeycomb tool gallery. Security tools, scripts and
 * automation presented as hexagon cells arranged in a honeycomb grid — one
 * tool per cell, the way the hive builds: every cell exactly one job, every
 * worker replaceable. Every repository link is a REPLACE placeholder until
 * the real repo goes public. Composition notes:
 * hollowknight.wiki/w/The_Hive (CC BY-SA text, paraphrased) — original copy
 * only, no game assets.
 */

/** Pointy-top hexagon clip (vertex at 12 o'clock). */
const HEX_CLIP = "polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)";
const CELL_W = 200;
const CELL_H = 230;

interface ToolCell {
  kind: string;
  name: string;
  body: string;
}

const TOOLS: ToolCell[] = [
  { kind: "RECON", name: "Recon pipeline", body: "Subdomain sweep, port notes and URL triage chained into one ordered run." },
  { kind: "REPORTING", name: "Report scaffold", body: "Turns raw findings into a structured draft — evidence first, adjectives never." },
  { kind: "WATCHING", name: "Diff watcher", body: "A quiet cron that flags the moment a surface grows a door it did not have yesterday." },
  { kind: "WORDLISTS", name: "Wordlist trimmer", body: "Prunes enormous lists down to what a scope actually answers to." },
  { kind: "EVIDENCE", name: "Screenshot hunter", body: "Collects and labels proof so every claim in a report can point at something." },
  { kind: "TEMPLATES", name: "Nuclei template pack", body: "Small detection templates, one idea per file, tuned on labs before anything else." },
  { kind: "API TOOLING", name: "API fiddler configs", body: "Reusable request recipes for poking at auth flows and object references." },
  { kind: "GLUE", name: "Bash utility belt", body: "Parse, sort, dedupe, ship. Small workers with exactly one job each." },
  { kind: "LABS", name: "Lab bootstrap", body: "Spins up a disposable practice target, with notes on how to break it honestly." },
];

function HexCell({ tool, accent }: { tool: ToolCell; accent: string }) {
  return (
    <div
      className="relative shrink-0"
      style={{ width: CELL_W, height: CELL_H, clipPath: HEX_CLIP, background: `color-mix(in srgb, ${accent} 55%, transparent)` }}
    >
      <div
        className="absolute flex flex-col items-center justify-center text-center px-5"
        style={{ inset: 1.5, clipPath: HEX_CLIP, background: "color-mix(in srgb, var(--ink) 86%, #2a1c06)" }}
      >
        <p className="region-eyebrow text-[9px] mb-2" style={{ color: accent }}>{tool.kind}</p>
        <p className="font-display text-[15px] tracking-[0.04em]" style={{ color: "var(--bone)" }}>
          {tool.name}
        </p>
        <p className="prose-hk text-[11.8px] leading-snug mt-2">{tool.body}</p>
        <span
          className="mt-3 border border-dashed px-2 py-1 text-[9px] tracking-[0.16em] uppercase"
          style={{ borderColor: accent, color: accent }}
        >
          REPLACE — real repo link
        </span>
      </div>
    </div>
  );
}

export default function HoneycombLayout({ config, isHome }: { config: RegionConfig; isHome?: boolean }) {
  const { travel } = useTravel();
  const { playSfx } = useAudio();
  const go = (href: string) => {
    playSfx("journal");
    travel(href);
  };
  const accent = config.palette.accent;

  const rowA = TOOLS.slice(0, 3);
  const rowB = TOOLS.slice(3, 6);
  const rowC = TOOLS.slice(6, 9);

  return (
    <section className="min-h-dvh relative px-6 md:px-14 pt-24 pb-28">
      <div className="max-w-6xl mx-auto w-full">
        <p className="region-eyebrow mb-4">
          {config.number} · {config.name} — {isHome ? "the workshop opens here" : "every cell, one job"}
        </p>
        <h1 className="region-title">THE HONEYCOMB WORKSHOP</h1>
        <p className="prose-hk mt-5 max-w-3xl">
          Tools and automation, kept the way the hive keeps its city:
          <strong> one cell, one job, no cell load-bearing on its neighbor</strong>.
          Scripts, utilities and small automations hang here as hexagons —
          each with a name, a purpose, and an honest placeholder where the
          repository link will be etched once it goes public.
        </p>
        <div className="hk-rule my-10" />

        {/* the honeycomb grid — three rows, middle row offset half a cell */}
        <div className="flex flex-col items-center mt-8">
          <div className="flex flex-wrap justify-center gap-1">
            {rowA.map((t) => <HexCell key={t.name} tool={t} accent={accent} />)}
          </div>
          <div className="flex flex-wrap justify-center gap-1 md:-mt-[57px] md:ml-[100px]">
            {rowB.map((t) => <HexCell key={t.name} tool={t} accent={accent} />)}
          </div>
          <div className="flex flex-wrap justify-center gap-1 md:-mt-[57px]">
            {rowC.map((t) => <HexCell key={t.name} tool={t} accent={accent} />)}
          </div>

          {/* the link plate — one big hexagon leading to /projects */}
          <button
            onClick={() => go("/projects")}
            className="relative mt-12 md:-mt-[57px] transition-transform hover:scale-105 focus-visible:scale-105"
            style={{ width: 190, height: 218, clipPath: HEX_CLIP, background: accent }}
            aria-label="Open the projects page"
          >
            <span
              className="absolute flex flex-col items-center justify-center text-center px-6"
              style={{ inset: 2, clipPath: HEX_CLIP, background: "color-mix(in srgb, var(--ink) 82%, #2a1c06)" }}
            >
              <span className="font-display text-[13.5px] tracking-[0.14em]" style={{ color: accent }}>
                ALL CELLS LIVE IN /PROJECTS
              </span>
              <span className="prose-hk text-[11px] mt-2 leading-snug">
                The full workshop is filed under projects — repos, teardown
                notes and all.
              </span>
            </span>
          </button>
        </div>

        <p className="prose-hk text-[12.5px] mt-12 text-center opacity-70 max-w-xl mx-auto">
          The dashed tags are placeholders, on purpose: each cell is named and
          described, but no repository link is faked. Where a real repo
          exists, it replaces the tag; where one does not, the cell stays
          honest about being a shelf waiting for its jar.
        </p>

        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <button
            onClick={() => go("/blog")}
            className="hk-frame px-7 py-3.5 font-display text-[12.5px] tracking-[0.18em] hover:bg-white/5 transition-colors"
            style={{ color: "var(--bone)" }}
          >
            READ THE JOURNAL
          </button>
          <button
            onClick={() => go("/")}
            className="hk-frame px-7 py-3.5 font-display text-[12.5px] tracking-[0.18em] hover:bg-white/5 transition-colors"
            style={{ color: "var(--bone)" }}
          >
            THE WORLD MAP
          </button>
        </div>

        {!isHome && (
          <div className="mt-10 text-center">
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
