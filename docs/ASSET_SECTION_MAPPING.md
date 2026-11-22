# ASSET → SECTION MAPPING (Master redesign prompt §1)

Source of downloads: The Spriters Resource — Hollow Knight page (user-downloaded
2026-11-18). Raw files live in `places/` (location screenshots) and `bosses/`
(character/boss rips) at the project root. Processed web-optimized copies are
written to `public/assets/` by `scripts/process-assets.sh` — the site only
references the processed copies. Originals are never modified.

> Unofficial fan work. Hollow Knight art is property of Team Cherry; used here
> as decorative fan tribute in a personal, non-commercial portfolio per the
> owner's explicit direction.

## Homepage mapping (8 full-screen sections)

| Section | Region screenshot (raw) | Character (raw) | Character placement | Processed asset |
|---|---|---|---|---|
| 01 Hero — Dirtmouth | `places/Screenshot_HK_Dirtmouth_01.png` | The Knight — full idle animation, `bosses/the_knight/idle_still/` (9 frames, 349×186) | RIGHT | `places/dirtmouth.webp`, `knight/knight-idle-sheet.webp` |
| 02 About — Greenpath | `places/Screenshot_HK_Greenpath_12.png` (chosen over `_13`: brighter, iconic light shafts, reads better under overlay) | Hornet Protector — `bosses/B_Hornet.png` (Greenpath needle-attack pose) | LEFT | `places/greenpath.webp`, `characters/hornet-protector.webp` |
| 03 Skills — Crystal Peak | `places/Screenshot_HK_Crystal_Peak_15.png` | Crystal Guardian — `bosses/crystal-guardian.webp` | RIGHT | `places/crystal-peak.webp`, `characters/crystal-guardian.webp` |
| 04 Journal — Forgotten Crossroads | `places/Screenshot_HK_Forgotten_Crossroads_05.png` | False Knight — `bosses/Boss_false_knight.png` | LEFT | `places/crossroads.webp`, `characters/false-knight.webp` |
| 05 Projects — White Palace | `places/1920px-Screenshot_HK_White_Palace_09.png` | Kingsmould (palace guardian — labelled as guardian, not boss) — `bosses/B_Kingsmould.png` | RIGHT | `places/white-palace.webp`, `characters/kingsmould.webp` |
| 06 ForensIQ — Ancient Basin | `places/1920px-Screenshot_HK_Ancient_Basin_10.png` | Broken Vessel — `bosses/B_Broken_Vessel-2.png` | LEFT | `places/ancient-basin.webp`, `characters/broken-vessel.webp` |
| 07 Research — City of Tears | `places/Screenshot_HK_City_of_Tears_04.png` | Soul Master — `bosses/Boss_soul_master.png` | RIGHT | `places/city-of-tears.webp`, `characters/soul-master.webp` |
| 08 Contact — Kingdom's Edge | `places/Screenshot_HK_Kingdom's_Edge_09.png` | Hornet Sentinel — `bosses/100px-Hornet_Idle.png` | LEFT | `places/kingdoms-edge.webp`, `characters/hornet-sentinel.webp` |

## Mask-breakup interaction (Hero, §2.2)

| Stage | Asset |
|---|---|
| Intact mask | `bosses/the_knight/Knight_head_clean_option.png` (79×86) → `knight/knight-head-clean.webp` |
| Click 1 — first crack | `bosses/the_knight/Knight_head_cracked_option.png` → `knight/knight-head-cracked.webp` |
| Click 2 — cracks expand, fragment falls | cracked head + one clip-path shard of the clean head falling |
| Click 3 — shatter | clip-path shards of the clean head fall independently; `bling` effect sparkles (`bosses/the_knight/_ effects/bling/` 9 frames → `knight/bling-sheet.webp`); owner portrait revealed |

## Explicitly NOT used on the homepage

- `bosses/B_Grimm.png` — Troupe Master Grimm must not take the Hero slot (§2).
  (Grimm remains the SVG boss of the Godhome region page.)
- `places/Screenshot_HK_Greenpath_13.png` — alternate take, kept as source.
- `bosses/crystal-guardian.webp` duplicate copy in `places/` — ignored.

## Additional owned assets

| Asset | Source | Used as |
|---|---|---|
| `public/assets/cursor/nail-cursor.png` (44×44) + `-32` fallback | Hollow Knight Wiki inventory icon "Nail 1 Old Nail" (the game's own nail item art), rotated 135° so the tip points up-left, hotspot at the tip | The global Nail cursor — replaces the previously hand-drawn SVG nail |
| `public/assets/portrait.jpg` (640×640) | Owner-provided photo (background-removed; dark-panel matte, face-positioned square crop) | The mask-breakup reveal portrait — replaces the silhouette placeholder |

## Processing rules

- Backgrounds: 1920px-wide WebP q80 (`sharp`-free ImageMagick pipeline in
  `scripts/process-assets.sh`); layers (black overlay, region gradient,
  particles) are separate DOM layers — never baked into the image (§3).
- Small sprites stay at native resolution; only `hornet-sentinel` and the
  Knight idle sheet are pre-upscaled 2× with Lanczos + mild unsharp so browser
  rendering stays close to 1:1.
- Region gradient tints are sampled from the actual screenshots (§3), the
  prompt's palette table is used for adjacent-section blends (§7).
