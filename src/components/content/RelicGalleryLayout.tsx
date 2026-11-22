"use client";

import { useTravel } from "@/components/world/TransitionDirector";
import { useAudio } from "@/lib/audio/AudioProvider";
import type { RegionConfig } from "@/lib/types";

/**
 * Layer 09 — White Palace: the refined featured-project gallery.
 * Featured builds are presented as palace relics on pedestals, each with a
 * display plate and a provenance line. Copy is deliberately plain and
 * copy-safe. Composition notes: hollowknight.wiki/w/White_Palace
 * (CC BY-SA text, paraphrased) — original copy only, no game assets.
 */

const RELICS = [
  {
    tag: "GRADUATION BUILD",
    name: "ForensIQ",
    desc: "A forensic platform built as a graduation project: memory analysis, artifact correlation, incident reconstruction and timeline generation — a workflow for reassembling what happened from what was left behind.",
    link: "/projects",
    label: "OPEN THE FULL CASE STUDY",
  },
  {
    tag: "UTILITY COLLECTION",
    name: "Security Tooling",
    desc: "Automation suites and small utilities that earn their keep — recon pipelines, report scaffolds and the quiet glue that keeps testing honest. Each tool is documented and maintained like a proper relic.",
    link: "/projects",
    label: "BROWSE THE COLLECTION",
  },
];

export default function RelicGalleryLayout({ config, isHome }: { config: RegionConfig; isHome?: boolean }) {
  const { travel } = useTravel();
  const { playSfx } = useAudio();

  const go = (href: string) => {
    playSfx("journal");
    travel(href);
  };

  return (
    <section className="min-h-dvh flex flex-col justify-center px-6 md:px-14 pt-24 pb-28">
      <div className="max-w-6xl mx-auto w-full">
        <p className="region-eyebrow mb-4">{config.number} · {config.name} — the king&apos;s dream, curated</p>
        <h1 className="region-title">RELIC GALLERY</h1>
        <p className="prose-hk mt-5 max-w-2xl">
          Only finished work is displayed here. Each relic sits on its own pedestal
          with a display plate: what it is, what it does, and where the full record
          lives. Provenance over polish — <strong>the plate always points to the source</strong>.
        </p>
        <div className="hk-rule my-9 max-w-xl" />

        {/* relic pedestals */}
        <div className="grid md:grid-cols-2 gap-12 md:gap-14">
          {RELICS.map((relic, i) => (
            <div key={relic.name} className="flex flex-col items-center">
              <div className="hk-frame p-7 w-full" style={{ background: "rgba(20,18,12,0.78)" }}>
                <p className="region-eyebrow mb-3" style={{ color: config.palette.accent }}>
                  RELIC / 0{i + 1} — {relic.tag}
                </p>
                <h2 className="font-display text-[clamp(21px,2.4vw,27px)] tracking-[0.06em]" style={{ color: "var(--bone)" }}>
                  {relic.name}
                </h2>
                <p className="prose-hk mt-3 text-[15px]">{relic.desc}</p>
                <div className="hk-rule my-5" />
                <button
                  onClick={() => go(relic.link)}
                  className="hk-frame px-5 py-2.5 font-display text-[12px] tracking-[0.16em] hover:bg-white/5 transition-colors"
                  style={{ color: "var(--bone)" }}
                >
                  {relic.label}
                </button>
              </div>
              {/* pedestal base — stacked plinths */}
              <div
                aria-hidden
                style={{
                  width: "78%",
                  height: 16,
                  marginTop: 10,
                  clipPath: "polygon(6% 0, 94% 0, 100% 100%, 0 100%)",
                  background: "linear-gradient(180deg, rgba(200,184,120,0.45), rgba(200,184,120,0.14))",
                }}
              />
              <div
                aria-hidden
                style={{
                  width: "62%",
                  height: 12,
                  clipPath: "polygon(4% 0, 96% 0, 100% 100%, 0 100%)",
                  background: "rgba(200,184,120,0.2)",
                }}
              />
              <div
                aria-hidden
                style={{
                  width: "46%",
                  height: 26,
                  clipPath: "polygon(8% 0, 92% 0, 100% 100%, 0 100%)",
                  background: "rgba(200,184,120,0.12)",
                }}
              />
            </div>
          ))}
        </div>

        <p className="prose-hk text-[13.5px] mt-10 max-w-2xl">
          Display plates carry no self-assigned scores. A relic is admitted to the
          gallery when it is complete, documented, and worth a visitor&apos;s walk —
          the same standard the palace held for everything placed on its pedestals.
        </p>

        <nav className="flex flex-wrap gap-4 mt-10" aria-label="Gallery navigation">
          <button
            onClick={() => go("/blog")}
            className="hk-frame px-6 py-3 font-display text-[12.5px] tracking-[0.18em] hover:bg-white/5 transition-colors"
            style={{ color: "var(--bone)" }}
          >
            READ THE JOURNAL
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
