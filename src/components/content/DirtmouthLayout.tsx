"use client";

import MaskBreakup from "@/components/content/MaskBreakup";
import { useTravel } from "@/components/world/TransitionDirector";
import { useAudio } from "@/lib/audio/AudioProvider";
import type { LayoutProps } from "@/components/content/registry";

/**
 * Layer 09 — Dirtmouth: cinematic character-centered introduction.
 */
export default function DirtmouthLayout({ extras }: LayoutProps) {
  const { travel } = useTravel();
  const { playSfx } = useAudio();
  const latest = extras?.latestPosts ?? [];

  const links = [
    { href: "/", label: "BACK TO HOME", sfx: "journal" as const },
    { href: "/blog", label: "READ THE JOURNAL", sfx: "journal" as const },
    { href: "/projects", label: "VIEW PROJECTS", sfx: "journal" as const },
  ];

  return (
    <section className="min-h-dvh flex flex-col justify-center px-6 md:px-14 pt-24 pb-28">
      <div className="max-w-6xl mx-auto w-full grid md:grid-cols-[1.25fr_0.75fr] gap-10 items-center">
        {/* identity */}
        <div>
          <p className="region-eyebrow mb-4">01 · Dirtmouth — where every descent begins</p>
          <h1 className="region-title" style={{ letterSpacing: "0.14em" }}>
            ABDOL
          </h1>
          <p className="prose-hk mt-3 text-[17px]" style={{ color: "var(--bone)" }}>
            Junior Penetration Tester — Web &amp; API Security
          </p>
          <p className="font-display text-[clamp(19px,2.6vw,30px)] tracking-[0.12em] mt-6" style={{ color: "var(--soul)" }}>
            BEYOND THE MASK. INTO THE UNKNOWN.
          </p>
          <div className="hk-rule my-8 max-w-md" />
          <nav className="flex flex-wrap gap-4" aria-label="Primary">
            {links.map((l) => (
              <button
                key={l.href}
                onClick={() => { playSfx(l.sfx); travel(l.href); }}
                className="hk-frame px-6 py-3 font-display text-[12.5px] tracking-[0.18em] hover:bg-white/5 transition-colors"
                style={{ color: "var(--bone)" }}
              >
                {l.label}
              </button>
            ))}
          </nav>
          <p className="prose-hk text-sm mt-8 max-w-md">
            This portfolio is a journey through Hallownest. Each region holds one part of
            the craft — the journal, the labs, the research, the tools. Start where the
            travelers started: at the well.
          </p>
        </div>

        {/* the mask plate */}
        <div className="hk-frame p-8" style={{ maxWidth: 380 }}>
          <p className="region-eyebrow text-center mb-4">HOST / 001 — IDENTITY</p>
          <MaskBreakup />
        </div>
      </div>

      {/* exactly three latest published articles (acceptance criteria) */}
      {latest.length > 0 && (
        <div className="max-w-6xl mx-auto w-full mt-14">
          <div className="flex items-baseline justify-between mb-4">
            <p className="region-eyebrow">Latest from the Journal</p>
            <button
              onClick={() => { playSfx("journal"); travel("/blog"); }}
              className="text-[11px] tracking-[0.2em] uppercase underline-offset-4 hover:underline"
              style={{ color: "var(--soul)" }}
            >
              Open the full journal →
            </button>
          </div>
          <div className="grid md:grid-cols-3 gap-4">
            {latest.map((p) => (
              <button
                key={p.slug}
                onClick={() => { playSfx("journal"); travel(`/blog/${p.slug}`); }}
                className="hk-frame p-4 text-left hover:bg-white/5 transition-colors"
              >
                <div className="text-[10.5px] tracking-[0.16em] uppercase mb-2" style={{ color: "var(--dim)" }}>
                  {p.date} · {p.category} · {p.readingTime} min
                </div>
                <div className="font-display text-[15px] tracking-[0.04em]" style={{ color: "var(--bone)" }}>{p.title}</div>
                <div className="prose-hk text-[13px] mt-1 line-clamp-2">{p.description}</div>
              </button>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
