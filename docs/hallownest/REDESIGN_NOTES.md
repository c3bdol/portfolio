# REDESIGN NOTES — design refinement pass (2026-11-18)

Scope: homepage → editorial landing page; world map → minimal 8-destination
navigator; character quality; layout/spacing system; audio consistency; nail
cursor; venom-style page transitions. Region pages preserved (working scenes,
bosses, hotspots, discovery, ambience) with one global fix: the interactive
scene layer now sits **below** the content layer (z 40 < 50), so characters can
never overlap text or buttons; panels portal above everything (z 90+).

## Skills used

- **impeccable** — invoked (context setup + craft floor); commands available for
  critique/polish passes; its craft-floor rules (contrast ≥4.5:1, 65–75ch
  measure, spacing rhythm, browser-surface theming, no kicker defaults) were
  applied: `--dim` raised for contrast, `::selection` themed, measure classes
  added, section rhythm tokens introduced.
- **ui-ux-pro-max, emil-design-engineering, animate, review-animations** — NOT
  INSTALLED in this environment (Skill lookup failed). Documented per §11.6;
  their responsibilities (layout/hierarchy critique, motion timing, animation
  review) were covered manually: motion grammar follows the venom project's
  ease curves (power3.in cover / power3.out retract), one authored moment per
  section (scroll reveal), reduced-motion safe.

## Changes by phase

1. **Audit** — found: map overloaded (20 markers + legend), nav buttons used 3
   different sounds, homepage was a fixed scene not a landing page, no spacing
   system, characters could overlap content (z-order), home ambience loud.
2. **Characters** — new `Knight.tsx` (CHARACTER_SHEETS.md documents the
   researched canonical traits); mask breakup refined (accent crack glow,
   elastic rotation wiggle). Original SVG only — no game assets (usage
   conditions disallow; see ASSET_MANIFEST.md).
3. **Map** — `WorldMap.tsx` rebuilt: exactly 8 destinations (Home/About/Skills/
   Blog/Projects/ForensIQ/Research/Contact), thin canonical paths, hover
   highlight synced between map + destination list, Back-to-Home action,
   navigation click sound.
4. **Homepage** — `LandingPage.tsx`: 8 sections in mandated order with exact
   headings/CTAs, two-column alternating character layout (§5.2), per-section
   environment band + CSS ambient particles, dynamic 3-latest-posts (never
   hardcoded), ForensIQ preview, honest REPLACE markers. Mask interaction kept.
5. **Spacing** — tokens (§6.1/6.2) in `:root`; `.hk-container` (1280px max,
   responsive padding), `.landing-section` rhythm, `.measure` (72ch),
   `.character-cell` (contained, never overlapping).
6. **Audio** — `playNavigationClick()`: ONE sound (ui-tick) at ONE volume for
   every side-nav button; homepage ambience gain ×0.75 (−25%); mute controller
   unchanged.
7. **Transitions** — venom-style organic blob from the interaction point
   (GSAP power3.in cover 0.55s / power3.out retract 0.6s), tinted with the
   destination palette; failsafe + reduced-motion fallback; Back/Forward safe.
8. **Cursor** — the Nail as the global cursor (authored SVG data-URI, hotspot
   at the tip); text fields keep the caret.

## Typography (§9)

EB Garamond (editorial headings) · Source Sans 3 (body) · JetBrains Mono
(metadata: eyebrows, dates, categories, reading time). Cinzel retired.

---

# ASSET PASS — downloaded Spriters Resource assets (2026-11-18, second pass)

Per the master redesign prompt §1: the owner downloaded the Hollow Knight
locations, characters, bosses and effect frames they intend to use; the homepage
now uses them. Mapping: `docs/ASSET_SECTION_MAPPING.md`. Processing pipeline:
`scripts/process-assets.sh` (24 MB raw → 1.4 MB WebP).

## Changes

1. **Hero (§2)** — the actual Knight is the Hero character: 9-frame
   `idle_still` sheet (2× Lanczos, CSS steps over background-position),
   Dirtmouth screenshot background, `WELCOME TO MY WORLD` label, primary
   EXPLORE MY WORLD visually distinct from VIEW MY PROJECTS, SCROLL TO DISCOVER
   hint. Grimm is not in the Hero (§2 explicit).
