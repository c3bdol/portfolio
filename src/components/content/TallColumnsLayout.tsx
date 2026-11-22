"use client";

import { useTravel } from "@/components/world/TransitionDirector";
import { useAudio } from "@/lib/audio/AudioProvider";
import type { RegionConfig } from "@/lib/types";

/**
 * Layer 09 — City of Tears: tall editorial research columns.
 * Research stands as three gothic tower shafts — vulnerability analysis,
 * security investigations, and writeups — each holding its long-form entries
 * under a warm lamp, with rain-gloss hairlines running down the stone.
 * Composition notes: hollowknight.wiki/w/City_of_Tears (CC BY-SA, paraphrased)
 * — no game art reproduced.
 */

interface Entry {
  title: string;
  meta: string;
  teaser: string;
}

interface Column {
  id: string;
  roman: string;
  title: string;
  charter: string;
  entries: Entry[];
}

const COLUMNS: Column[] = [
  {
    id: "vuln-analysis",
    roman: "COLUMN I",
    title: "Vulnerability analysis",
    charter: "Full chains and root causes — how small logic gaps compound into real impact.",
    entries: [
      {
        title: "First full-chain analysis — in the workshop",
        meta: "unpublished · vulnerability analysis · — min",
        teaser: "A chain from a minor flaw to real access, reconstructed step by step.",
      },
      {
        title: "Authentication bypass study — being drafted",
        meta: "unpublished · vulnerability analysis · — min",
        teaser: "Where session assumptions break, and how the break was proven safely.",
      },
    ],
  },
  {
    id: "investigations",
    roman: "COLUMN II",
    title: "Security investigations",
    charter: "Method over luck — scoping, pivoting and documenting a hunt from first request to root cause.",
    entries: [
      {
        title: "Misconfiguration hunt — field notes",
        meta: "unpublished · security investigations · — min",
        teaser: "Notes from a systematic sweep across a target's forgotten surfaces.",
      },
      {
        title: "Mobile case file — in progress",
        meta: "unpublished · security investigations · — min",
        teaser: "Static and dynamic traces from an app that talked more than it should.",
      },
    ],
  },
  {
    id: "writeups",
    roman: "COLUMN III",
    title: "Writeups",
    charter: "Everything finished gets written down — CTF boards, labs and event reports, win or lose.",
    entries: [
      {
        title: "First CTF writeup — queued for the journal",
        meta: "unpublished · writeups · — min",
        teaser: "The board, the breakthrough, and the wrong turns that taught the most.",
      },
      {
        title: "Lab notes: from exploit to fix",
        meta: "unpublished · writeups · — min",
        teaser: "Each lab closes with the mend — breaking without mending teaches half.",
      },
    ],
  },
];

function ColumnOrnament({ accent }: { accent: string }) {
  return (
    <svg width="120" height="44" viewBox="0 0 120 44" aria-hidden className="mx-auto">
      {/* gothic arch */}
      <path d="M18 44 L18 22 Q60 -8 102 22 L102 44" fill="none" stroke="var(--hairline-strong)" strokeWidth="1.6" />
      <path d="M30 44 L30 26 Q60 4 90 26 L90 44" fill="none" stroke="var(--hairline)" strokeWidth="1.2" />
      {/* the lamp in the arch */}
      <path d="M60 12 L60 20" stroke="#1a2836" strokeWidth="2.4" />
      <circle cx="60" cy="24" r="5" fill="#ffd98a" className="boss-pulse" />
      <circle cx="60" cy="24" r="11" fill="#ffd98a" opacity="0.16" />
      {/* rain gloss below */}
      <path d="M52 36 L51 44 M68 34 L67 44" stroke={accent} strokeWidth="1.4" opacity="0.4" />
    </svg>
  );
}

export default function TallColumnsLayout({ config, isHome }: { config: RegionConfig; isHome?: boolean }) {
  const { travel } = useTravel();
  const { playSfx } = useAudio();
  const accent = config.palette.accent;

  return (
    <section className="min-h-dvh relative px-6 md:px-14 pt-24 pb-28">
      <div className="max-w-6xl mx-auto w-full">
        <p className="region-eyebrow mb-4">
          {config.number} · {config.name} — research filed beneath the rain
        </p>
        <h1 className="region-title">ARCHIVED BENEATH THE RAIN</h1>
        <p className="prose-hk mt-5 max-w-2xl">
          This archive holds three columns of long-form research, one per category.
          <strong>Entries are engraved only when published</strong> — the rain never stops, and
          neither does the filing.
        </p>
        <div className="hk-rule my-10" />

        {/* three gothic research columns */}
        <div className="grid md:grid-cols-3 gap-6">
          {COLUMNS.map((col) => (
            <article key={col.id} className="hk-frame p-6 flex flex-col min-h-[560px]">
              <div className="mb-5" aria-hidden>
                <ColumnOrnament accent={accent} />
              </div>
              <p className="region-eyebrow mb-2 text-center" style={{ color: accent }}>
                {col.roman}
              </p>
              <h2
                className="font-display text-[clamp(17px,2vw,22px)] tracking-[0.02em] text-center"
                style={{ color: "var(--bone)" }}
              >
                {col.title}
              </h2>
              <p className="prose-hk mt-3 text-[14px]">{col.charter}</p>
              <div className="hk-rule my-5" />

              {/* entries held in the shaft */}
              <div className="flex-1 space-y-6">
                {col.entries.map((e) => (
                  <div key={e.title}>
                    <div className="text-[10.5px] tracking-[0.16em] uppercase mb-1.5" style={{ color: "var(--dim)" }}>
                      {e.meta}
                    </div>
                    <div className="font-display text-[15px] tracking-[0.04em]" style={{ color: "var(--bone)" }}>
                      {e.title}
                    </div>
                    <p className="prose-hk text-[13.5px] mt-1">{e.teaser}</p>
                  </div>
                ))}
              </div>

              <button
                onClick={() => { playSfx("journal"); travel("/blog"); }}
                className="mt-6 text-[11px] tracking-[0.2em] uppercase underline-offset-4 hover:underline self-start"
                style={{ color: "var(--soul)" }}
              >
                Open the journal →
              </button>
            </article>
          ))}
        </div>

        <p className="prose-hk text-[13px] mt-8 max-w-2xl">
          Dates and reading times are engraved at publication. Unpublished entries stay visible on
          purpose — work in progress is still work, and the journal links above lead to everything
          already filed.
        </p>

        {/* onward travel */}
        <div className="mt-12 flex flex-wrap justify-center gap-4">
          <button
            onClick={() => { playSfx("journal"); travel("/royal-waterways"); }}
            className="hk-frame px-8 py-4 font-display text-[13px] tracking-[0.2em] hover:bg-white/5 transition-colors"
            style={{ color: "var(--bone)" }}
          >
            DESCEND TO THE ROYAL WATERWAYS — ENGINEERING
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
