"use client";

import { useTravel } from "@/components/world/TransitionDirector";
import { useAudio } from "@/lib/audio/AudioProvider";
import type { RegionConfig } from "@/lib/types";

/**
 * Layer 09 — Royal Waterways: technical pipes-and-flow composition.
 * Architecture notes travel along a drawn pipeline — four connected nodes,
 * each an hk-frame plate hanging off a junction with SVG connector lines.
 * Composition notes after hollowknight.wiki/w/Royal_Waterways (CC BY-SA,
 * paraphrased) — no game art reproduced.
 */

const NODES = [
  {
    id: "intake",
    tag: "NODE 01 · INTAKE",
    title: "Backend engineering",
    body: "The machinery under the floor: service boundaries, queues and the data flows between them — pipes nobody praises until they stop flowing. Notes are added here as the work ships.",
  },
  {
    id: "pump",
    tag: "NODE 02 · PUMP STATION",
    title: "Automation",
    body: "Valves that open themselves: scripts and pipelines that run the checks, sweep the recon and keep repetitive work honest. If a task happens twice, it earns a wheel of its own.",
  },
  {
    id: "junction",
    tag: "NODE 03 · JUNCTION",
    title: "Application architecture",
    body: "Junction maps drawn before the water moves: modules, contracts and boundaries sketched first, so the diagram argues with the plan instead of the deadline.",
  },
  {
    id: "outflow",
    tag: "NODE 04 · OUTFLOW",
    title: "Technical implementation",
    body: "Where drawings meet stone: implementation notes, tradeoffs taken, and the small mends that keep a channel flowing after launch.",
  },
];

export default function PipesFlowLayout({ config, isHome }: { config: RegionConfig; isHome?: boolean }) {
  const { travel } = useTravel();
  const { playSfx } = useAudio();
  const accent = config.palette.accent;

  return (
    <section className="min-h-dvh relative px-6 md:px-14 pt-24 pb-28">
      <div className="max-w-4xl mx-auto w-full">
        <p className="region-eyebrow mb-4">
          {config.number} · {config.name} — infrastructure under the rain
        </p>
        <h1 className="region-title">PIPES, VALVES &amp; FLOW</h1>
        <p className="prose-hk mt-5 max-w-2xl">
          Beneath the capital&apos;s rain, stone channels and honest pipe-work kept the water
          moving. This floor collects the same trade in software — the infrastructure, the
          flow, and every junction where a decision meets a pipe.
        </p>
        <div className="hk-rule my-10" />

        {/* the pipeline: connected junction nodes */}
        <div id="engineering" className="relative">
          {/* intake cap */}
          <div className="w-16 flex justify-center" aria-hidden>
            <svg width="64" height="26" viewBox="0 0 64 26">
              <rect x="24" y="0" width="16" height="26" fill="#1c2317" />
              <rect x="18" y="0" width="28" height="8" rx="3" fill="#262f1d" />
            </svg>
          </div>
          <ol className="mt-1">
            {NODES.map((node, i) => {
              const isLast = i === NODES.length - 1;
              return (
                <li key={node.id} className="grid grid-cols-[64px_1fr] gap-4 md:gap-7 pb-14 last:pb-0">
                  {/* junction column: valve wheel + SVG connector line to the next plate */}
                  <div className="flex flex-col items-center" aria-hidden>
                    <svg width="64" height="44" viewBox="0 0 64 44" className="shrink-0">
                      <rect x="25" y="0" width="14" height="44" fill="#1c2317" />
                      <circle cx="32" cy="22" r="14" fill="none" stroke={accent} strokeOpacity="0.75" strokeWidth="3.5" />
                      <path
                        d="M32 8 L32 36 M18 22 L46 22 M22.5 12.5 L41.5 31.5 M22.5 31.5 L41.5 12.5"
                        stroke={accent}
                        strokeOpacity="0.5"
                        strokeWidth="2.5"
                      />
                      <circle cx="32" cy="22" r="4.5" fill={accent} fillOpacity="0.85" />
                    </svg>
                    <svg className="w-[64px] flex-1 min-h-[40px]" viewBox="0 0 64 100" preserveAspectRatio="none">
                      <path
                        d="M32 0 L32 10 Q32 18 40 18 L64 18"
                        fill="none"
                        stroke={accent}
                        strokeOpacity="0.4"
                        strokeWidth="2"
                        vectorEffect="non-scaling-stroke"
                      />
                      <line
                        x1="32"
                        y1="18"
                        x2="32"
                        y2={isLast ? 42 : 100}
                        stroke={accent}
                        strokeOpacity="0.4"
                        strokeWidth="2"
                        vectorEffect="non-scaling-stroke"
                      />
                      {isLast && (
                        <path
                          d="M24 42 L40 42 M32 34 L32 50"
                          stroke={accent}
                          strokeOpacity="0.8"
                          strokeWidth="2.5"
                          vectorEffect="non-scaling-stroke"
                        />
                      )}
                    </svg>
                  </div>
                  {/* node plate */}
                  <div className="hk-frame p-6 md:p-8">
                    <p className="region-eyebrow mb-3" style={{ color: accent }}>
                      {node.tag}
                    </p>
                    <h2
                      className="font-display text-[clamp(19px,2.4vw,26px)] tracking-[0.08em]"
                      style={{ color: "var(--bone)" }}
                    >
                      {node.title}
                    </h2>
                    <p className="prose-hk mt-3">{node.body}</p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>

        {/* outflow: link plate to the projects wing */}
        <div className="mt-12 flex flex-col items-center">
          <svg width="240" height="30" viewBox="0 0 240 30" aria-hidden className="mb-4">
            <rect x="0" y="9" width="206" height="12" fill="#1c2317" />
            <rect x="28" y="5" width="10" height="20" fill="#1c2317" />
            <rect x="120" y="5" width="10" height="20" fill="#1c2317" />
            <path d="M206 9 L232 15 L206 21 Z" fill={accent} fillOpacity="0.5" />
          </svg>
          <button
            onClick={() => { playSfx("journal"); travel("/projects"); }}
            className="hk-frame px-8 py-4 font-display text-[13px] tracking-[0.2em] hover:bg-white/5 transition-colors"
            style={{ color: "var(--bone)" }}
          >
            FOLLOW THE OUTFLOW — VIEW PROJECTS
          </button>
        </div>
      </div>
      {!isHome && null}
    </section>
  );
}