2. **Mask breakup (§2.2)** — rebuilt on the downloaded assets: clean head →
   cracked head (click 1) → eye-clip shard falls (click 2) → six clip-path
   shards of the real head scatter independently (click 3), downloaded
   `_ effects/bling` sheet plays, portrait reveals. Knight reacts per click.
   Portrait centered via margins (GSAP scale no longer displaces it); photo
   renders only after a successful preload (silhouette is the styled fallback,
   no raw alt text).
3. **Layer system (§3)** — every section: downloaded background → separate
   black overlay (`--atmo`, per-region 0.20–0.42; White Palace lightest) →
   region gradient sampled from the artwork → region particles → character →
   content. Overlay is never baked into the image.
4. **Eight sections (§5–§6)** — exact §6 copy (labels `REGION / CATEGORY`,
   headlines, CTAs, `EXPLORE MY WORLD`), per-section downloaded character on
   the mandated side, §8 two-column grid (characters never overlap content).
5. **Transitions (§7)** — 18vh blend bands fade each section into its
   neighbor's deep palette (prompt §7 table); no hard borders; White Palace
   keeps a local text scrim for contrast over the glowing glyph.
6. **Sidebar (§9)** — rebuilt: 8 destination buttons + map/stag/dreamgate/
   sound, rich hover AND keyboard-focus tooltips (name + description),
   scroll-spy active state (incl. Home at top), mobile drawer with visible
   labels + descriptions (no hover dependence), sound toggle silent when
   muting.
7. **Critique pass (§15/§16)** — `impeccable critique` dual-agent run (design
   review + detector). Fixed: P0 REPLACE stubs off the landing page (projects
   render real work + honest note; contact previews channels, details on the
   connection page), portrait payoff misalignment, Projects CTA below the
   fold, active-nav stick at top, stage-chip 10.5px numerals → 11.5px, chip
   tracking → 0.02em, scroll-hint contrast → ash, em-dash overuse reduced.
   Detector re-scan: 10 findings → 1 (documented false positive: bling-fx is
   a triggered VFX animation, not a buried raster).
8. **Audio (§10)** — verified unchanged: dirtmouth ambience gain 0.75 (−25%),
   one shared `playNavigationClick()` for all rail buttons.

## Verified in-browser (1440×900, 1920×1080, 390×844)

All 8 sections: correct background, character side, no overlap; mask sequence
stage-by-stage; tooltips on hover and focus; active rail follows scroll both
directions; CTAs navigate; Projects/Contact honesty pass; mobile: character in
flow, drawer navigation, no horizontal overflow.

---

# UX PASS — cursor, portrait, full-screen scenes, rail labels, game menu (third pass)

Owner feedback, all implemented and verified in-browser:

1. **Nail cursor is now the game's own art** — the "Old Nail" inventory icon
   (Hollow Knight Wiki, the game's item art), rotated 135° so the blade points
   up-left with the hotspot at the tip; 44px primary + 32px Safari fallback;
   the hand-drawn SVG nail is retired.
2. **Portrait is real** — the owner's photo (from Downloads, background
   removed) processed to `public/assets/portrait.jpg` (640×640, dark matte,
   face-positioned crop); the mask payoff now reveals the actual person; the
   "portrait placeholder" state only exists if no photo loads.
3. **Full-screen scenes** — desktop (≥1024px width and ≥800px height): each
   homepage section is exactly 100svh with `scroll-snap-type: y proximity`
   (never mandatory; mobile keeps natural growth). Section padding switches to
   `clamp(40px, 6.5vh, 88px)` so every section composes as one full screen.
4. **Rail hints** — every sidebar button now carries a small uppercase label at
   rest (HOME/ABOUT/SKILLS/JOURNAL/PROJECTS/FORENSIQ/RESEARCH/CONTACT, then
   MAP/STAG/DREAM/SOUND/MENU); labels brighten on hover/focus and the active
   one takes the accent; tooltips remain for the fuller description.
5. **Mobile game menu** — the Navigate button (labelled MENU on mobile) opens
   a Hollow Knight-style menu screen: ornate double-bordered panel, centered
   HOLLOWNEST title, diamond-framed sigil icons, selection-glow rows with the
   active destination highlighted, and a TOOLS group (World Map, Stag,
   Dreamgate, Sound). Closes via ✕ or backdrop tap.

