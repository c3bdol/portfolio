"use client";

import { useTravel } from "@/components/world/TransitionDirector";
import { useAudio } from "@/lib/audio/AudioProvider";
import type { RegionConfig } from "@/lib/types";
import type { PostMeta } from "@/lib/content/blog";
import type { LayoutProps } from "@/components/content/registry";

/**
 * Layer 09 — Forgotten Crossroads: the journal archive. The three newest
 * articles sit at the front of the archive like half-pulled drawers, above a
 * wide shelf of older entries. Composition notes after
 * hollowknight.wiki/w/Forgotten_Crossroads (CC BY-SA, paraphrased) — no game
 * art reproduced.
 */

const DRAWERS = [
  {
    id: "web-requests",
    category: "Web Security",
    title: "Reading a Request Like an Attacker",
    date: "Latest entry",
    readingTime: 6,
    description: "How manual testing begins: map the surface, question every input, and let the application reveal where its trust was misplaced.",
  },
  {
    id: "api-authz",
    category: "API Security",
    title: "Object-Level Authorization Gaps",
    date: "Recent entry",
    readingTime: 8,
    description: "Object-level checks are where APIs most often leak. A field guide to spotting, proving and responsibly reporting broken access control.",
  },
  {
    id: "method-ctf",
    category: "Method",
    title: "From CTF Board to Client Report",
    date: "Earlier entry",
    readingTime: 5,
    description: "What transfers from challenge boards to real engagements — scoping, evidence discipline, and writing impact a reader can act on.",
  },
];

/** wide archive shelf — older entries filed behind the front drawers */
function ArchiveShelf({ accent }: { accent: string }) {
  return (
    <svg viewBox="0 0 1200 250" className="w-full h-auto" aria-hidden>
      <defs>
        <linearGradient id="ja-shade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1b2230" />
          <stop offset="1" stopColor="#12161f" />
        </linearGradient>
      </defs>
      <rect x="16" y="8" width="1168" height="234" fill="url(#ja-shade)" stroke="#232c3c" strokeWidth="2" />
      <rect x="16" y="110" width="1168" height="12" fill="#232c3c" />
      <rect x="16" y="218" width="1168" height="12" fill="#232c3c" />

      {/* top shelf: binders, labeled boxes, folders, the jar, rolled maps */}
      <g stroke="#2e3950" strokeWidth="1.6">
        <rect x="46" y="22" width="24" height="88" rx="3" fill="#1f2737" />
        <rect x="74" y="26" width="24" height="84" rx="3" fill="#232c3e" />
        <rect x="104" y="22" width="24" height="88" rx="3" fill="#1f2737" transform="rotate(-7 116 66)" />
        <rect x="170" y="44" width="130" height="66" rx="4" fill="#1a2231" />
        <path d="M186 60 L284 60 M186 74 L268 74 M186 88 L276 88" stroke="#2e3950" strokeWidth="2" />
        <rect x="330" y="36" width="18" height="74" rx="2" fill="#232c3e" />
        <rect x="352" y="44" width="18" height="66" rx="2" fill="#1f2737" />
        <rect x="374" y="40" width="18" height="70" rx="2" fill="#232c3e" />
        <rect x="396" y="50" width="18" height="60" rx="2" fill="#1f2737" />
        <rect x="452" y="50" width="48" height="60" rx="9" fill="#16202e" />
        <rect x="458" y="42" width="36" height="10" rx="4" fill="#2e3950" />
        <circle cx="476" cy="94" r="7" fill={accent} opacity="0.5" />
        <path d="M472 88 q4 -8 9 -2" stroke={accent} strokeWidth="2" fill="none" opacity="0.6" />
        <rect x="540" y="28" width="24" height="82" rx="3" fill="#232c3e" />
        <rect x="568" y="34" width="24" height="76" rx="3" fill="#1f2737" />
        <circle cx="650" cy="88" r="12" fill="#1a2231" />
        <circle cx="668" cy="82" r="12" fill="#1f2737" />
        <circle cx="686" cy="89" r="12" fill="#1a2231" />
        <rect x="740" y="42" width="150" height="68" rx="4" fill="#1a2231" />
        <path d="M756 58 L876 58 M756 72 L860 72 M756 86 L868 86" stroke="#2e3950" strokeWidth="2" />
        <rect x="920" y="34" width="86" height="76" rx="4" fill="#232c3e" />
        <circle cx="948" cy="72" r="4" fill="#2e3950" />
        <circle cx="978" cy="72" r="4" fill="#2e3950" />
        <rect x="1036" y="22" width="24" height="88" rx="3" fill="#1f2737" />
        <rect x="1064" y="30" width="24" height="80" rx="3" fill="#232c3e" />
        <rect x="1092" y="22" width="24" height="88" rx="3" fill="#1f2737" />
      </g>

      {/* bottom shelf: heavier boxes and drawer stacks */}
      <g stroke="#2e3950" strokeWidth="1.6">
        <rect x="60" y="150" width="180" height="68" rx="4" fill="#1a2231" />
        <path d="M78 168 L222 168 M78 184 L200 184" stroke="#2e3950" strokeWidth="2" />
        <rect x="272" y="146" width="26" height="72" rx="3" fill="#232c3e" />
        <rect x="302" y="152" width="26" height="66" rx="3" fill="#1f2737" />
        <rect x="332" y="146" width="26" height="72" rx="3" fill="#232c3e" />
        <rect x="396" y="158" width="52" height="60" rx="9" fill="#16202e" />
        <rect x="402" y="150" width="40" height="10" rx="4" fill="#2e3950" />
        <circle cx="422" cy="200" r="6" fill={accent} opacity="0.45" />
        <rect x="486" y="148" width="110" height="70" rx="4" fill="#232c3e" />
        <circle cx="524" cy="182" r="4" fill="#2e3950" />
        <circle cx="558" cy="182" r="4" fill="#2e3950" />
        <path d="M640 214 L680 166 L760 166 L720 214 Z" fill="#1a2231" />
        <path d="M652 200 L692 180 L748 180" stroke="#2e3950" strokeWidth="2" fill="none" />
        <rect x="800" y="150" width="24" height="68" rx="3" fill="#1f2737" />
        <rect x="828" y="156" width="24" height="62" rx="3" fill="#232c3e" />
        <rect x="890" y="152" width="150" height="66" rx="4" fill="#1a2231" />
        <path d="M906 170 L1024 170 M906 186 L1000 186" stroke="#2e3950" strokeWidth="2" />
        <rect x="1070" y="156" width="86" height="62" rx="4" fill="#232c3e" />
        <circle cx="1098" cy="188" r="4" fill="#2e3950" />
        <circle cx="1128" cy="188" r="4" fill="#2e3950" />
      </g>

      {/* faint accent glints between the stacks */}
      <circle cx="316" cy="52" r="2.4" fill={accent} opacity="0.4" className="boss-pulse" />
      <circle cx="1052" cy="132" r="2.4" fill={accent} opacity="0.35" className="boss-pulse" />
    </svg>
  );
}

