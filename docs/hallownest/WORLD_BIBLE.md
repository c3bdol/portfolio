# WORLD BIBLE — ABDOL | Beyond the Mask

A living, explorable Hollow Knight-inspired portfolio for ABDOL (Junior Penetration
Tester — Web & API Security). **Unofficial fan work.** All illustrations, audio and
text on the site are original works created for this project; no game files, sprites,
audio, or official art are used or redistributed. Hollow Knight and Hallownest are
the property of Team Cherry.

## 1. Research record

Sources consulted (see ASSET_MANIFEST.md for licensing):

- **Hollow Knight Wiki** (hollowknight.wiki) — MediaWiki API used to pull the canonical
  area list (`Areas (Hollow Knight)`) and per-region description extracts for all 20
  regions, plus page-existence checks for every boss/guardian name. Wiki text is
  CC BY-SA; only short paraphrased research notes were taken, no text is republished.
- **Hallownest API** (hallownest-api.vercel.app, `api/v1/boss/{slug}`) — validated the
  boss→area association for 16 bosses via the `area` field. Verified 2026-11-18.
- **hallownestapi.dev** — DNS dead at time of writing; the API is served from the
  vercel.app base instead (the site docs still reference the .dev base).
- **Lore Armory map / HK Interactive Map** — used conceptually for geographic
  relationships (which region borders which); no map content reproduced.
- **Team Cherry** (teamcherry.com.au) — official FAQ consulted regarding asset
  restrictions; conclusion: official art/audio is NOT reusable → Mode B everywhere.
  The "Green Path — a Hollow Knight Tour" dev post was reviewed for Greenpath's
  art direction: verdant entry to the Fungal Wastes, acid-choked pools (serene
  surface, deadly beneath), ambient bug-life, gusts, distant tremors, moody
  lighting — reflected in the Greenpath scene and ambience recipe.
- **HollowKnightTextDatabase (GitHub)** — consulted for character voice research;
  no dialogue copied; all site dialogue is original.

Boss→area validation result: all 16 API-seeded bosses returned the exact area the
design matrix assigns them. `Elder Baldur`, `Siblings`, `Kingsmould` are not in the
API's boss set — consistent with their classification as **guardians/enemies**, kept
in metadata as such.

## 2. Global visual language

- **Rendering:** every environment is an original layered SVG composition (Mode B
  recreation of the real location's composition), drawn from the documented
  references — never a stock fantasy background, never a recolored template.
- **Silhouette-first:** HK reads through strong black silhouettes over desaturated
  mid-tones with one saturated accent per region. All scenes follow: dark silhouette
  foreground → mid architecture → far pale/blue atmosphere → accent light sources.
- **Line & shape:** rounded organic stone edges, occasional straight chiseled
  architecture (city/palace), asymmetry in rock masses; no 90° grid caves.
- **Palettes (anchor accents per region):** Dirtmouth #8a9bb0 twilight blues/grays;
  King's Pass #6b7c8f stone blue; Crossroads #4a5568 blue-gray; Greenpath #3f7d3a
  moss greens; Fog Canyon #7fa8c9 pale mist blues; Fungal Wastes #9b6bb3 purple/
  ochre; Queen's Gardens #d8e6dc white-green; Crystal Peak #59c8d8 cyan; Resting
  Grounds #9aa8c0 blue-gray + soul white; City of Tears #5a7a9e blue + lamp amber;
  Royal Waterways #7a8a6e pipe-green; Deepnest #1a1420 near-black + pale silk;
  Ancient Basin #8a93a6 pale slate; Abyss #06070c void black + faint white; Kingdom's
  Edge #b8895a ash orange; Hive #d8a832 honey gold; Colosseum #a8683a arena bronze;
  White Palace #e8e4d8 white-gold; Godhome #c9b06a golden dream; Howling Cliffs
  #7a8fa0 windy gray-green.
- **Type:** Cinzel (display, Trajan-style serifs — closest open-license relative of
  the game's UI voice) + EB Garamond (body). Mono not used except data tables.
- **UI motifs (original adaptations):** thin double-rule serif frames with small
  corner flourishes; soul-white separators; bench/stag/dreamgate icons as original
  minimal glyphs; region title cards in Cinzel over vignette.
- **Motion grammar:** slow vertical drift for floating things; 0.6–1.4s entrance
  fades; parallax max ±14px desktop / ±4px mobile; `prefers-reduced-motion` kills
  particles, parallax and entrances (static render retained).

## 3. Layer architecture (all 20 pages)

```
01 Distant background   — far atmosphere, depth haze (per-region gradient + shapes)
02 Main background      — the recognized location composition (original SVG)
03 Atmospheric depth    — fog / light shafts / vignette layer
04 Particle effects     — canvas ParticleField, region-specific emitters
05 Local objects        — benches, signs, statues, mushrooms, pipes, relics…
06 Boss / guardian      — unique SVG character, entrance + idle + hover + click
07 Foreground           — dark silhouette props, vignette bottom
08 Character/interactive — hotspot objects & the Knight-inspired vessel
09 Content interface    — region-specific layout (Part 8 of the spec)
```

## 4. Audio grammar

- Ambience: procedural WebAudio graphs (filtered noise beds + slow LFOs + region
  drones), crossfaded 1.5s between regions.
- SFX: original synthesized WAVs generated by `scripts/generate-audio.mjs`
  (spectrum-sequenced synth), played via Howler; list in ASSET_MANIFEST.md.
- Preferences: default ON, persisted, autoplay-policy respected (first gesture
  unlocks), global 1s spacing to avoid spam, persistent mute control.

## 5. Canonical geography (for the World Map — original drawing)

Relationships verified against wiki sub-area/exit notes + map sources:

- Surface: Dirtmouth (center-north), Howling Cliffs (far northwest).
- Upper kingdom: Forgotten Crossroads (below Dirtmouth), Crystal Peak (east lift
  from Dirtmouth), Resting Grounds (southeast of Peak).
- Mid kingdom: City of Tears (east-center), Royal Waterways (below city),
  Queen's Gardens (far west), Fog Canyon + Greenpath (southwest),
  Fungal Wastes (south-center).
- Deep kingdom: Deepnest (southwest deep), Ancient Basin (center deep),
  Kingdom's Edge (far east), The Hive (below Kingdom's Edge),
  Colosseum of Fools (east, high).
- Bottom: The Abyss (bottom-center). Dream realms: White Palace (in the Abyss),
  Godhome (dream, entered from the Junk Pit area).

## 6. Content mapping (portfolio voice)

Every region's content comes from ABDOL's real profile; nothing fabricated:
junior pentester (web & API), ForensIQ graduation project, journal articles,
labs/CTFs actually completed, tools actually built. Placeholders are marked
"REPLACE:" in the data files. Character voice for NPC-flavored copy is original,
inspired by (not copied from) the studied dialogue database.
