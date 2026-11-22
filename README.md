# HALLWNEST — Beyond the Mask (ABDOL)

A living, explorable **Hollow Knight-inspired** portfolio for ABDOL — Junior
Penetration Tester (Web & API Security). Twenty regions, each with an original
recreated environment, its canonical boss or guardian, region-specific particles,
layout, ambience and transitions. One world, one coherent map.

> **Unofficial fan work.** Hollow Knight and Hallownest are the property of
> Team Cherry. The homepage uses fan-downloaded Spriters Resource screenshots
> and character rips as decorative tribute at the owner's explicit direction;
> region pages, audio and text remain original creations. Not for commercial
> use. Asset provenance: `docs/ASSET_SECTION_MAPPING.md`.

## Quick start

```bash
npm install
node scripts/generate-audio.mjs   # writes original SFX WAVs (already committed)
bash scripts/process-assets.sh    # processes downloaded assets -> public/assets (already run)
npm run dev                       # http://localhost:3000
npm run build && npm start        # production
```

## The world

| # | Region | Route | Holds |
|---|---|---|---|
| 01 | Dirtmouth | `/` | Identity + three-click mask breakup & portrait reveal |
| 02 | King's Pass | `/kings-pass` | Professional journey (vertical milestone path) |
| 03 | Forgotten Crossroads | `/forgotten-crossroads` | Journal hub (3 latest posts) |
| 04 | Greenpath | `/greenpath` | About & philosophy |
| 05 | Fog Canyon | `/fog-canyon` | API security (BOLA/IDOR/auth) |
| 06 | Fungal Wastes | `/fungal-wastes` | Labs |
| 07 | Queen's Gardens | `/queens-gardens` | Community |
| 08 | Crystal Peak | `/crystal-peak` | Skills & tools |
| 09 | Resting Grounds | `/resting-grounds` | Education & milestones |
| 10 | City of Tears | `/city-of-tears` | Research (long-form articles) |
| 11 | Royal Waterways | `/royal-waterways` | Engineering & architecture |
| 12 | Deepnest | `/deepnest` | Advanced research & reports |
| 13 | Ancient Basin | `/ancient-basin` | ForensIQ case study |
| 14 | The Abyss | `/the-abyss` | Deep investigation philosophy |
| 15 | Kingdom's Edge | `/kingdoms-edge` | Contact & opportunities |
| 16 | The Hive | `/the-hive` | Automation & tools |
| 17 | Colosseum of Fools | `/colosseum-of-fools` | CTF archive |
| 18 | White Palace | `/white-palace` | Featured projects |
| 19 | Godhome | `/godhome` | Demonstrated capabilities |
| 20 | Howling Cliffs | `/howling-cliffs` | External profiles |

Plus `/blog`, `/blog/[slug]`, `/projects`, `/map`. Navigation: bench (home),
world map, stag fast-travel (canonical stations only), dreamgate (return),
persistent sound toggle. Every region transition is location-specific
(well-descent, tunnel, dream, gate, flash…).

## Architecture

```text
src/
  app/                    routes; [slug] serves all 19 non-home regions
  lib/
    types.ts              RegionConfig / BossSceneConfig / emitters — the contracts
    hooks.ts              reduced-motion, fine-pointer, pointer norm, storage
    audio/
      AudioProvider.tsx   WebAudio engine: procedural ambience + Howler SFX + synth fallback
      ambience.ts         20 region ambience recipes
    content/blog.ts       MDX pipeline (gray-matter + remark/rehype)
  data/
    regions.ts            the 20 region configs (particles, interactables, palettes)
    bosses.ts             20 validated boss/guardian configs
  components/
    world/                RegionScene, ParticleField, ParallaxLayer, BossStage,
                          Interactable, DiscoveryOverlay, TransitionDirector,
                          NavOverlay, WorldMap
    scenes/               one original layered SVG environment per region + registry
    bosses/               one original SVG character per boss + registry
    content/              one region-specific layout per region + registry
content/blog/             journal articles (.mdx)
public/assets/audio/      generated original SFX (scripts/generate-audio.mjs)
docs/hallownest/          World Bible, Region/Boss matrices, Asset Manifest
```

## Before launch — replace placeholders

| What | Where |
|---|---|
| Real portrait photo | `public/assets/portrait.jpg` (mask reveal uses it automatically) |
| Email / LinkedIn / GitHub | search for `REPLACE` across `src/` |
| Real tools & repos | `src/app/projects/page.tsx`, The Hive cells |
| Real CTF records | Colosseum layout (`#ctf`) |
| Verified stack details | ForensIQ section |

Nothing is fabricated: placeholder content is marked, stats and certifications
appear only once real.

## Testing

Per-region visual comparison sheets live in `docs/hallownest/VISUAL_COMPARISON.md`
(reference composition notes vs implemented scene, per Part 15 of the spec).

## Deployment & code protection

The site deploys to **GitHub Pages** from the private source repo. Pushes to
`main` trigger `.github/workflows/deploy.yml`, which builds a static export,
obfuscates every bundle, and publishes — the public never sees the repo.

```bash
npm run build:deploy   # next build (static export to out/) + obfuscation pass
npx serve out          # preview the exported site locally
```

Obfuscation (`scripts/obfuscate.mjs`, applied in CI only at deploy time):
control-flow flattening, RC4-encrypted string arrays with rotated wrappers,
self-defending output (locks up if beautified), debugger-loop protection,
console neutralization, hexadecimal identifiers, and an optional domain lock
(`OBFUSCATE_DOMAIN_LOCK`) that halts the bundle outside `*.github.io`.

Notes:
- `NEXT_PUBLIC_BASE_PATH` must equal `/<repo-name>` in CI (Pages serves project
  sites under that prefix).
- Rendered HTML and the embedded RSC payload are inherently public — obfuscation
  protects code and the repo, not visible page content.

