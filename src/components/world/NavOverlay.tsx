"use client";

import { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { REGIONS } from "@/data/regions";
import { useTravel, type TravelSfx } from "@/components/world/TransitionDirector";
import { useAudio } from "@/lib/audio/AudioProvider";

const HISTORY_KEY = "hw-region-history";

export function recordRegionVisit(slug: string) {
  try {
    const list: string[] = JSON.parse(sessionStorage.getItem(HISTORY_KEY) ?? "[]");
    if (list[list.length - 1] !== slug) list.push(slug);
    sessionStorage.setItem(HISTORY_KEY, JSON.stringify(list.slice(-12)));
  } catch { /* ignore */ }
}

function dreamgateTarget(current: string): string | null {
  try {
    const list: string[] = JSON.parse(sessionStorage.getItem(HISTORY_KEY) ?? "[]");
    const idx = list.lastIndexOf(current);
    if (idx > 0) return list[idx - 1];
    return null;
  } catch { return null; }
}

/* ── destinations (§9.1) — every button explains itself on hover/focus ─ */
const ICONS = {
  bench: <svg viewBox="0 0 24 24"><path d="M4 12h16M6 12v5M18 12v5M4 9h16M7 9V7h10v2" /></svg>,
  person: <svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="3.4" /><path d="M5 20c1.2-3.8 4-5.6 7-5.6s5.8 1.8 7 5.6" /></svg>,
  crystal: <svg viewBox="0 0 24 24"><path d="M12 3l5 6-5 12L7 9z" /><path d="M7 9h10" /></svg>,
  book: <svg viewBox="0 0 24 24"><path d="M4 5.5A2.5 2.5 0 016.5 3H20v15H6.5A2.5 2.5 0 004 20.5zM4 5.5v15M20 18v3H6.5" /></svg>,
  layers: <svg viewBox="0 0 24 24"><path d="M12 3l9 5-9 5-9-5zM3 13l9 5 9-5" /></svg>,
  archive: <svg viewBox="0 0 24 24"><rect x="4" y="4" width="16" height="5" rx="1" /><path d="M6 9v10h12V9M10 13h4" /></svg>,
  search: <svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="6.5" /><path d="M16 16l5 5" /></svg>,
  mail: <svg viewBox="0 0 24 24"><rect x="3.5" y="5.5" width="17" height="13" rx="1.5" /><path d="M4 7l8 6 8-6" /></svg>,
  map: <svg viewBox="0 0 24 24"><path d="M9 4 3 6v14l6-2 6 2 6-2V4l-6 2-6-2zM9 4v14M15 6v14" /></svg>,
  stag: <svg viewBox="0 0 24 24"><path d="M12 20V9M12 9l-5-5M12 9l5-5M7 4v4M17 4v4M12 20l-3-3M12 20l3-3" /></svg>,
  dreamgate: <svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="7" /><circle cx="12" cy="12" r="2.6" /><path d="M12 2v3M12 19v3M2 12h3M19 12h3" /></svg>,
  menu: <svg viewBox="0 0 24 24"><path d="M4 7h16M4 12h16M4 17h16" /></svg>,
  briefcase: <svg viewBox="0 0 24 24"><rect x="3.5" y="8" width="17" height="12" rx="1.5" /><path d="M9 8V5.5A1.5 1.5 0 0110.5 4h3A1.5 1.5 0 0115 5.5V8M3.5 13h17" /></svg>,
  soundOn: <svg viewBox="0 0 24 24"><path d="M4 9v6h4l5 4V5L8 9zM16 9a4 4 0 010 6M18.5 6.5a8 8 0 010 11" /></svg>,
  soundOff: <svg viewBox="0 0 24 24"><path d="M4 9v6h4l5 4V5L8 9zM17 9l4 6M21 9l-4 6" /></svg>,
};

interface Dest { href: string; name: string; desc: string; icon: React.ReactNode; match: (p: string) => boolean }

const DESTS: Dest[] = [
  { href: "/", name: "Home", desc: "Return to the beginning and meet the host in Dirtmouth.", icon: ICONS.bench, match: (p) => p === "/" || p.startsWith("/dirtmouth") },
  { href: "/greenpath", name: "About", desc: "Discover Abdol's background and cybersecurity journey.", icon: ICONS.person, match: (p) => p.startsWith("/greenpath") },
  { href: "/crystal-peak", name: "Skills", desc: "Explore technical skills, tools, and security specialties.", icon: ICONS.crystal, match: (p) => p.startsWith("/crystal-peak") },
  { href: "/blog", name: "Journal", desc: "Read the latest articles and technical writeups.", icon: ICONS.book, match: (p) => p.startsWith("/blog") },
  { href: "/projects", name: "Projects", desc: "Explore developed projects and technical experiments.", icon: ICONS.layers, match: (p) => p.startsWith("/projects") },
  { href: "/ancient-basin", name: "ForensIQ", desc: "Discover the DFIR graduation project.", icon: ICONS.archive, match: (p) => p.startsWith("/ancient-basin") },
  { href: "/kingdoms-edge", name: "Contact", desc: "Find ways to connect with Abdol.", icon: ICONS.mail, match: (p) => p.startsWith("/kingdoms-edge") },
];

/* homepage section id → sidebar destination (§9.4 active follows scroll) */
const SECTION_TO_HREF: Record<string, string> = {
  home: "/",
  about: "/greenpath",
  skills: "/crystal-peak",
  journal: "/blog",
  projects: "/projects",
  forensiq: "/ancient-basin",
  contact: "/kingdoms-edge",
};

/**
 * Persistent navigation (§9): 8 destinations with explanatory tooltips,
 * persistent navigation: seven destinations + the mobile menu.
 * Tooltips appear on hover AND keyboard focus; mobile uses a drawer.
 */
export default function NavOverlay({ currentSlug }: { currentSlug: string }) {
  const [view, setView] = useState<"none" | "map" | "stag" | "drawer">("none");
  const [activeHref, setActiveHref] = useState<string>("/");
  const [proHint, setProHint] = useState(false);
  const pathname = usePathname();
  const router = useRouter();
  const { travel } = useTravel();
  const { playNavigationClick } = useAudio();

  useEffect(() => { recordRegionVisit(currentSlug); }, [currentSlug]);

  // Prefetch main destinations so route transitions are instant
  useEffect(() => {
    for (const d of DESTS) {
      if (d.href !== "/ancient-basin") router.prefetch(d.href);
    }
  }, [router]);

  const go = (slug: string, sfx?: TravelSfx) => {
    setView("none");
    travel(`/${slug}`, { sfx });
  };

  /* active destination: follows homepage scroll sections, else the route */
  useEffect(() => {
    if (pathname !== "/") {
      const d = DESTS.find((d) => d.match(pathname));
      setActiveHref(d?.href ?? "");
      return;
    }
    setActiveHref("/");
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting && e.target.id in SECTION_TO_HREF) {
            setActiveHref(SECTION_TO_HREF[e.target.id]);
            return;
          }
        }
      },
      { rootMargin: "-42% 0px -42% 0px" }
    );
    Object.keys(SECTION_TO_HREF).forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, [pathname]);

  const stagStations = REGIONS.filter((r) => r.stagStation);

  const tip = (name: string, desc: string) => (
    <span className="nav-tip" role="tooltip">
      <span className="nav-tip-name block">{name}</span>
      <span className="nav-tip-desc block">{desc}</span>
    </span>
  );

  return (
    <>
      <nav className="nav-cluster" aria-label="World navigation">
        {/* ForensIQ stays a destination page but not a rail button (owner request);
            the section is still reachable from the homepage and the game menu keeps it. */}
        {DESTS.filter((d) => d.href !== "/ancient-basin").map((d) => (
          <div className="nav-item nav-dest" key={d.name}>
            <button
              className="nav-btn"
              data-active={activeHref === d.href}
              onClick={() => { playNavigationClick(); setView("none"); travel(d.href); }}
              aria-label={`${d.name} — ${d.desc}`}
              aria-current={activeHref === d.href ? "true" : undefined}
            >
              {d.icon}
            </button>
            <span className="nav-label" aria-hidden>{d.name}</span>
            {tip(d.name, d.desc)}
          </div>
        ))}

        <div className="nav-divider nav-dest" />



        <div className="nav-item">
          <button className="nav-btn nav-menu-btn" onClick={() => { playNavigationClick(); setView("drawer"); }} aria-label="Open navigation menu">
            {ICONS.menu}
          </button>
          <span className="nav-label nav-menu-label" aria-hidden>Menu</span>
          {tip("Navigate", "Open the destination menu with all sections explained.")}
        </div>
      </nav>

      {view === "stag" && (
        <div className="fixed inset-0 z-[95] grid place-items-center" style={{ background: "rgba(4,6,10,0.9)" }} role="dialog" aria-label="Stag stations">
          <div className="hk-frame max-w-lg w-full mx-6 p-8">
            <div className="flex items-baseline justify-between mb-4">
              <h2 className="font-display text-xl tracking-[0.14em]">Stag Stations</h2>
              <button onClick={() => setView("none")} className="text-sm" style={{ color: "var(--dim)" }} aria-label="Close">✕</button>
            </div>
            <div className="hk-rule mb-4" />
            <p className="prose-hk text-sm mb-5">
              &ldquo;Whichever station you wish to visit, just say the word.&rdquo; — opened stations only.
            </p>
            <ul className="grid grid-cols-2 gap-2">
              {stagStations.map((r) => (
                <li key={r.slug}>
                  <button
                    className="w-full text-left px-3 py-2 border transition-colors"
                    style={{ borderColor: "var(--hairline)", color: r.slug === currentSlug ? "var(--dim)" : "var(--bone)" }}
                    onClick={() => go(r.slug, "fast-travel")}
                    disabled={r.slug === currentSlug}
                  >
                    <span className="font-display text-[13px] tracking-[0.08em]">{r.name}</span>
                    <span className="block text-[11px]" style={{ color: "var(--dim)" }}>{r.bench ?? "station"}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}

      {/* mobile game menu (§9.6): styled like the game's own menu screens —
          ornate panel, diamond-framed sigils, selection glow, all labels visible */}
      {view === "drawer" && (
        <div className="nav-drawer" role="dialog" aria-label="Navigation menu" onClick={() => setView("none")}>
          <div className="game-menu" onClick={(e) => e.stopPropagation()}>
            <button className="game-menu-close" onClick={() => setView("none")} aria-label="Close menu">✕</button>
            <h2 className="game-menu-title">HOLLOWNEST</h2>
            <p className="game-menu-sub">Navigation</p>
            <div className="hk-rule game-menu-sep" />
            {/* ForensIQ stays a destination page but not a rail button (owner request);
            the section is still reachable from the homepage and the game menu keeps it. */}
        {DESTS.filter((d) => d.href !== "/ancient-basin").map((d) => (
              <button
                key={d.name}
                className="game-menu-row"
                data-active={activeHref === d.href}
                onClick={() => { playNavigationClick(); setView("none"); travel(d.href); }}
              >
                <span className="gmi-icon" aria-hidden>{d.icon}</span>
                <span>
                  <span className="gmi-name block">{d.name}</span>
                  <span className="gmi-desc block">{d.desc}</span>
                </span>
              </button>
            ))}
          </div>
        </div>
      )}
    </>
  );
}