---

# HIERARCHY PASS — darker layers, category-first titles (fourth pass)

Owner feedback, implemented and verified:

1. **Stronger black atmosphere** — per-section overlay raised (hero 0.30→0.45,
   about 0.42→0.52, skills 0.30→0.45, journal 0.32→0.48, projects 0.20→0.38,
   forensiq 0.32→0.48, research 0.35→0.50, contact 0.35→0.50) plus deeper
   region-gradient lower stops (≈0.55–0.72). Backgrounds stay recognizable;
   text contrast is now comfortable on every section.
2. **Category-first titles** — each section's primary heading is now its
   content identity (ABOUT. / SKILLS. / JOURNAL. / PROJECTS. / FORENSIQ. /
   RESEARCH. / CONTACT.). Place names moved out of the title position into the
   small numbered eyebrow ("06 · ANCIENT BASIN"). The former poetic headlines
   survive as an italic whisper line under the title (e.g. "The graduation
   project — the past leaves evidence."), so the narrative voice is kept
   without competing with the identity.
   Note: Ancient Basin holds ForensIQ (the graduation project); White Palace
   holds the general PROJECTS gallery — if the owner prefers the Ancient Basin
   title to read literally "PROJECTS.", it is a one-line change in
   `LandingPage.tsx` SECTIONS.
3. Hero eyebrow now carries the place breadcrumb too: "01 · DIRTMOUTH —
   WELCOME TO MY WORLD".

---

# DESTINATION PASS — sub pages carry their home section's design (fifth pass)

Owner direction: every full destination reachable from the homepage now opens
with the same design as the section that linked to it.

## Architecture

- `src/data/destinations.ts` — single source of truth: PALETTES, hexA and the
  eight section configs (bg, overlay depth, gradient, particles, character,
  number, place, category title, italic lead, body, CTA). LandingPage renders
  them as home scenes; destinations reuse the exact same data — no drift.
- `DestinationShell.tsx` — fixed layer stack (background → black overlay →
  region gradient → particles) + a full-viewport header scene with the same
  composition as the home section (eyebrow "NN · PLACE", category title,
  italic lead, character on the same side, "← BACK TO THE WORLD", CONTINUE
  hint). Page content scrolls over the fixed backdrop.
- `DestinationPage.tsx` — mounts the region's own content layout beneath the
  shell (content, ambience and features preserved).

## Wired destinations

| Home section | Destination | Content source |
|---|---|---|
| ABOUT. | /greenpath | LayeredEditorialLayout |
| SKILLS. | /crystal-peak | CrystalClusterLayout |
| JOURNAL. | /blog | JournalExplorer |
| PROJECTS. | /projects | projects index |
| FORENSIQ. | /ancient-basin | CaseStudyLayout |
| RESEARCH. | /city-of-tears | TallColumnsLayout |
| CONTACT. | /kingdoms-edge | WideContactLayout |

The region layouts' own header block (first eyebrow + first title inside their
top container) is hidden via `.destination-content` scoping — the shell owns
the page header; layout intros, panels and interactions stay intact.

The other 13 region pages (reachable via world map / stag) keep their original
SVG-scene design — no downloaded backgrounds exist for them; they can adopt
the shell later if the owner downloads those location assets.

---

# COPY PASS — semi-formal voice with details and dry humor (sixth pass)

Owner direction: titles and supporting copy should be semi-formal, carry the
important details, and keep a sense of humor.

- Category titles stay as the identity anchors (ABOUT. / SKILLS. / …); the
  italic lead under each title now carries one dry-humor line with substance:
  hero "I test web applications and APIs for a living: a polite way of saying
  I break things (with written permission)…"; skills "…a healthy suspicion of
  anything that answers 200 OK."; projects "Built because doing it manually
  got old."; forensiq "Computers remember everything. Great news if you're
  the investigator."; journal "Real write-ups, including the parts that
  didn't go to plan."; research "…the rabbit holes worth documenting.";
  contact "One good conversation beats any scanner."
- Bodies keep the concrete details (role, DFIR pipeline, evidence-first skill
  policy, honest placeholders) — no fabricated claims, no em-dash pileups.
