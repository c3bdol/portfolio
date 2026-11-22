"use client";

import { useTravel } from "@/components/world/TransitionDirector";
import { useAudio } from "@/lib/audio/AudioProvider";
import type { RegionConfig } from "@/lib/types";

/**
 * Layer 09 — Colosseum of Fools: the arena challenge archive.
 * CTF entries are recorded like trials on a board: platform, category,
 * difficulty exactly as the platform recorded it, a writeup link, and the
 * skills demonstrated. Sample rows below are REPLACE placeholders — no
 * invented rankings, no self-assigned difficulty labels.
 * Composition notes: hollowknight.wiki/w/Colosseum_of_Fools
 * (CC BY-SA text, paraphrased) — original copy only, no game assets.
 */

interface TrialRow {
  id: string;
  platform: string;
  category: string;
  difficulty: string;
  writeup: string;
  skills: string;
}

const SAMPLE_ROWS: TrialRow[] = [
  { id: "trial-01", platform: "REPLACE — platform name", category: "REPLACE — web / crypto / pwn", difficulty: "REPLACE — as listed by the platform", writeup: "REPLACE — writeup link", skills: "REPLACE — what the solve demonstrates" },
  { id: "trial-02", platform: "REPLACE — platform name", category: "REPLACE — forensics / reversing", difficulty: "REPLACE — as listed by the platform", writeup: "REPLACE — writeup link", skills: "REPLACE — what the solve demonstrates" },
  { id: "trial-03", platform: "REPLACE — platform name", category: "REPLACE — misc / osint", difficulty: "REPLACE — as listed by the platform", writeup: "REPLACE — writeup link", skills: "REPLACE — what the solve demonstrates" },
];

export default function ArenaArchiveLayout({ config, isHome }: { config: RegionConfig; isHome?: boolean }) {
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
    <section id="ctf" className="min-h-dvh flex flex-col justify-center px-6 md:px-14 pt-24 pb-28">
      <div className="max-w-6xl mx-auto w-full">
        <p className="region-eyebrow mb-4">{config.number} · {config.name} — the trial record</p>
        <h1 className="region-title">ARENA CHALLENGE ARCHIVE</h1>
        <p className="prose-hk mt-5 max-w-3xl">
          Every entry on this board was fought in the open. The crowd here grades
          nothing on promises: each row records the <strong>platform</strong>, the{" "}
          <strong>category</strong>, the difficulty <strong>exactly as the platform listed
          it</strong>, a writeup anyone can check, and the skills the solve actually
          exercised. Nothing is ranked by hand — the record speaks.
        </p>
        <div className="hk-rule my-8 max-w-xl" />

        {/* trial board */}
        <div className="hk-frame p-6 md:p-8">
          <div className="flex items-center justify-between flex-wrap gap-3 mb-6">
            <p className="region-eyebrow">TRIAL BOARD — CAPTURE THE FLAG</p>
            <button
              onClick={() => jump("ctf")}
              className="hk-frame px-4 py-2 font-display text-[11px] tracking-[0.18em] hover:bg-white/5 transition-colors"
              style={{ color: "var(--bone)" }}
            >
              RESCAN THE BOARD
            </button>
          </div>

          {/* column legend */}
          <div
            className="hidden md:grid gap-3 pb-3 mb-3 border-b"
            style={{
              gridTemplateColumns: "1.1fr 1.1fr 1.3fr 1.2fr 1.5fr",
              borderColor: "var(--hairline)",
            }}
          >
            {["PLATFORM", "CATEGORY", "DIFFICULTY (AS RECORDED)", "WRITEUP", "SKILLS"].map((h) => (
              <p key={h} className="region-eyebrow !text-[10px]">{h}</p>
            ))}
          </div>

          <div className="flex flex-col gap-4">
            {SAMPLE_ROWS.map((row) => (
              <div
                key={row.id}
                className="grid md:grid-cols-[1.1fr_1.1fr_1.3fr_1.2fr_1.5fr] gap-3 p-4 border-l-2 hover:bg-white/5 transition-colors"
                style={{ borderColor: config.palette.accent, background: "rgba(232,168,96,0.04)" }}
              >
                <p className="font-display text-[13px] tracking-[0.06em]" style={{ color: "var(--bone)" }}>{row.platform}</p>
                <p className="prose-hk text-[13px]">{row.category}</p>
                <p className="prose-hk text-[13px]">{row.difficulty}</p>
                {/* placeholder link: replace href with the real writeup when published */}
                <a
                  href="#ctf"
                  className="prose-hk text-[13px] underline underline-offset-4 hover:opacity-80 transition-opacity"
                  style={{ color: config.palette.accent }}
                  title="Placeholder — replace with the real writeup link"
                >
                  {row.writeup}
                </a>
                <p className="prose-hk text-[13px]">{row.skills}</p>
                <p className="md:col-span-5 region-eyebrow !text-[10px]" style={{ color: config.palette.accent }}>
                  EMPTY SLOT — REPLACE with completed challenges
                </p>
              </div>
            ))}
          </div>

          <p className="prose-hk text-[13.5px] mt-6">
            The three rows above are placeholders. REPLACE each with a completed
            challenge and its writeup; copy the difficulty label verbatim from the
            platform rather than grading it yourself. The crowd respects an honest board.
          </p>
        </div>

        {/* navigation */}
        <nav className="flex flex-wrap gap-4 mt-10" aria-label="Arena archive navigation">
          <button
            onClick={() => go("/blog")}
            className="hk-frame px-6 py-3 font-display text-[12.5px] tracking-[0.18em] hover:bg-white/5 transition-colors"
            style={{ color: "var(--bone)" }}
          >
            OPEN THE JOURNAL
          </button>
          <button
            onClick={() => go("/projects")}
            className="hk-frame px-6 py-3 font-display text-[12.5px] tracking-[0.18em] hover:bg-white/5 transition-colors"
            style={{ color: "var(--bone)" }}
          >
            VIEW PROJECTS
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