export default function JournalArchiveLayout({ config, isHome, extras }: LayoutProps) {
  const { travel } = useTravel();
  const { playSfx } = useAudio();
  const accent = config.palette.accent;
  // the three newest published articles, wired from the real content pipeline
  const latest: PostMeta[] = extras?.latestPosts ?? [];

  return (
    <section className="min-h-dvh relative px-6 md:px-14 pt-24 pb-28">
      <div className="max-w-6xl mx-auto w-full">
        <p className="region-eyebrow mb-4">
          {config.number} · {config.name} — {isHome ? "the journal opens here" : "where the journal lives"}
        </p>
        <h1 className="region-title">THE ARCHIVE</h1>
        <p className="prose-hk mt-5 max-w-2xl">
          Highways that once pulsed with travelers now file their records in
          the dark. The three newest entries sit at the front of the archive,
          drawers half-pulled; everything older waits deeper in the shelves.
        </p>
        <div className="hk-rule my-10" />

        {/* archive drawers — the three newest published articles */}
        <div className="grid md:grid-cols-3 gap-6">
          {(latest.length > 0
            ? latest.map((p) => ({
                id: p.slug,
                category: p.category,
                title: p.title,
                date: p.date,
                readingTime: p.readingTime,
                description: p.description,
                href: `/blog/${p.slug}` as const,
              }))
            : DRAWERS.map((d) => ({ ...d, href: null }))
          ).map((d) => (
            <article key={d.id} className="hk-frame p-6 flex flex-col">
              {/* drawer handle */}
              <div aria-hidden className="flex items-center gap-2 mb-5">
                <span className="h-[7px] flex-1 rounded-full border border-[color:var(--hairline)] bg-[color:var(--ink)]" />
                <span className="w-2 h-2 rounded-full border border-[color:var(--hairline-strong)]" />
                <span className="w-2 h-2 rounded-full border border-[color:var(--hairline-strong)]" />
              </div>
              <p className="region-eyebrow mb-2">{d.category}</p>
              {"href" in d && d.href ? (
                <a href={d.href} onClick={() => playSfx("journal")} className="group">
                  <h2 className="font-display text-[17px] tracking-[0.05em] leading-snug transition-transform group-hover:translate-x-1" style={{ color: "var(--bone)" }}>
                    {d.title}
                  </h2>
                </a>
              ) : (
                <h2 className="font-display text-[17px] tracking-[0.05em] leading-snug" style={{ color: "var(--bone)" }}>
                  {d.title}
                </h2>
              )}
              <p className="text-[10.5px] tracking-[0.16em] uppercase mt-2" style={{ color: "var(--dim)" }}>
                {d.date} · {d.readingTime} min read
              </p>
              <p className="prose-hk text-[14px] mt-3">{d.description}</p>
              <div className="mt-auto pt-4">
                <div className="hk-rule mb-3" />
                <p className="text-[10px] tracking-[0.2em] uppercase" style={{ color: "var(--dim)" }}>
                  {latest.length > 0 ? "Newest published entry" : "Slot wired to real posts at build time"}
                </p>
              </div>
            </article>
          ))}
        </div>

        {/* open the full journal */}
        <div className="mt-10 flex justify-center">
          <a
            href="/blog"
            onClick={() => playSfx("journal")}
            className="hk-frame px-8 py-4 font-display text-[13px] tracking-[0.2em] hover:bg-white/5 transition-colors"
            style={{ color: "var(--bone)" }}
          >
            OPEN THE FULL JOURNAL
          </a>
        </div>

        {/* the wide archive shelf */}
        <div className="mt-14">
          <ArchiveShelf accent={accent} />
          <p className="region-eyebrow text-center mt-4">Deeper stacks — older entries, filed by theme</p>
        </div>

        {/* onward */}
        <div className="mt-12 flex flex-col items-center gap-4">
          <div className="hk-rule w-56" aria-hidden />
          <button
            onClick={() => { playSfx("journal"); travel("/"); }}
            className="hk-frame px-7 py-3.5 font-display text-[12.5px] tracking-[0.18em] hover:bg-white/5 transition-colors"
            style={{ color: "var(--bone)" }}
          >
            BACK TO HOME
          </button>
        </div>
      </div>
    </section>
  );
}
