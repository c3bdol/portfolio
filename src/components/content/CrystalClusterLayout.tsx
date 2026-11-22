"use client";

import { useTravel } from "@/components/world/TransitionDirector";
import { useAudio } from "@/lib/audio/AudioProvider";
import type { RegionConfig } from "@/lib/types";

/**
 * Layer 09 — Crystal Peak: interactive crystal skill collection.
 * Skill categories stand as crystal clusters cut straight out of the claim —
 * each plate names where a tool is actually used, and every claim is meant to
 * end in a link, never in a percentage. Composition notes:
 * hollowknight.wiki/w/Crystal_Peak (CC BY-SA, paraphrased) — no game art reproduced.
 */

interface Cluster {
  id: string;
  tag: string;
  title: string;
  blurb: string;
  tools: string[];
  lift: number;
}

const CLUSTERS: Cluster[] = [
  {
    id: "web",
    tag: "CLUSTER I · WEB SECURITY",
    title: "The web veins",
    blurb: "The deepest working in the mine — manual web testing on real targets, scoped and authorized.",
    tools: [
      "Burp Suite — daily driver for manual web testing",
      "OWASP Top 10 — consulted on every engagement, not recited",
      "Browser dev tools — first responder for client-side oddities",
    ],
    lift: 0,
  },
  {
    id: "api",
    tag: "CLUSTER II · API SECURITY",
    title: "The crystal arteries",
    blurb: "Where machines talk to machines — the conversation is where the assumptions leak.",
    tools: [
      "REST & GraphQL testing — endpoints mapped before they are trusted",
      "Auth flows — OAuth2 and JWT handling traced request by request",
      "Object-level authorization — every ID asked who may read it",
    ],
    lift: 24,
  },
  {
    id: "mobile",
    tag: "CLUSTER III · MOBILE SECURITY",
    title: "The pocket shafts",
    blurb: "A newer working, dug carefully — client-side logic on devices that guard their secrets.",
    tools: [
      "Android analysis — static review of APKs before dynamic work",
      "MobSF — quick triage before the manual pass",
      "Frida — hooks for dynamic checks, still learning the seams",
    ],
    lift: 8,
  },
  {
    id: "scripting",
    tag: "CLUSTER IV · PROGRAMMING & SCRIPTING",
    title: "The tool forge",
    blurb: "A pick is only as good as the hands that regrind it — small tools, kept sharp and versioned.",
    tools: [
      "Python / Bash automation — for recon and reporting chores",
      "Nuclei — templates written when a pattern repeats",
      "Small utilities — helpers kept in version control",
    ],
    lift: 28,
  },
  {
    id: "dfir",
    tag: "CLUSTER V · DFIR",
    title: "The core sample",
    blurb: "Reading what happened from what was left behind — the slowest work and the most honest.",
    tools: [
      "Memory analysis & timelines — reconstruction over guesswork",
      "ForensIQ — graduation project; the case study lives in the palace",
      "Artifact correlation — tool output never taken at face value",
    ],
    lift: 14,
  },
];

export default function CrystalClusterLayout({ config, isHome }: { config: RegionConfig; isHome?: boolean }) {
  const { travel } = useTravel();
  const { playSfx } = useAudio();
  const accent = config.palette.accent;

  return (
    <section className="min-h-dvh relative px-6 md:px-14 pt-24 pb-28">
      <div className="max-w-5xl mx-auto w-full">
        <p className="region-eyebrow mb-4">
          {config.number} · {config.name} — tools cut sharp, kept sharper
        </p>
        <h1 className="region-title">SKILLS MINED, NOT CLAIMED</h1>
        <p className="prose-hk mt-5 max-w-2xl">
          Every category below comes from real work. Nothing here is graded in
          percentages — <strong>a skill either carries evidence or stays unlisted</strong>. Each plate names where a
          tool is actually used, and each claim ends in a writeup, a repo, or a report.
        </p>
        <div className="hk-rule my-10" />

        {/* the crystal cluster field */}
        <div id="skills" className="scroll-mt-24 grid md:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-12">
          {CLUSTERS.map((c) => (
            <article
              key={c.id}
              className="hk-frame p-6 flex flex-col"
              style={{ transform: `translateY(${c.lift}px)` }}
            >
              <p className="region-eyebrow mb-3" style={{ color: accent }}>
                {c.tag}
              </p>
              <h2
                className="font-display text-[clamp(18px,2.2vw,24px)] tracking-[0.07em]"
                style={{ color: "var(--bone)" }}
              >
                {c.title}
              </h2>
              <p className="prose-hk mt-2 text-[15px]">{c.blurb}</p>
              <ul className="mt-4 space-y-2.5">
                {c.tools.map((t) => (
                  <li key={t} className="prose-hk text-[14px] flex gap-2">
                    <span aria-hidden style={{ color: accent }}>
                      ◆
                    </span>
                    <span>{t}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}

          {/* the evidence plate */}
          <article className="hk-frame p-6 flex flex-col justify-center" style={{ transform: "translateY(20px)" }}>
            <p className="region-eyebrow mb-3" style={{ color: accent }}>
              CORE SAMPLE · POLICY
            </p>
            <h2
              className="font-display text-[clamp(18px,2.2vw,24px)] tracking-[0.07em]"
              style={{ color: "var(--bone)" }}
            >
              Evidence over percentages
            </h2>
            <p className="prose-hk mt-3 text-[15px]">
              Skill bars say nothing about how a finding was actually earned. The proof lives in the
              journal and the project halls — read a writeup, walk a lab, then judge the edge.
            </p>
            <div className="hk-rule my-4" />
            <button
              onClick={() => { playSfx("journal"); travel("/blog"); }}
              className="text-left text-[11px] tracking-[0.2em] uppercase underline-offset-4 hover:underline"
              style={{ color: "var(--soul)" }}
            >
              Open the journal →
            </button>
          </article>
        </div>

        {/* onward travel */}
        <div className="mt-20 flex flex-wrap justify-center gap-4">
          <button
            onClick={() => { playSfx("journal"); travel("/resting-grounds"); }}
            className="hk-frame px-8 py-4 font-display text-[13px] tracking-[0.2em] hover:bg-white/5 transition-colors"
            style={{ color: "var(--bone)" }}
          >
            ONWARD TO THE RESTING GROUNDS — EDUCATION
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
