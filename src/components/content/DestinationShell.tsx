"use client";

import type { ReactNode } from "react";
import type { DestSection } from "@/data/destinations";
import { PALETTES } from "@/data/destinations";
import SectionAmbient from "@/components/content/SectionAmbient";
import { useTravel } from "@/components/world/TransitionDirector";
import { useAudio } from "@/lib/audio/AudioProvider";

/**
 * Shared destination shell (§12): a sub page carries the same design as its
 * homepage section — identical fixed layer stack (downloaded background →
 * black atmosphere → region gradient → particles), the same full-screen
 * header composition (numbered place eyebrow, category title, italic lead,
 * character on the same side), with the page content scrolling over the same
 * backdrop.
 */
export default function DestinationShell({ section, children }: { section: DestSection; children: ReactNode }) {
  const pal = PALETTES[section.regionKey];
  const { travel } = useTravel();
  const { playNavigationClick } = useAudio();

  return (
    <main className="relative" style={{ "--region-accent": pal.accent } as React.CSSProperties}>
      {/* fixed backdrop — the same layers as the home section */}
      <div className="fixed inset-0 z-0" aria-hidden>
        <div className="section-gradient" style={{ background: section.gradient }} />
        <div className="environment-background" style={{ backgroundImage: `url(${section.bg})` }} />
        <div className="region-color-gradient" style={{ background: section.ctaGlow }} />
        <div className="floating-particles"><SectionAmbient kind={section.ambient} count={section.ambientCount} seed={9} /></div>
      </div>

      {/* header scene — same composition as the home section */}
      <header className="destination-hero relative">
        <div className="relative z-10 destination-head content-centered mx-auto">
            <p className="landing-eyebrow mb-3" style={{ color: pal.accent }}>{section.no} · {section.place}</p>
            <h1 className="landing-title" style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 14 }}>
              {section.id === "skills" && (
                <svg width="42" height="30" viewBox="0 0 64 44" aria-hidden style={{ flexShrink: 0, marginTop: 4 }}>
                  <path d="M32 2 L44 18 L32 42 L20 18 Z" fill="var(--region-accent, #49788B)" opacity="0.9" />
                  <path d="M14 22 L22 30 L16 42 L8 32 Z" fill="#2b7f95" />
                  <path d="M50 24 L58 32 L52 42 L44 33 Z" fill="#2b7f95" />
                  <path d="M32 2 L32 42" stroke="#e0fbff" strokeWidth="1.4" opacity="0.8" />
                </svg>
              )}
              <span>{section.pageTitle ? section.pageTitle.toUpperCase() : section.title}</span>
            </h1>
            <p className="landing-lead font-display tracking-[0.06em] mt-3" style={{ color: "var(--ash)", fontStyle: "italic" }}>{section.lead}</p>
            <div className="hk-rule my-7 max-w-md" />
            <button
              onClick={() => { playNavigationClick(); travel("/"); }}
              className="hk-frame px-5 py-2.5 font-display text-[11.5px] tracking-[0.18em] hover:bg-white/5 transition-colors"
              style={{ color: "var(--bone)" }}
            >
              ← BACK TO HOME
            </button>
        </div>

      </header>

      {/* content scrolls over the same backdrop */}
      <div className="destination-content relative z-10">{children}</div>
    </main>
  );
}
