# ASSET MANIFEST — usage decisions

## Policy

1. No Hollow Knight game files (sprites, art, audio, maps, fonts) are used,
   downloaded, extracted, or redistributed. Team Cherry's official art/audio is
   **reference only** (their FAQ restricts reuse).
2. Wiki images (cdn.wikimg.net) are game screenshots — **reference only**, never
   embedded or hotlinked.
3. Wiki *text* is CC BY-SA 3.0 — used only for short research notes, always
   paraphrased into original wording; no republished passages.
4. All site visuals are **original SVG/CSS/canvas recreations** (Mode B) of the
   documented compositions; all audio is **originally synthesized**; all text is
   original (game-inspired voice where noted).
5. Third-party runtime deps: fonts are Google Fonts (OFL: Cinzel, EB Garamond)
   served via next/font; code deps per package.json.

## Asset register

Type codes: **Original** (created for this project) · **Licensed** (open license,
attributed) · **Reference-only** (studied, never embedded).

| Asset ID | Region | Element | Canonical reference | Source URL (studied) | License | Usage approval | Local path / implementation |
|---|---|---|---|---|---|---|---|
| HK-REF-001 | all | reference set | Areas list & descriptions | https://hollowknight.wiki/w/Areas_(Hollow_Knight) | CC BY-SA 3.0 (text) | Reference only | paraphrased notes in WORLD_BIBLE.md |
| HK-REF-002 | 16 regions | boss validation | boss pages + API `area` field | https://hallownest-api.vercel.app/api/v1/boss/{slug} | site's own license; dataset not copied | Reference only | validation results in BOSS_MATRIX.md |
| HK-REF-003 | all | geography | lorearmory.com/hollowknight/map + hollowknightinteractivemap.com | see left | site content, all-rights-reserved | Reference only | original simplified map in WorldMap.tsx |
| HK-REF-004 | — | dialogue voice | jdvannest/HollowKnightTextDatabase | github.com | repo license | Reference only | original dialogue only |
| HK-REF-005 | all | art direction | teamcherry.com.au (incl. Green Path tour post) | https://www.teamcherry.com.au/blog/the-green-path-a-hollow-knight-tour | all-rights-reserved | Reference only | composition notes per region |
| BG-<region> | each | Layer 01–03 background | e.g. "Dirtmouth town + well + graveyard" | per-region wiki page (REGIONS table in WORLD_BIBLE) | HK art © Team Cherry | Reference only → recreated | `src/components/scenes/<slug>Scene.tsx` (Original) |
| BOSS-<id> | each | Layer 06 character | canonical boss silhouette | wiki boss pages | HK art © Team Cherry | Reference only → recreated | `src/components/bosses/<id>.tsx` (Original) |
| FX-<region> | each | Layer 04 particles | region-specific effect (rain, spores, ash…) | per-region wiki pages | behavior description original | Original | `src/components/world/ParticleField.tsx` emitters |
| FONT-001 | all | display type | Trajan-style serif | Google Fonts | SIL OFL 1.1 | Licensed | Cinzel via next/font |
| FONT-002 | all | body type | serif body | Google Fonts | SIL OFL 1.1 | Licensed | EB Garamond via next/font |
| SFX-001…012 | global | interaction sounds | mask crack, fragment, discovery, travel, bench, journal, map, dream, ui tick, boss react | original synthesis (scripts/generate-audio.mjs) | Original | Original | `public/assets/audio/*.wav` (generated) |
| AMB-<region> | each | ambience | procedural graphs | original synthesis (WebAudio) | Original | Original | `src/lib/audio/ambience.ts` recipes |

## Generated audio register (scripts/generate-audio.mjs)

| File | Sound | Synthesis |
|---|---|---|
| mask-crack-1/2/3.wav | 3-click mask breakup, escalating | noise burst + inharmonic partials, rising BW |
| mask-shatter.wav | final breakup | granular noise cascade |
| discovery.wav | region title card | soft fifth chime + shimmer |
| fast-travel.wav | stag/dreamgate | whoosh (filtered noise sweep) + low thump |
| bench.wav | bench rest | warm two-note resolve |
| journal.wav | journal/map open | paper flick (band-passed noise tick) |
| dream.wav | dream transitions | reversed-padded sine swell |
| ui-tick.wav | generic UI | 8ms tick |
| boss-react.wav | character hover/click | character-neutral soft accent |

## Portrait placeholder

`public/assets/portrait.jpg` — **REPLACE with ABDOL's real photo** (wearing the
mask until the 3-click reveal; the site masks it automatically). Until replaced,
an original stylized silhouette (`MaskedVessel` SVG) is shown instead and labeled
as placeholder in the data file.
