"use client";

import { useTravel } from "@/components/world/TransitionDirector";
import { useAudio } from "@/lib/audio/AudioProvider";
import type { RegionConfig } from "@/lib/types";

/**
 * Layer 09 — Kingdom's Edge: wide contact environment. The contact channels
 * stand on an ancient sign spanning the full width of the page, the way the
 * region itself runs wide and wind-scoured. Every address on the sign is a
 * visible REPLACE placeholder until the real one is etched in — nothing here
 * points anywhere it does not actually point. The "Professional
 * opportunities" copy covers junior pentest roles, collaboration and CTF
 * teams. Composition notes: hollowknight.wiki/w/Kingdom%27s_Edge (CC BY-SA
 * text, paraphrased) — original copy only, no game assets.
 */

interface Channel {
  name: string;
  /** what is literally carved on the sign today */
  value: string;
  note: string;
  /** every URL is a placeholder until replaced */
  href: string;
  tag: string;
}

const CHANNELS: Channel[] = [
  {
    name: "EMAIL",
    value: "contact@example.com",
    note: "The direct line. A sentence about who you are and what the road is beats a blank form every time.",
    href: "#contact", // PLACEHOLDER — replace with a real mailto: address
    tag: "REPLACE — real address",
  },
  {
    name: "LINKEDIN",
    value: "REPLACE — profile URL",
    note: "The professional record: roles, engagements and the road walked so far, kept current.",
    href: "#contact", // PLACEHOLDER — replace with the real LinkedIn profile URL
    tag: "REPLACE — profile URL",
  },
  {
    name: "GITHUB",
    value: "REPLACE — profile URL",
    note: "Code, lab notes and tooling in the open — the repositories behind the projects.",
    href: "#contact", // PLACEHOLDER — replace with the real GitHub profile URL
    tag: "REPLACE — profile URL",
  },
];

export default function WideContactLayout({ config, isHome }: { config: RegionConfig; isHome?: boolean }) {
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
    <section id="contact" className="min-h-dvh flex flex-col justify-center px-6 md:px-14 pt-24 pb-28 scroll-mt-24">
      {/* Both anchor ids live on this section: #contact is carried by the
          <section> itself, #external by the nested zero-height span below —
          one section, two doors, so links pointing at either id land here. */}
      <span id="external" aria-hidden className="block h-0 scroll-mt-24" />

      <div className="max-w-7xl mx-auto w-full">
        <p className="region-eyebrow mb-4">
          {config.number} · {config.name} — {isHome ? "the road out starts here" : "the road out"}
        </p>
        <h1 className="region-title">OPEN A CHANNEL</h1>
        <p className="prose-hk mt-5 max-w-3xl">
          Kingdom&apos;s Edge is the far end of the map, and the road out runs
          through it. Everything professional that reaches beyond this site
          stands carved on one wide sign — <strong>visible, honest about being
          placeholders, and never gated</strong>. The wind has worn the wood
          smooth, but the channels still read.
        </p>
        <div className="hk-rule my-10" />

        {/* the ancient sign — full-width horizontal composition */}
        <div className="hk-frame relative p-8 md:p-12" style={{ background: "rgba(30,20,12,0.72)" }}>
          {/* corner rivets */}
          {[
            "top-2 left-2", "top-2 right-2", "bottom-2 left-2", "bottom-2 right-2",
          ].map((pos) => (
            <span
              key={pos}
              aria-hidden
              className={`absolute ${pos} w-2 h-2 rounded-full`}
              style={{ background: `color-mix(in srgb, ${config.palette.accent} 60%, transparent)` }}
            />
          ))}
          <p className="region-eyebrow text-center mb-10">CONTACT CHANNELS</p>
          <div className="grid md:grid-cols-3 gap-10 md:gap-8">
            {CHANNELS.map((c, i) => (
              <div
                key={c.name}
                className="text-center md:px-6"
                style={{ borderLeft: i > 0 ? "1px solid var(--hairline)" : undefined }}
              >
                <p className="font-display text-[21px] tracking-[0.16em]" style={{ color: "var(--bone)" }}>
                  {c.name}
                </p>
                <p className="prose-hk text-[13.5px] mt-3 min-h-[60px]">{c.note}</p>
                {/* every entry is a placeholder until the real address is etched */}
                <a
                  href={c.href}
                  title="Placeholder — replace with the real address before publishing"
                  className="mt-4 inline-flex flex-col items-center gap-1 border border-dashed px-4 py-2.5 hover:bg-white/5 transition-colors"
                  style={{ borderColor: config.palette.accent, color: config.palette.accent }}
                >
                  <span className="font-display text-[13px] tracking-[0.08em]">{c.value}</span>
                  <span className="text-[9.5px] tracking-[0.18em] uppercase opacity-80">{c.tag}</span>
                </a>
              </div>
            ))}
          </div>
          <p className="prose-hk text-[12.5px] mt-10 text-center opacity-70 max-w-xl mx-auto">
            Nothing on this sign points anywhere real yet: the email is a
            stand-in (contact@example.com) and both profile entries read
            REPLACE. Each gets swapped for the genuine address as it goes
            public — the sign does not pretend.
          </p>
        </div>

        {/* professional opportunities — a wide strip beneath the sign */}
        <div className="hk-frame mt-10 p-8 md:p-10" style={{ background: "rgba(30,20,12,0.6)" }}>
          <p className="region-eyebrow mb-4">PROFESSIONAL OPPORTUNITIES</p>
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <p className="font-display text-[15px] tracking-[0.08em]" style={{ color: "var(--bone)" }}>
                Junior pentest roles
              </p>
              <p className="prose-hk text-[13.5px] mt-2">
                Open to junior penetration-testing positions with a web and API
                focus — the road walked so far is carved into the regions of
                this site, evidence attached.
              </p>
            </div>
            <div>
              <p className="font-display text-[15px] tracking-[0.08em]" style={{ color: "var(--bone)" }}>
                Collaboration
              </p>
              <p className="prose-hk text-[13.5px] mt-2">
                Happy to work on research, writeups and tooling with others —
                shared hunts, paired analysis, second opinions on a stubborn
                finding.
              </p>
            </div>
            <div>
              <p className="font-display text-[15px] tracking-[0.08em]" style={{ color: "var(--bone)" }}>
                CTF teams
              </p>
              <p className="prose-hk text-[13.5px] mt-2">
                Looking for a team to compete with — web and crypto categories
                preferred, learning the rest one challenge board at a time.
              </p>
            </div>
          </div>
        </div>

        {/* wide signpost buttons */}
        <div className="mt-12 flex flex-wrap justify-center gap-4">
          <button
            onClick={() => go("/projects")}
            className="hk-frame px-7 py-3.5 font-display text-[12.5px] tracking-[0.18em] hover:bg-white/5 transition-colors"
            style={{ color: "var(--bone)" }}
          >
            SEE THE WORK FIRST
          </button>
        </div>

        {!isHome && (
          <div className="mt-10 text-center">
            <button
              onClick={() => go("/")}
              className="region-eyebrow hover:opacity-80 transition-opacity"
            >
              ← BACK TO HOME
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
