import type { AmbientKind } from "@/components/content/SectionAmbient";

/**
 * Shared destination config — the single source of truth for the eight
 * homepage sections AND their matching sub pages (§12: the full destination
 * carries the same design as its home section). LandingPage renders these as
 * full-screen scenes; DestinationPage/DestinationShell reuse the exact same
 * palette, background, character, typography hierarchy and particles.
 */

/* ── region palettes (§7) — blend bands sample the neighbor's deep tone ─ */
export const PALETTES: Record<string, { deep: string; mid: string; accent: string }> = {
  dirtmouth: { deep: "#263B50", mid: "#263746", accent: "#a8b8c8" },
  greenpath: { deep: "#315D4B", mid: "#315344", accent: "#7fbf8f" },
  "crystal-peak": { deep: "#49788B", mid: "#416177", accent: "#9fd8e8" },
  crossroads: { deep: "#43546A", mid: "#344153", accent: "#8fa3c0" },
  "white-palace": { deep: "#B9C4D0", mid: "#E5E8EC", accent: "#d8dee6" },
  "ancient-basin": { deep: "#314B5D", mid: "#324250", accent: "#8a9cc0" },
  "city-of-tears": { deep: "#172B40", mid: "#3A5269", accent: "#9fc2e8" },
  "kingdoms-edge": { deep: "#796346", mid: "#736047", accent: "#d8a860" },
};

export const hexA = (hex: string, alpha: number) => {
  const n = parseInt(hex.slice(1), 16);
  return `rgba(${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}, ${alpha})`;
};

/* ── section metadata (§6 — exact labels, characters, sides) ─────── */
export interface DestSection {
  id: string;
  home?: boolean;
  pageTitle?: string;
  groundShift?: number;
  regionKey: keyof typeof PALETTES;
  no: string;
  place: string;
  lead: string;
  bg: string;
  atmo: number;
  gradient: string;
  ambient: AmbientKind;
  ambientCount: number;
  char: { src: string; alt: string; h: string };
  flip: boolean; // true → character LEFT / content RIGHT
  title: string;
  body: string;
  cta: string;
  href: string;
  ctaGlow?: string;
}

