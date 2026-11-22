"use client";

import { useEffect, useRef, useState } from "react";
import type { PostMeta } from "@/lib/content/blog";
import type { Project } from "@/data/projects";
import SectionAmbient, { type AmbientKind } from "@/components/content/SectionAmbient";
import { useTravel } from "@/components/world/TransitionDirector";
import { useAudio } from "@/lib/audio/AudioProvider";
import { usePointerNorm } from "@/lib/hooks";
import { preload } from "react-dom";

/* performance (master prompt §10): warm the LCP background and the Knight
   sprite sheet as soon as this module loads */
preload("/assets/places/dirtmouth.webp", { as: "image" });
preload("/assets/portrait.jpg", { as: "image" });
import { PALETTES, SECTIONS, hexA } from "@/data/destinations";
import RichText from "@/components/content/RichText";

/* ── scroll reveal (one authored moment per section) ─────────────── */
function Reveal({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [vis, setVis] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setVis(true); io.disconnect(); } },
      { threshold: 0.12 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: vis ? 1 : 0,
        transform: vis ? "none" : "translateY(18px)",
        transition: `opacity 0.7s var(--ease-out) ${delay}ms, transform 0.7s var(--ease-out) ${delay}ms`,
      }}
    >
      {children}
    </div>
  );
}




/* §6 — four skill categories with their actual items */
const SKILLS: Array<[string, string[]]> = [
  ["Web Security", ["Burp Suite", "OWASP Testing", "Reconnaissance"]],
  ["API Security", ["Authentication Testing", "Authorization Testing", "API Misconfiguration"]],
  ["Mobile Security", ["Android Security Testing", "Mobile Application Analysis"]],
  ["DFIR", ["Memory Analysis", "Volatility", "Forensic Investigation"]],
];

/* compact visual flow for the four ForensIQ stages (§6 — not big cards) */
function StageFlow({ accent }: { accent: string }) {
  const stages = ["Memory Analysis", "Artifact Extraction", "Artifact Correlation", "Incident Timeline Reconstruction"];
  return (
    <div className="stage-flow mt-5 max-w-4xl mx-auto flex flex-wrap items-center justify-center gap-2.5" style={{ "--region-accent": accent } as React.CSSProperties}>
      {stages.map((s, i) => (
        <span key={s} className="flex items-center gap-2.5">
          {i > 0 && <span className="stage-arrow" aria-hidden>→</span>}
          <span className="stage-chip"><b>{String(i + 1).padStart(2, "0")}</b> {s}</span>
        </span>
      ))}
    </div>
  );
}