- Layout intros aligned where visible: Greenpath ("The metaphor writes
  itself.") and the ForensIQ case study ("Computers make terrible witnesses
  but excellent evidence…"). Crystal Peak, City of Tears and Kingdom's Edge
  intros already carried the tone and stay.
- Since `destinations.ts` drives both the home sections and the destination
  pages, the voice is identical everywhere.

---

# HIGHLIGHT PASS — key phrases made visible (seventh pass)

Owner direction: the important text parts should be highlighted for easier
reading.

- New rule: `.landing-sub strong` and `.prose-hk strong` render in bright bone
  ink (600 weight) with a subtle underline tinted by the section's region
  accent (`--region-accent`, which each home section and destination shell
  already sets).
- The shared copy in `destinations.ts` marks key phrases with `**…**`; a small
  `RichText` renderer expands them for the home sections (bodies) and the
  same strings flow to destinations. Hero body uses inline <strong>.
- Highlighted phrases: role + discipline + "a report people actually read"
  (about); "earned in real labs and engagements" / "a skill either carries
  evidence or stays unlisted" (skills); "the wrong turns are documented too"
  (journal); "its stack and what it actually does" (projects); "the
  graduation project" / "DFIR workflow" / "a story an analyst can defend"
  (forensiq); "the trace, the hypothesis, the proof" (research); "Let's
  talk" + "the connection page" (contact); hero "(with written permission)".
- Destination layout intros highlighted too: "The interesting bugs live off
  the paved road" (greenpath), "Computers make terrible witnesses but
  excellent evidence" (ancient basin), "a skill either carries evidence or
  stays unlisted" (crystal peak), "Entries are engraved only when published"
  (city of tears). Verified: bone color 600 weight + accent underline on both
  home and destination pages.

---

# PROFESSIONAL PASS — recruiter-first content, selective game references (master prompt v2)

Direction: professional content with standard cybersecurity terminology;
Hollow Knight stays as the visual identity. Implemented:

## Content & CTAs
- Hero rebuilt name-first per §4: "ABDOL." + role line + the exact §4
  introduction (highlighted), CTAs VIEW MY PROJECTS (primary) + DOWNLOAD CV
  (secondary) + quick links GitHub / LinkedIn / Contact. Mask interaction and
  "THE PERSON BEHIND THE MASK" label kept (§6 selective reference); the
  "BEYOND THE MASK" theme now lives only in the reveal payoff.
- DOWNLOAD CV serves a real PDF generated from portfolio data by
  `scripts/generate-cv.py` -> public/cv/ABDOL-CV.pdf (honest placeholders for
  certifications/contact; nothing fabricated).
- Section CTAs professionalized: MORE ABOUT ME, READ THE BLOG, GET IN TOUCH
  (EXPLORE MY JOURNEY / EXPLORE THE FULL JOURNAL / ESTABLISH CONNECTION
  retired). Bodies de-lore'd: "in the peak" -> "in the Skills page",
  "beyond the palace doors" -> "on the Projects page", "the connection page"
  -> "the Contact page".
- Destination pages: "BACK TO THE WORLD" -> "BACK TO HOME"; layout labels
  professionalized (CONTACT CHANNELS, IMPLEMENTATION STATUS — REPORTED
  HONESTLY, Security tooling, Research interests); layout intros de-lore'd
  (Greenpath, Ancient Basin, City of Tears). "BACK TO THE WORLD MAP" kept —
  the map is a sanctioned navigation landmark (§7).
- Region names in eyebrows and the world map remain as small visual landmarks
  (§2, §6, §7); big titles stay the professional categories.

## Professional View (§9)
- Toggle in the sidebar rail (briefcase, label PRO) + a TOOLS row in the
  mobile game menu; persisted in localStorage and applied pre-paint by an
  inline layout script (no animation flash; suppressHydrationWarning on
  <html> for the class restore).
- When enabled: ambient particles thinned to one third (CSS), Knight/character
  idle animations paused, environmental ambience muted (AudioProvider ramps
  gain; SFX unaffected), content and visual identity unchanged.
- Default experience remains the immersive one; toggle is optional.

## Verified
Home hero (desktop + mobile, no horizontal overflow), CV download serves
application/pdf, section CTAs, destination pages (BACK TO HOME, professional
labels), Professional View cycle (124 -> 39 visible particles, idle animation
paused, restore on toggle-off, persistence across reloads).

---

# LAYOUT PASS — centered content, trimmed rail, compact destinations (eighth pass)

Owner refinements, all implemented and verified:

1. **Landing content centered** — every home section's text block (eyebrow,
   title, lead, body, previews, CTA) is center-aligned and centered within the
   grid; the character stays as the counterweight on its side.
