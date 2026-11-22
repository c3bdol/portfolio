"use client";

import { useTravel } from "@/components/world/TransitionDirector";
import { useAudio } from "@/lib/audio/AudioProvider";
import type { RegionConfig } from "@/lib/types";

/**
 * Layer 09 — Fungal Wastes: mushroom-platform experiment gallery.
 * Lab entries stand on mushroom-cap platforms staggered across the floor,
 * each cap a different size and tilt the way the wastes grow them; every
 * experiment note ends with the fix, because breaking without mending
 * teaches half the lesson.
 * Composition notes: hollowknight.wiki/w/Fungal_Wastes (CC BY-SA,
 * paraphrased) — no game art reproduced.
 */

interface LabPlatform {
  id: string;
  tag: string;
  title: string;
  body: string;
  fix: string;
  tilt: string;
  shift: string;
  capWidth: number;
  capColor: string;
  stemColor: string;
}

const LABS: LabPlatform[] = [
  {
    id: "sqli",
    tag: "PLATFORM 01 · INJECTION RANGE",
    title: "SQL injection range",
    body: "A deliberately vulnerable app rebuilt for safe practice: login forms, search fields and order lookups that break in the classic ways. Payloads are aimed at a local target only, and every run is written down before the next.",
    fix: "Fix filed: parameterized queries and a least-privilege database user close each injection path.",
    tilt: "rotate(-1.2deg)",
    shift: "",
    capWidth: 150,
    capColor: "#7a3f70",
    stemColor: "#2c1a34",
  },
  {
    id: "ssti",
    tag: "PLATFORM 02 · TEMPLATE RANGE",
    title: "SSTI practice range",
    body: "Template injection on a bouncing platform: user input lands inside render templates, and the exercise is proving impact before claiming it — probe, confirm, then explain the chain in plain words.",
    fix: "Fix filed: sandboxed engines and strict autoescaping end each experiment on purpose, not by luck.",
    tilt: "rotate(1.4deg)",
    shift: "md:mt-14",
    capWidth: 120,
    capColor: "#8a4a5e",
    stemColor: "#33203c",
  },
  {
    id: "auth",
    tag: "PLATFORM 03 · TRUST RANGE",
    title: "Auth-bypass range",
    body: "Broken authentication flows rebuilt for practice: forgotten checks, predictable reset tokens and session handling that trusts the client. Each attempt ends with the server-side control that should have answered first.",
    fix: "Fix filed: authorization re-checked server-side on every route; tokens single-use and expiring.",
    tilt: "rotate(-0.8deg)",
    shift: "md:mt-6",
    capWidth: 135,
    capColor: "#6e5a8a",
    stemColor: "#2c1a34",
  },
];

function MushroomCap({ width, capColor, stemColor }: { width: number; capColor: string; stemColor: string }) {
  return (
    <svg width={width} height={Math.round(width * 0.42)} viewBox="0 0 140 60" aria-hidden className="mx-auto">
      <path d="M8 46 C 18 16 50 6 70 6 C 90 6 122 16 132 46 C 110 56 30 56 8 46 Z" fill={capColor} />
      <ellipse cx="70" cy="47" rx="62" ry="6" fill={stemColor} />
      <path d="M8 46 C 18 16 50 6 70 6 C 90 6 122 16 132 46" fill="none" stroke="#f0e6d0" strokeOpacity="0.25" strokeWidth="2" />
      <circle cx="46" cy="24" r="5" fill="#f4ecd8" opacity="0.18" />
      <circle cx="86" cy="18" r="4" fill="#f4ecd8" opacity="0.14" />
      <circle cx="102" cy="30" r="3.4" fill="#f4ecd8" opacity="0.16" />
    </svg>
  );
}

export default function MushroomGalleryLayout({ config, isHome }: { config: RegionConfig; isHome?: boolean }) {
  const { travel } = useTravel();
  const { playSfx } = useAudio();
  const accent = config.palette.accent;

  return (
    <section className="min-h-dvh relative px-6 md:px-14 pt-24 pb-28">
      <div className="max-w-6xl mx-auto w-full">
        <p className="region-eyebrow mb-4">
          {config.number} · {config.name} — the spore ranges
        </p>
        <h1 className="region-title">LABS AMONG THE MUSHROOMS</h1>
        <p className="prose-hk mt-5 max-w-2xl">
          The wastes grow practice grounds the way they grow platforms: uneven, springy, honest
          about the fall. Each lab below is a deliberately vulnerable rebuild kept for practice —
          and every experiment note ends with a fix, because breaking without mending teaches
          half the lesson.
        </p>
        <div className="hk-rule my-10" />

        {/* the experiment gallery */}
        <div id="labs" className="scroll-mt-24">
          <div className="grid md:grid-cols-3 gap-10 md:gap-12">
            {LABS.map((lab) => (
              <div key={lab.id} className={lab.shift} style={{ transform: lab.tilt }}>
                <div className="hk-frame p-6">
                  <p className="region-eyebrow mb-3" style={{ color: accent }}>
                    {lab.tag}
                  </p>
                  <h2
                    className="font-display text-[clamp(18px,2.2vw,24px)] tracking-[0.06em]"
                    style={{ color: "var(--bone)" }}
                  >
                    {lab.title}
                  </h2>
                  <p className="prose-hk mt-3">{lab.body}</p>
                  <p className="mt-4 text-[13.5px] leading-relaxed" style={{ color: accent }}>
                    {lab.fix}
                  </p>
                </div>
                <div className="mt-5" aria-hidden>
                  <MushroomCap width={lab.capWidth} capColor={lab.capColor} stemColor={lab.stemColor} />
                </div>
              </div>
            ))}
          </div>

          {/* tutorials lectern */}
          <div className="mt-20 hk-frame p-8 mx-auto text-center" style={{ maxWidth: 640 }}>
            <p className="region-eyebrow mb-3" style={{ color: accent }}>
              SPORE LECTERNS · SECURITY TUTORIALS
            </p>
            <p className="prose-hk mb-6">
              Walkthroughs written as field notes: how a class of bug works, how it is found, and
              how it is closed — readable before touching a single range.
            </p>
            <button
              onClick={() => { playSfx("journal"); travel("/blog"); }}
              className="hk-frame px-8 py-4 font-display text-[13px] tracking-[0.2em] hover:bg-white/5 transition-colors"
              style={{ color: "var(--bone)" }}
            >
              READ THE TUTORIALS — OPEN THE JOURNAL
            </button>
          </div>
          <div className="mt-6 mb-2 flex justify-center" aria-hidden>
            <MushroomCap width={210} capColor="#7a3f70" stemColor="#241530" />
          </div>

          <div className="mt-8 flex justify-center">
            <button
              onClick={() => { playSfx("journal"); travel("/"); }}
              className="font-display text-[12px] tracking-[0.22em] hover:opacity-80 transition-opacity"
              style={{ color: "var(--dim)" }}
            >
              RETURN TO THE MAP
            </button>
          </div>
        </div>
      </div>
      {!isHome && null}
    </section>
  );
}