export const SECTIONS: DestSection[] = [
  {
    id: "about",
    ctaGlow: "radial-gradient(46% 20% at 50% 74%, rgba(62,107,82,0.13), transparent 72%)",
    pageTitle: "About Me",
    groundShift: 130,
    regionKey: "greenpath",
    no: "02",
    place: "GREENPATH",
    lead: "Curiosity is the job description.",
    bg: "/assets/places/greenpath.webp",
    atmo: 0.85,
    gradient: "linear-gradient(180deg, #172B3B 0%, #172C28 18%, #1A382D 42%, #203F32 68%, #244637 82%, #1D3540 100%)",
    ambient: "leaf",
    ambientCount: 16,
    char: { src: "/assets/characters/hornet-protector.webp", alt: "Hornet, protector of Greenpath", h: "clamp(150px, 17vw, 225px)" },
    flip: true,
    title: "ABOUT.",
    body: "**Junior penetration tester** focused on **web and API security**. I take \"assume nothing\" seriously, possibly too seriously: every polished surface hides assumptions worth testing, every login form hides an access-control question worth asking, and every finding ends its journey in **a report people actually read**.",
    cta: "MORE ABOUT ME",
    href: "/greenpath",
  },
  {
    id: "skills",
    ctaGlow: "radial-gradient(46% 20% at 50% 74%, rgba(62,124,140,0.12), transparent 72%)",
    pageTitle: "Technical Skills",
    groundShift: 65,
    regionKey: "crystal-peak",
    no: "03",
    place: "CRYSTAL PEAK",
    lead: "Sharp tools, patient hands, and a healthy suspicion of anything that answers 200 OK.",
    bg: "/assets/places/crystal-peak.webp",
    atmo: 0.84,
    gradient: "linear-gradient(180deg, #1D3540 0%, #203B49 18%, #264B59 42%, #2D5665 68%, #315C6A 82%, #273D49 100%)",
    ambient: "crystal",
    ambientCount: 12,
    char: { src: "/assets/characters/crystal-guardian.webp", alt: "The Crystal Guardian", h: "clamp(180px, 19vw, 245px)" },
    flip: false,
    title: "SKILLS.",
    body: "Everything here was **earned in real labs and engagements**. No proficiency theater and no invented percentages: **a skill either carries evidence or stays unlisted**, and each category opens its full record in the Skills page.",
    cta: "EXPLORE ALL SKILLS",
    href: "/crystal-peak",
  },
  {
    id: "journal",
    ctaGlow: "radial-gradient(46% 20% at 50% 74%, rgba(68,89,122,0.12), transparent 72%)",
    pageTitle: "Technical Blog",
    groundShift: 85,
    regionKey: "crossroads",
    no: "04",
    place: "FORGOTTEN CROSSROADS",
    lead: "Real write-ups, including the parts that didn't go to plan.",
    bg: "/assets/places/crossroads.webp",
    atmo: 0.85,
    gradient: "linear-gradient(180deg, #273D49 0%, #283646 18%, #303F52 42%, #35475A 68%, #394B60 82%, #303D4A 100%)",
    ambient: "mote",
    ambientCount: 12,
    char: { src: "/assets/characters/false-knight.webp", alt: "The False Knight", h: "clamp(195px, 21vw, 270px)" },
    flip: true,
    title: "JOURNAL.",
    body: "Engagement notes, technical experiments, and lessons from the field. **The wrong turns are documented too**, because they teach the best lessons. **The three newest entries** appear here first.",
    cta: "READ THE BLOG",
    href: "/blog",
  },
  {
    id: "projects",
    ctaGlow: "radial-gradient(46% 20% at 50% 74%, rgba(139,152,166,0.10), transparent 72%)",
    pageTitle: "Projects",
    groundShift: 65,
    regionKey: "white-palace",
    no: "05",
    place: "WHITE PALACE",
    lead: "Built because doing it manually got old.",
    bg: "/assets/places/white-palace.webp",
    atmo: 0.86,
    gradient: "linear-gradient(180deg, #303D4A 0%, #3A4652 18%, #46515D 42%, #4D5965 68%, #535F6B 82%, #45515D 92%, #30404C 100%)",
    ambient: "essence",
    ambientCount: 10,
    char: { src: "/assets/characters/kingsmould.webp", alt: "A Kingsmould, guardian of the White Palace", h: "clamp(185px, 19vw, 245px)" },
    flip: false,
    title: "PROJECTS.",
    body: "Personal security tools and technical experiments, each documented with **its stack and what it actually does**. Nothing here is vaporware; the full gallery lives on the Projects page.",
    cta: "EXPLORE ALL PROJECTS",
    href: "/projects",
  },
  {
    id: "forensiq",
    ctaGlow: "radial-gradient(46% 20% at 50% 74%, rgba(80,110,134,0.12), transparent 72%)",
    pageTitle: "ForensIQ — Digital Forensics Project",
    home: false,
    groundShift: 100,
    regionKey: "ancient-basin",
    no: "06",
    place: "ANCIENT BASIN",
    lead: "The graduation project — a guided DFIR workflow.",
    bg: "/assets/places/ancient-basin.webp",
    atmo: 0.85,
    gradient: "linear-gradient(180deg, #30404C 0%, #263846 18%, #1D3443 42%, #203C4C 68%, #244354 82%, #263B4B 100%)",
    ambient: "void",
    ambientCount: 12,
    char: { src: "/assets/characters/broken-vessel.webp", alt: "The Broken Vessel", h: "clamp(135px, 15vw, 190px)" },
    flip: true,
    title: "FORENSIQ.",
    body: "ForensIQ is **the graduation project**: a **DFIR workflow** that turns a memory image into **a story an analyst can defend**. Artifacts are correlated, events ordered, and the incident timeline rebuilt in one guided pass, from raw memory to readable narrative.",
    cta: "DISCOVER FORENSIQ",
    href: "/ancient-basin",
  },
  {
    id: "research",
    home: false,
    ctaGlow: "radial-gradient(46% 20% at 50% 74%, rgba(68,89,122,0.12), transparent 72%)",
    groundShift: 105,
    regionKey: "city-of-tears",
    no: "07",
    place: "CITY OF TEARS",
    lead: "Long-form research from the rabbit holes worth documenting.",
    bg: "/assets/places/city-of-tears.webp",
    atmo: 0.85,
    gradient: "linear-gradient(180deg, rgba(58,82,105,0.30), transparent 44%, rgba(23,43,64,0.68))",
    ambient: "rain",
    ambientCount: 34,
    char: { src: "/assets/characters/soul-master.webp", alt: "The Soul Master", h: "clamp(185px, 20vw, 255px)" },
    flip: false,
    title: "RESEARCH.",
    body: "Vulnerability investigations and technical experiments, written up properly: **the trace, the hypothesis, the proof**, and whatever surprising thing turned up on the way. **The archive holds the full record.**",
    cta: "EXPLORE MY RESEARCH",
    href: "/city-of-tears",
  },
  {
    id: "contact",
    ctaGlow: "radial-gradient(46% 20% at 50% 74%, rgba(122,106,78,0.12), transparent 72%)",
    pageTitle: "Get in Touch",
    groundShift: 130,
    regionKey: "kingdoms-edge",
    no: "06",
    place: "KINGDOM'S EDGE",
    lead: "One good conversation beats any scanner.",
    bg: "/assets/places/kingdoms-edge.webp",
    atmo: 0.85,
    gradient: "linear-gradient(180deg, #30404C 0%, #303B3B 18%, #3B423C 42%, #454638 68%, #514A3A 82%, #45423B 92%, #0B1119 100%)",
    ambient: "ash",
    ambientCount: 14,
    char: { src: "/assets/characters/hornet-sentinel.webp", alt: "Hornet Sentinel, waiting at the edge", h: "clamp(125px, 14vw, 170px)" },
    flip: true,
    title: "CONTACT.",
    body: "Have a security project, a research idea, or a CTF team short a web player? **Let's talk.** Full contact details live on **the Contact page**.",
    cta: "GET IN TOUCH",
    href: "/kingdoms-edge",
  },
];