2. **Sidebar trimmed** — ForensIQ rail button removed (the section and its
   destination page remain, reachable from the homepage); World Map, Stag and
   Dreamgate rail buttons removed (the game menu and world map keep those
   utilities). Rail now: Home, About, Skills, Journal, Projects, Research,
   Contact + Sound, Pro, Menu.
3. **Rail buttons aligned** — fixed-width 68px labels keep every button in one
   vertical column regardless of label length.
4. **Darker backgrounds** — black atmosphere overlay raised ~0.10 per section
   (hero 0.55, about 0.60, skills 0.55, journal 0.58, projects 0.48,
   forensiq 0.58, research 0.58, contact 0.58).
5. **Compact destination heroes** — the shell header is no longer a full-screen
   act: title + character sit in a short header and the page content starts
   directly beneath (layout top padding and min-height neutralized inside
   .destination-content), so the boss is part of the content, not a section
   of its own.

---

# REFINEMENT PASS — pro-view bosses off, journal lamps, centered clusters, performance (ninth pass)

Owner refinements, implemented and verified:

1. **Professional View removes characters entirely** — `.pro-view` hides
   character cells and the Knight sprite and stretches `.landing-grid` /
   `.hero-grid` to a single centered 880px column in every section and on
   destination pages. Content is the only thing on screen.
2. **Journal write-ups framed** — each article is now an HK-framed card
   (double corner border, darker 82%-ink panel) with a soft region-accent
   lamp glow from the top corner — the Forgotten Crossroads "light" the owner
   referenced — and a stronger glow on hover.
3. **Centered clusters** — hero grid and landing grids capped at 1100px and
   centered, so boss + content form one centered composition per section.
4. **Performance (§10)** — `react-dom preload()` warms the LCP background
   (dirtmouth.webp, 30KB) and the Knight sheet (67KB) at module load; section
   character images are `loading="lazy" decoding="async"`; all art stays WebP
   (places 688KB total, characters 236KB). Home HTML ~88KB at ~0.12s.
5. **Sub-page spacing killed** — destination hero padding tightened
   (28px top) and layout `pt-24`/`min-h-dvh` neutralized inside
   `.destination-content`; title, boss and first content panel now share the
   first screen.
6. **First-visit PRO hint** — 1.4s after first load, a small note pops from
   the rail's PRO button ("Visiting for work? Try Professional View…") while
   the button pulses; "Got it" or 12s auto-dismiss persists the flag so it
   shows once.
7. **Rail buttons enlarged** — 44px → 50px, icons 20 → 23px.

---

# LAYOUT PASS 2 — centering, grounding, cursors, pro view (tenth pass)

Owner refinements, implemented and verified:

1. **Hero top padding** — content no longer hugs the top (pt-24).
2. **Sections top-aligned + centered** — landing grids are horizontally
   centered with content top-aligned (align-items: start), single centered
   column (max 880px; Pro View stretches to 1200px — inline widths moved to
   classes so Pro View can override).
3. **Mask panel reduced** — 320px → 258px card, head 138×151.
4. **Sound button aligned** — rail labels are absolutely positioned left of
   the buttons, so every button stacks in one exact column.
5. **Backgrounds darker again** — atmo +0.07/0.08 per section (hero 0.55,
   about 0.68, skills 0.63, journal 0.66, projects 0.56, forensiq 0.66,
   research 0.66, contact 0.66).
6. **Cursor upgraded** — 64px default with a dark halo silhouette (readable
   on any background), plus a second direction variant used over clickable
   elements (a/button/[role=button]): the nail points straight down with the
   hotspot at its tip.
