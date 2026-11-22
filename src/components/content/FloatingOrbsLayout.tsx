"use client";

import { useTravel } from "@/components/world/TransitionDirector";
import { useAudio } from "@/lib/audio/AudioProvider";
import type { RegionConfig } from "@/lib/types";

/**
 * Layer 09 — Fog Canyon: floating information objects.
 * Topic plates hang in the mist at varied heights, each tethered to a glowing
 * orb that bobs on its own rhythm; the API security notes drift the way the
 * canyon's archive fragments do.
 * Composition notes: hollowknight.wiki/w/Fog_Canyon and
 * hollowknight.wiki/w/Teacher's_Archives (CC BY-SA, paraphrased) —
 * no game art reproduced.
 */

interface OrbTopic {
  id: string;
  tag: string;
  title: string;
  body: string;
  lift: string;
  dur: string;
  delay: string;
}

const TOPICS: OrbTopic[] = [
  {
    id: "bola",
    tag: "FLOATING ORB 01 · OBJECT LESSONS",
    title: "BOLA / IDOR — object-level authorization",
    body: "The canyon's first lesson: every object behind an identifier must prove who may read it. Unchecked references are open doors in the fog, so each note files the request, the response and the smallest change that closed the door again.",
    lift: "0px",
    dur: "6.2s",
    delay: "-0.8s",
  },
  {
    id: "authn-authz",
    tag: "FLOATING ORB 02 · TWO QUESTIONS",
    title: "Authentication vs authorization",
    body: "Who are you, and what may you touch? Two different questions that every API must answer on every request — not only the first. The journal keeps the cases where one answer was trusted to cover for the other.",
    lift: "44px",
    dur: "7.1s",
    delay: "-2.6s",
  },
  {
    id: "misconfig",
    tag: "FLOATING ORB 03 · THE ARCHIVE SHELF",
    title: "API misconfiguration research",
    body: "Research notes on what leaks by default: verbose errors, stray debug routes, permissive CORS and forgotten staging endpoints. Every entry ends with the hardening step that would have kept the secret submerged.",
    lift: "16px",
    dur: "6.8s",
    delay: "-4.4s",
  },
];

const MOTES = [
  { left: "8%", top: "18%", size: 10, dur: "7.5s", delay: "-1.2s" },
  { left: "88%", top: "12%", size: 14, dur: "8.5s", delay: "-3.4s" },
  { left: "16%", top: "64%", size: 8, dur: "6.6s", delay: "-2.2s" },
  { left: "78%", top: "58%", size: 12, dur: "7.8s", delay: "-4.8s" },
  { left: "50%", top: "8%", size: 7, dur: "9.2s", delay: "-0.4s" },
];

export default function FloatingOrbsLayout({ config, isHome }: { config: RegionConfig; isHome?: boolean }) {
  const { travel } = useTravel();
  const { playSfx } = useAudio();
  const accent = config.palette.accent;
  const glow = config.palette.glow;

  return (
    <section className="min-h-dvh relative px-6 md:px-14 pt-24 pb-28">
      {/* drifting motes behind the plates */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden>
        {MOTES.map((m, i) => (
          <span
            key={i}
            className="absolute rounded-full boss-bob"
            style={{
              left: m.left,
              top: m.top,
              width: m.size,
              height: m.size,
              background: glow,
              opacity: 0.35,
              filter: "blur(1px)",
              animationDuration: m.dur,
              animationDelay: m.delay,
            }}
          />
        ))}
      </div>

      <div className="max-w-6xl mx-auto w-full relative">
        <p className="region-eyebrow mb-4">
          {config.number} · {config.name} — knowledge adrift in the mist
        </p>
        <h1 className="region-title">SIGNALS IN THE FOG</h1>
        <p className="prose-hk mt-5 max-w-2xl">
          The canyon carries what the kingdom submerged: acid below, mist above, and fragments
          of teaching drifting between them. These are the API security notes — each one pinned
          to a floating orb, each one tied to an entry in the journal.
        </p>
        <div className="hk-rule my-10" />

        {/* floating topic plates */}
        <div className="grid md:grid-cols-3 gap-8 md:gap-10">
          {TOPICS.map((t) => (
            <div key={t.id} style={{ transform: `translateY(${t.lift})` }}>
              <div className="boss-bob" style={{ animationDuration: t.dur, animationDelay: t.delay }}>
                <div className="flex justify-center" aria-hidden>
                  <svg width="54" height="54" viewBox="0 0 54 54">
                    <circle cx="27" cy="27" r="12" fill={glow} fillOpacity="0.8" />
                    <circle cx="27" cy="27" r="19" fill="none" stroke={accent} strokeOpacity="0.5" />
                    <circle cx="27" cy="27" r="25" fill="none" stroke={accent} strokeOpacity="0.22" strokeDasharray="3 7" className="boss-pulse" />
                  </svg>
                </div>
                <div className="hk-frame p-6 md:p-7 -mt-3">
                  <p className="region-eyebrow mb-3" style={{ color: accent }}>
                    {t.tag}
                  </p>
                  <h2
                    className="font-display text-[clamp(18px,2.2vw,24px)] tracking-[0.06em]"
                    style={{ color: "var(--bone)" }}
                  >
                    {t.title}
                  </h2>
                  <p className="prose-hk mt-3">{t.body}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* link plate to the journal */}
        <div className="mt-16 md:mt-20 hk-frame p-8 text-center mx-auto" style={{ maxWidth: 560 }}>
          <p className="region-eyebrow mb-3">TEACHER&apos;S ARCHIVE — FULL NOTES</p>
          <p className="prose-hk mb-6">
            The complete API security research lives in the journal, filed beside the writeups it belongs to.
          </p>
          <button
            onClick={() => { playSfx("journal"); travel("/blog"); }}
            className="hk-frame px-8 py-4 font-display text-[13px] tracking-[0.2em] hover:bg-white/5 transition-colors"
            style={{ color: "var(--bone)" }}
          >
            READ THE API RESEARCH — OPEN THE JOURNAL
          </button>
        </div>

        <div className="mt-8 flex justify-center">
          <button
            onClick={() => { playSfx("journal"); travel("/"); }}
            className="font-display text-[12px] tracking-[0.22em] hover:opacity-80 transition-opacity"
            style={{ color: "var(--dim)" }}
          >
            BACK TO HOME
          </button>
        </div>
      </div>
      {!isHome && null}
    </section>
  );
}
