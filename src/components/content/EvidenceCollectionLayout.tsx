"use client";

import { useTravel } from "@/components/world/TransitionDirector";
import { useAudio } from "@/lib/audio/AudioProvider";
import type { RegionConfig } from "@/lib/types";

/**
 * Layer 09 — Godhome: the skill and evidence collection.
 * A demonstrated-capabilities gallery where every claimed skill links to
 * supporting evidence — a writeup, a repository, or a report. Evidence
 * links below are REPLACE placeholders until real artifacts are published.
 * Composition notes: hollowknight.wiki/w/Godhome (CC BY-SA text,
 * paraphrased) — original copy only, no game assets.
 */

interface EvidenceChip {
  kind: string;
  label: string;
}

interface Capability {
  numeral: string;
  name: string;
  note: string;
  evidence: EvidenceChip[];
}

const CAPABILITIES: Capability[] = [
  {
    numeral: "I",
    name: "WEB SECURITY",
    note: "Manual testing across the OWASP Top 10 — injection classes, broken access control, authentication and session flows.",
    evidence: [
      { kind: "WRITEUP", label: "REPLACE — writeup link" },
      { kind: "REPORT", label: "REPLACE — report excerpt" },
    ],
  },
  {
    numeral: "II",
    name: "API SECURITY",
    note: "REST and GraphQL testing: object-level authorization, broken authentication, and the logic gaps between endpoints.",
    evidence: [
      { kind: "WRITEUP", label: "REPLACE — writeup link" },
      { kind: "REPO", label: "REPLACE — test collection" },
    ],
  },
  {
    numeral: "III",
    name: "AUTOMATION",
    note: "Python and Bash pipelines, nuclei templates and recon tooling — built to be read as well as run.",
    evidence: [
      { kind: "REPO", label: "REPLACE — repository link" },
    ],
  },
  {
    numeral: "IV",
    name: "REPORTING",
    note: "Findings written to be fixed: clear reproduction steps, demonstrated impact, and remediation the reader can act on.",
    evidence: [
      { kind: "REPORT", label: "REPLACE — sample report" },
      { kind: "WRITEUP", label: "REPLACE — writing on reporting" },
    ],
  },
];

export default function EvidenceCollectionLayout({ config, isHome }: { config: RegionConfig; isHome?: boolean }) {
  const { travel } = useTravel();
  const { playSfx } = useAudio();

  const go = (href: string) => {
    playSfx("journal");
    travel(href);
  };
  const jump = (id: string) => {
    playSfx("journal");
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section id="capabilities" className="min-h-dvh flex flex-col justify-center px-6 md:px-14 pt-24 pb-28">
      <div className="max-w-6xl mx-auto w-full">
        <p className="region-eyebrow mb-4">{config.number} · {config.name} — the summit of proof</p>
        <h1 className="region-title">EVIDENCE COLLECTION</h1>
        <p className="prose-hk mt-5 max-w-3xl">
          This room holds one rule, and the whole gallery is built around it:{" "}
          <strong>claims without evidence stay outside this room.</strong> Every
          capability listed below chains to something a reader can open — a
          writeup, a repository, a report. Where the artifact is not published
          yet, the slot is left visibly empty instead of filled with a claim.
        </p>
        <div className="hk-rule my-8 max-w-xl" />

        {/* capability tiers — each row links to its evidence */}
        <div className="flex flex-col gap-5">
          {CAPABILITIES.map((cap, i) => (
            <div
              key={cap.name}
              className="hk-frame p-5 md:p-6 grid md:grid-cols-[auto_1fr_auto] gap-5 items-center hover:bg-white/5 transition-colors"
              style={{ marginLeft: `${i * 14}px` }}
            >
              <p
                className="font-display text-[30px] leading-none text-center md:w-14"
                style={{ color: config.palette.accent, opacity: 0.85 }}
              >
                {cap.numeral}
              </p>
              <div>
                <h2 className="font-display text-[17px] tracking-[0.1em]" style={{ color: "var(--bone)" }}>
                  {cap.name}
                </h2>
                <p className="prose-hk text-[14.5px] mt-1.5">{cap.note}</p>
              </div>
              <div className="flex flex-col gap-2 md:items-end">
                {/* placeholder evidence links: replace href + label with real artifacts */}
                {cap.evidence.map((ev) => (
                  <a
                    key={ev.label}
                    href="#capabilities"
                    title="Placeholder — replace with the real evidence link"
                    className="inline-flex items-center gap-2 px-3 py-1.5 border border-dashed font-display text-[11px] tracking-[0.14em] hover:bg-white/5 transition-colors"
                    style={{ borderColor: config.palette.accent, color: config.palette.accent }}
                  >
                    <span className="region-eyebrow !text-[9px]">{ev.kind}</span>
                    <span>{ev.label}</span>
                  </a>
                ))}
              </div>
            </div>
          ))}
        </div>

        <p className="prose-hk text-[13.5px] mt-7">
          The dashed links are slots, not claims: each one is marked REPLACE and
          will point to a published writeup, repository or report as the work is
          cleared for disclosure. A tier without evidence stays visibly unfinished —
          that is the point of the room.
        </p>

        <nav className="flex flex-wrap gap-4 mt-10" aria-label="Evidence gallery navigation">
          <button
            onClick={() => jump("capabilities")}
            className="hk-frame px-6 py-3 font-display text-[12.5px] tracking-[0.18em] hover:bg-white/5 transition-colors"
            style={{ color: "var(--bone)" }}
          >
            RE-ENTER THE GALLERY
          </button>
          <button
            onClick={() => go("/blog")}
            className="hk-frame px-6 py-3 font-display text-[12.5px] tracking-[0.18em] hover:bg-white/5 transition-colors"
            style={{ color: "var(--bone)" }}
          >
            READ THE WRITEUPS
          </button>
        </nav>

        {!isHome && (
          <div className="mt-10">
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