7. **ForensIQ folded into Projects** — the standalone homepage section is
   gone; the four-stage flow + a "VIEW FORENSIQ CASE STUDY" button now live in
   the Projects section, and /ancient-basin remains the full case study
   (marked `home: false` in the shared config so destination routing is
   untouched). Section numbering on the home page skips 06 (ForensIQ's own
   page number).
8. **Article hover sound removed** — the /blog archive rows played a sound on
   pointer-enter (`JournalIndex.tsx`); removed, keeping only the visual
   pull-out. Interactive audio stays limited to navigation clicks and the
   mask interaction.
9. **Knight smaller + grounded** — frame width clamp 122–168px, anchored to
   the Dirtmouth ground fog (bottom 96px). All section bosses are now
   absolutely positioned ground-standing elements (`.section-boss`, per-
   section bottom offset from `groundShift`), hidden below 1024px and in Pro
   View; they never overlap the centered content column.
10. **"Unofficial fan work" text removed** from the visible site (global
    footer + blog page). Attribution stays in README/docs.
11. **Performance** — preloads + lazy images from the previous pass verified;
    home HTML ~88KB @ 0.12s, all art WebP.

Note: Turbopack dev CSS staleness requires a full `rm -rf .next` restart after
CSS edits — three visual bugs in this pass were stale-CSS artifacts, not code.

---

# MODBOSS PASS — owner-modified creative poses (eleventh pass)

The owner created modified boss art in `modboss/` (creative poses) and asked
for the originals to be replaced, backgrounds removed, and darker backgrounds.

- `scripts/process-modboss.sh` removes the baked backgrounds (corner/edge
  flood-fill per image; False Knight's dark armor needed 8% fuzz with 8 flood
  points to avoid eating the armor; the Knight JPG got despeckle first) and
  installs trimmed WebPs:
  - crystal.webp (juggling crystals) -> characters/crystal-guardian.webp
  - false_knight.webp (reading a map) -> characters/false-knight.webp
  - hornet_about.webp (shrug pose) -> characters/hornet-protector.webp
  - hornet_contact.webp (wave pose) -> characters/hornet-sentinel.webp
  - kinght.jpg (holding a map) -> knight/knight-mod.webp
- The hero Knight now renders this static modified figure (SpriteKnight
  rewritten; sprite-sheet idle retired for the hero — the sheet stays on disk
  unused). Reacting state still lifts/brightens on mask clicks.
- Backgrounds darkened again: atmo hero 0.62, about 0.74, skills 0.70,
  journal 0.72, projects 0.62, forensiq 0.72, research 0.72, contact 0.72.
- Verified every section: creative poses grounded, no background remnants,
  text contrast strong.

---

# MASTER UPDATE PASS — professional consolidation (twelfth pass)

Per the master update prompt: mature, professional, recruiter-first; Hollow
Knight kept as atmosphere only.

## Removals
- **All bosses and large characters** — home section figures, destination
  shell characters, and the region pages' SVG BossStage rendering stopped
  (component files retained, nothing deleted).
- **The mask reveal / "person behind the mask"** — interaction, panel, and
  handlers removed. The hero now carries the owner's real portrait
  (public/assets/portrait.jpg, grayscale + bottom-fade blend, no frames or
  glow) integrated below the identity block.
- **Pro Mode** — button, hint pop-up, toggle logic, localStorage, pre-paint
  script, and all .pro-view CSS removed; the professional stretched layout
  (full-width centered content) is now the default everywhere.
- **All environmental ambience** — AudioProvider's ambience engine is
  disconnected (setAmbience is a no-op; no audio files load). The sound
  toggle button was removed with it. Navigation click sounds remain.
- **World Map** — /map route, MapRoute component, and every map button across
  layouts replaced with Back to Home actions.
- **Research** — homepage section, /city-of-tears route (404), nav entry, and
  scroll-spy mapping removed.
- **"READ THE SIGN AGAIN"** — removed from Contact (its handler cleaned).

## Additions & fixes
- **Back to Top** — every destination page's forward hint replaced with a
  centered BACK TO TOP button (smooth scroll).
- **Skills crystal** — a single crystal now sits immediately left of the
  "TECHNICAL SKILLS" heading (the per-skill crystal decorations removed).