export default function LandingPage({
  latestPosts, projects,
}: {
  latestPosts: PostMeta[];
  projects: Project[];
}) {
  const { travel } = useTravel();
  const { playNavigationClick } = useAudio();
  usePointerNorm(true);

  const go = (href: string) => { playNavigationClick(); travel(href); };

  return (
    <main className="relative" style={{ background: "var(--ink)" }}>
      {/* ── SECTION 01 — HERO / DIRTMOUTH (§2) ─────────────────────── */}
      <section id="home" className="world-section relative flex flex-col justify-center items-center">
        {/* exact vertical gradient (§2.3) + subtle environmental detail above it */}
        <div className="section-gradient" style={{ background: "linear-gradient(180deg, #0B1119 0%, #101D2A 18%, #172B3B 42%, #1D3244 68%, #20364A 82%, #172B3B 100%)" }} />
        <div className="environment-background" style={{ backgroundImage: "url(/assets/places/dirtmouth.webp)" }} />
        <div className="region-color-gradient" style={{ background: "radial-gradient(46% 20% at 50% 74%, rgba(74,106,138,0.13), transparent 72%)" }} />
        <div className="floating-particles"><SectionAmbient kind="mote" count={14} seed={5} /></div>

        {/* location breadcrumb (wayfinding) */}
        <nav aria-label="Location" className="absolute top-6 left-0 right-0 z-10 hk-container text-center pointer-events-none">
          <p className="landing-eyebrow">c3bdol - Portfolio &amp; Blog</p>
        </nav>

        <div className="relative z-10 hero-grid py-12 my-auto">
          {/* identity */}
          <div className="content-centered w-full flex flex-col items-center">
            <Reveal className="w-full">
              <h1 className="landing-title text-[clamp(44px,6.2vw,74px)]" style={{ letterSpacing: "0.06em" }}>ABDOL.</h1>
              <p className="font-display text-[clamp(19px,2.4vw,28px)] tracking-[0.08em] mt-2.5" style={{ color: "var(--soul)" }}>
                Junior Penetration Tester &mdash; Web &amp; API Security
              </p>
              <p className="landing-sub mx-auto mt-4 text-[clamp(15px,1.2vw,18px)] max-w-2xl">
                I explore <strong>web application and API security</strong> through{" "}
                <strong>hands-on penetration testing</strong>, vulnerability research,
                and technical investigations.
              </p>
              <div className="hk-rule my-6 max-w-md mx-auto" />
              <div className="flex flex-wrap justify-center items-center gap-3.5">
                <button
                  onClick={() => go("/projects")}
                  className="hk-frame px-8 py-4 font-display text-[13px] tracking-[0.2em] transition-colors hover:bg-white/5"
                  style={{ borderColor: "var(--hairline-strong)", background: "color-mix(in srgb, var(--soul) 9%, transparent)" }}
                >
                  VIEW MY PROJECTS
                </button>
                <a
                  href="/cv/ABDOL-CV.pdf"
                  download
                  className="hk-frame px-7 py-3.5 font-display text-[12.5px] tracking-[0.2em] hover:bg-white/5 transition-colors"
                  style={{ color: "var(--bone)" }}
                >
                  DOWNLOAD CV
                </a>
              </div>
              <div className="mt-5 flex flex-wrap justify-center items-center gap-x-7 gap-y-2 font-mono-hk text-[11.5px] tracking-[0.22em] uppercase">
                <button onClick={() => go("/kingdoms-edge")} className="underline-offset-4 hover:underline" style={{ color: "var(--dim)" }}>GitHub</button>
                <button onClick={() => go("/kingdoms-edge")} className="underline-offset-4 hover:underline" style={{ color: "var(--dim)" }}>LinkedIn</button>
                <button onClick={() => go("/kingdoms-edge")} className="underline-offset-4 hover:underline" style={{ color: "var(--dim)" }}>Contact</button>
              </div>
            </Reveal>

            {/* professional portrait — grayscale, blended into the environment */}
            <Reveal delay={150} className="mt-9 flex justify-center w-full">
              <img
                src="/assets/portrait.jpg"
                alt="Abdol — personal portrait"
                decoding="async"
                className="hero-portrait"
                style={{
                  filter: "grayscale(100%) contrast(1.06) brightness(0.94)",
                  WebkitMaskImage: "linear-gradient(180deg, #000 68%, transparent 100%)",
                  maskImage: "linear-gradient(180deg, #000 68%, transparent 100%)",
                }}
              />
            </Reveal>
          </div>

        </div>


        {/* next-section hint (§6 — subtle, not a giant arrow) */}
        <div className="scroll-hint" aria-hidden>
          <span>SCROLL TO DISCOVER</span>
          <svg viewBox="0 0 24 24"><path d="M6 10l6 6 6-6" /></svg>
        </div>
      </section>

      {/* ── SECTIONS 02–08 (§6) ────────────────────────────────────── */}
      {SECTIONS.filter((s) => s.home !== false).map((s, i) => {
        const pal = PALETTES[s.regionKey];
        return (
          <section
            key={s.id}
            id={s.id}
            className="world-section landing-section relative flex flex-col justify-center items-center overflow-hidden"
            style={{ "--region-accent": pal.accent } as React.CSSProperties}
          >
            {/* layer 1 — exact vertical gradient (§2.3, handoffs match neighbors) */}
            <div className="section-gradient" style={{ background: s.gradient }} />
            {/* layer 2 — environmental detail, screen-blended over the gradient */}
            <div className="environment-background" style={{ backgroundImage: `url(${s.bg})` }} />
            {/* layer 3 — CTA atmospheric highlight (§2.5) */}
            <div className="region-color-gradient" style={{ background: s.ctaGlow }} />
            {/* layer 4 — floating environmental particles */}
            <div className="floating-particles"><SectionAmbient kind={s.ambient} count={s.ambientCount} seed={i + 3} /></div>

            <div className="relative z-10 content-centered landing-content-narrow w-full my-auto flex flex-col items-center justify-center">
                <Reveal className="w-full">
                  <p className="landing-eyebrow mb-2" style={{ color: pal.accent }}>{s.no} · {s.place}</p>
                  <h2 className="landing-title">{s.title}</h2>
                  <p className="landing-lead font-display tracking-[0.05em] mt-3 max-w-3xl mx-auto" style={{ color: "var(--ash)", fontStyle: "italic" }}>{s.lead}</p>
                  <RichText text={s.body} className="landing-sub mx-auto mt-3.5 max-w-3xl" />
                </Reveal>

                {/* section-specific preview content (dynamic where possible) */}
                <Reveal delay={120} className="w-full">
                  {s.id === "about" && (
                    <div className="mt-6 w-full max-w-4xl mx-auto">
                      <div className="grid sm:grid-cols-3 gap-4">
                        <div className="hk-frame p-4.5 text-left flex flex-col hover:bg-white/5 transition-colors">
                          <div className="flex items-center gap-2 mb-1.5">
                            <span style={{ color: pal.accent }}>◆</span>
                            <h3 className="card-title font-display tracking-[0.04em]" style={{ color: "var(--bone)" }}>Web &amp; API Security</h3>
                          </div>
                          <p className="card-text leading-relaxed" style={{ color: "var(--ash)" }}>
                            Testing authorization barriers, business logic assumptions, and REST/GraphQL surfaces.
                          </p>
                        </div>
                        <div className="hk-frame p-4.5 text-left flex flex-col hover:bg-white/5 transition-colors">
                          <div className="flex items-center gap-2 mb-1.5">
                            <span style={{ color: pal.accent }}>◆</span>
                            <h3 className="card-title font-display tracking-[0.04em]" style={{ color: "var(--bone)" }}>Vulnerability Research</h3>
                          </div>
                          <p className="card-text leading-relaxed" style={{ color: "var(--ash)" }}>
                            Uncovering root causes, building reliable PoCs, and drafting high-impact technical reports.
                          </p>
                        </div>
                        <div className="hk-frame p-4.5 text-left flex flex-col hover:bg-white/5 transition-colors">
                          <div className="flex items-center gap-2 mb-1.5">
                            <span style={{ color: pal.accent }}>◆</span>
                            <h3 className="card-title font-display tracking-[0.04em]" style={{ color: "var(--bone)" }}>Digital Forensics &amp; IR</h3>
                          </div>
                          <p className="card-text leading-relaxed" style={{ color: "var(--ash)" }}>
                            Volatile memory analysis, artifact correlation, and incident timeline reconstruction.
                          </p>
                        </div>
                      </div>
                    </div>
                  )}
                  {s.id === "skills" && (
                    <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-4 gap-4 w-full max-w-5xl mx-auto">
                      {SKILLS.map(([h, items]) => (
                        <div key={h} className="hk-frame p-5 text-left flex flex-col hover:bg-white/5 transition-colors">
                          <h3 className="card-title font-display tracking-[0.06em] pb-2 border-b" style={{ borderColor: "var(--hairline)", color: "var(--bone)" }}>{h}</h3>
                          <ul className="mt-3 space-y-2 text-left flex-1">
                            {items.map((it) => (
                              <li key={it} className="flex items-center gap-2 text-[12.5px]" style={{ color: "var(--ash)" }}>
                                <span style={{ color: pal.accent }}>·</span> {it}
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  )}
                  {s.id === "journal" && latestPosts.length > 0 && (
                    <div className="mt-6 grid md:grid-cols-3 gap-4 w-full max-w-5xl mx-auto">
                      {latestPosts.slice(0, 3).map((p) => (
                        <article key={p.slug} className="journal-card text-left flex flex-col justify-between m-0">
                          <div>
                            <div className="font-mono-hk text-[11px] tracking-[0.16em] uppercase" style={{ color: pal.accent }}>
                              {p.date} · {p.readingTime} min
                            </div>
                            <h3 className="font-display text-[16px] tracking-[0.03em] mt-1.5 leading-snug" style={{ color: "var(--bone)" }}>{p.title}</h3>
                            <p className="prose-hk card-text mt-1.5 line-clamp-3 leading-relaxed">{p.description}</p>
                          </div>
                          <button
                            onClick={() => go(`/blog/${p.slug}`)}
                            className="mt-3 text-[11px] tracking-[0.18em] uppercase underline-offset-4 hover:underline text-left"
                            style={{ color: "var(--soul)" }}
                          >
                            Read article →
                          </button>
                        </article>
                      ))}
                    </div>
                  )}
                  {s.id === "projects" && (
                    <div className="mt-6 w-full max-w-4xl mx-auto">
                      <div className="grid sm:grid-cols-2 gap-4">
                        {projects.filter((p) => !p.placeholder).slice(0, 1).map((p) => (
                          <div key={p.id} className="hk-frame p-5 flex flex-col text-left hover:bg-white/5 transition-colors">
                            <div className="landing-eyebrow" style={{ color: pal.accent }}>{p.kind}</div>
                            <h3 className="card-title font-display tracking-[0.04em] mt-1" style={{ color: "var(--bone)" }}>{p.name}</h3>
                            <p className="prose-hk card-text mt-1.5 flex-1">{p.description}</p>
                            <div className="flex flex-wrap gap-1.5 mt-3.5">
                              {p.technologies.map((t) => (
                                <span key={t} className="font-mono-hk text-[11px] px-2.5 py-0.5 border" style={{ borderColor: "var(--hairline)", color: "var(--dim)" }}>{t}</span>
                              ))}
                            </div>
                          </div>
                        ))}
                        <div className="hk-frame p-5 flex flex-col justify-between text-left hover:bg-white/5 transition-colors">
                          <div>
                            <div className="landing-eyebrow" style={{ color: pal.accent }}>Active Development</div>
                            <h3 className="card-title font-display tracking-[0.04em] mt-1" style={{ color: "var(--bone)" }}>Security Tooling &amp; Writeups</h3>
                            <p className="prose-hk text-[13px] mt-1.5">
                              Custom automation pipelines, vulnerability advisories, and reproducible lab exploits in active maintenance.
                            </p>
                          </div>
                          <div className="mt-3 text-[11.5px] font-mono-hk" style={{ color: "var(--dim)" }}>
                            Full collection on the Projects page →
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                  {s.id === "contact" && (
                    <div className="mt-6 max-w-4xl mx-auto w-full">
                      <div className="grid sm:grid-cols-3 gap-4">
                        <div className="hk-frame p-4.5 text-center flex flex-col items-center justify-center hover:bg-white/5 transition-colors">
                          <span className="landing-eyebrow" style={{ color: pal.accent }}>Direct</span>
                          <h3 className="card-title font-display tracking-[0.06em] mt-1" style={{ color: "var(--bone)" }}>Email</h3>
                          <p className="text-[12px] mt-1" style={{ color: "var(--ash)" }}>Inquiries &amp; Opportunities</p>
                          <button onClick={() => go("/kingdoms-edge")} className="mt-2.5 text-[11px] font-mono-hk tracking-[0.18em] uppercase underline-offset-4 hover:underline" style={{ color: "var(--soul)" }}>
                            Contact Info →
                          </button>
                        </div>
                        <div className="hk-frame p-4.5 text-center flex flex-col items-center justify-center hover:bg-white/5 transition-colors">
                          <span className="landing-eyebrow" style={{ color: pal.accent }}>Code</span>
                          <h3 className="card-title font-display tracking-[0.06em] mt-1" style={{ color: "var(--bone)" }}>GitHub</h3>
                          <p className="text-[12px] mt-1" style={{ color: "var(--ash)" }}>Repositories &amp; Tools</p>
                          <button onClick={() => go("/kingdoms-edge")} className="mt-2.5 text-[11px] font-mono-hk tracking-[0.18em] uppercase underline-offset-4 hover:underline" style={{ color: "var(--soul)" }}>
                            View Profile →
                          </button>
                        </div>
                        <div className="hk-frame p-4.5 text-center flex flex-col items-center justify-center hover:bg-white/5 transition-colors">
                          <span className="landing-eyebrow" style={{ color: pal.accent }}>Network</span>
                          <h3 className="card-title font-display tracking-[0.06em] mt-1" style={{ color: "var(--bone)" }}>LinkedIn</h3>
                          <p className="text-[12px] mt-1" style={{ color: "var(--ash)" }}>Professional Connect</p>
                          <button onClick={() => go("/kingdoms-edge")} className="mt-2.5 text-[11px] font-mono-hk tracking-[0.18em] uppercase underline-offset-4 hover:underline" style={{ color: "var(--soul)" }}>
                            Connect →
                          </button>
                        </div>
                      </div>
                      <p className="text-[13px] text-center mt-4" style={{ color: "var(--dim)" }}>
                        Open to junior penetration testing roles, security research collaborations, and CTF challenges.
                      </p>
                    </div>
                  )}
                </Reveal>

                {s.id === "projects" && (
                  <Reveal delay={180} className="w-full">
                    <div className="mt-6 max-w-4xl mx-auto text-center w-full">
                      <p className="landing-eyebrow mb-2">ForensIQ — the graduation project (DFIR)</p>
                      <StageFlow accent={pal.accent} />
                    </div>
                  </Reveal>
                )}

                <Reveal delay={220} className="w-full">
                  {s.id === "projects" ? (
                    <div className="mt-6 flex flex-wrap items-center justify-center gap-3.5">
                      <button
                        onClick={() => go("/ancient-basin")}
                        className="hk-frame px-7 py-3.5 font-display text-[12.5px] tracking-[0.18em] hover:bg-white/5 transition-colors"
                        style={{ color: "var(--ash)" }}
                      >
                        VIEW FORENSIQ CASE STUDY →
                      </button>
                      <button
                        onClick={() => go(s.href)}
                        className="hk-frame px-7 py-3 font-display text-[12.5px] tracking-[0.2em] hover:bg-white/5 transition-colors"
                        style={{ color: "var(--bone)" }}
                      >
                        {s.cta} →
                      </button>
                    </div>
                  ) : (
                    <button
                      onClick={() => go(s.href)}
                      className="hk-frame mt-6 px-7 py-3.5 font-display text-[12.5px] tracking-[0.2em] hover:bg-white/5 transition-colors"
                      style={{ color: "var(--bone)" }}
                    >
                      {s.cta} →
                    </button>
                  )}
                </Reveal>
            </div>
          </section>
        );
      })}
    </main>
  );
}