- **Professional titles** — destination pages: About Me / Technical Skills /
  Technical Blog / Projects / ForensIQ — Digital Forensics Project / Get in
  Touch; metadata `... | c3bdol`; homepage h2s match; brand text reads exactly
  `c3bdol - Portfolio & Blog`.
- **Navigation race (§13)** — mid-transition clicks now update a pending
  destination ref; the cover completion pushes the LATEST destination. Latest
  click always wins (verified with three rapid clicks).
- **Scrolling (§15)** — scroll snapping removed entirely; native scrolling.
- **Gradients (§14)** — consistent #0B1119 foundation, radial regional
  accents (Dirtmouth #263B50 … Kingdom's Edge #796346), overlay tint matched.
- **Typography (§5)** — landing titles enlarged (clamp 34–58px).

---

# REFINEMENT PASS — six sections, exact gradients, native scroll, scroll-to-top (thirteenth pass)

Per the detailed landing refinement prompt:

## Structure (§1)
- Landing page = exactly six sections: Home, About, Skills, Blog, Projects,
  Contact (ForensIQ and Research landing sections removed; the ForensIQ
  destination page remains separately). Contact renumbered to 06 in the
  landing sequence.

## Gradient system (§2)
- The atmo-overlay + blend-band architecture is replaced by exact per-section
  vertical gradients as opaque foundations, with the Hollow Knight environment
  art screen-blended ABOVE the gradient at 18% opacity and edge-faded
  (mask 0→20%→80%→100%) so locations stay subtle but visible and section
  boundaries meet seamlessly (the exact §2.3 stops, including the mandatory
  handoff colors: #172B3B / #1D3540 / #273D49 / #303D4A / #30404C / #263B4B).
- Contact fades back to #0B1119 at the page end.
- Per-region CTA radial highlights (muted blue/green/cyan/slate/silver/
  bronze) positioned around the CTA zone (§2.5).

## Scrolling (§3)
- All scroll snapping removed (align + proximity rules) — native continuous
  scrolling; no fixed heights (sections grow naturally); body overflow-x
  hidden; reduced-motion respected.

## Scroll-to-Top (§4)
- New global fixed button (ScrollToTop.tsx): 46px circular arrow bottom-right
  (28px desktop / 22px tablet / 16px mobile + safe-area insets), appears after
  350px, expands into a "Go to top" pill on hover AND keyboard focus, smooth
  scroll to the current page top. The in-header destination button was
  removed in its favor; the nav rail shifted up to clear it.

## Spacing & typography (§5–§7)
- Destination page titles: consistent top spacing tokens (124px desktop /
  100px tablet / 82px mobile), container max 1240px.
- Desktop typography up ~8-12%: section titles clamp(2.8rem, 4vw, 4.5rem),
  leads clamp(1.6rem, 2.2vw, 2.3rem), descriptions
  clamp(1.05rem, 1.2vw, 1.25rem), card titles 1.2rem, CTA buttons px-8 py-4,
  card padding p-5.
- Mobile compact (§7): titles clamp(1.9rem, 6vw, 2.5rem), paragraphs
  clamp(0.9rem, 2.5vw, 1rem), section padding 48px, card padding 14-16px
  below 400px.

## Verified
Gradient continuity at every boundary (no seams after the image edge-fade),
native scrolling, scroll-to-top behavior (hidden at top, appears at 350px,
hover pill expansion, smooth return), rapid-click navigation (last wins),
mobile compact layout with no horizontal overflow.

---

# FIX PASS — rail clearance on mid-size viewports (fourteenth pass)

Owner report: on the Projects page the text content was not contained within
its card borders at mid-size viewports.

Root cause: the fixed navigation rail (labels + buttons, ~154px from the right
edge) overlapped the page content between 900–1449px, and the Projects page
removed its own horizontal padding at ≥768px (`md:px-0`).

Fixes:
- `.destination-hero` / `.destination-content` now carry consistent horizontal
  padding (24px base) and cap their containers at
  `min(1240px, calc(100vw - 340px))` between 900–1449px so the rail never
  covers cards or text; ≥1450px restores the centered 1240px container.
- The Projects page keeps `px-6` at all widths.
- Verified at 1000px: no horizontal overflow, cards fully contained, rail
  clear of content.
