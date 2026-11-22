#!/usr/bin/env bash
# Process the downloaded Spriters Resource assets (places/, bosses/) into
# web-optimized copies under public/assets/. Originals are never modified.
# Rerunnable: writes are idempotent. See docs/ASSET_SECTION_MAPPING.md.
set -euo pipefail
cd "$(dirname "$0")/.."

PLACES=places
BOSSES=bosses
OUT=public/assets
mkdir -p "$OUT/places" "$OUT/characters" "$OUT/knight"

BG="-define webp:method=6 -quality 80"
SPR="-define webp:method=6 -quality 92"
LOSSLESS="-define webp:lossless=true"

# ── 1. location backgrounds → 1920w WebP ──────────────────────────────
for pair in \
  "Screenshot_HK_Dirtmouth_01.png:dirtmouth" \
  "Screenshot_HK_Greenpath_12.png:greenpath" \
  "Screenshot_HK_Crystal_Peak_15.png:crystal-peak" \
  "Screenshot_HK_Forgotten_Crossroads_05.png:crossroads" \
  "1920px-Screenshot_HK_White_Palace_09.png:white-palace" \
  "1920px-Screenshot_HK_Ancient_Basin_10.png:ancient-basin" \
  "Screenshot_HK_City_of_Tears_04.png:city-of-tears" \
  "Screenshot_HK_Kingdom's_Edge_09.png:kingdoms-edge"
do
  src="${pair%%:*}"; dst="${pair##*:}"
  magick "$PLACES/$src" -resize 1920x $BG "$OUT/places/$dst.webp"
done

# ── 2. section characters → WebP ──────────────────────────────────────
magick "$BOSSES/B_Hornet.png"            $SPR "$OUT/characters/hornet-protector.webp"
magick "$BOSSES/100px-Hornet_Idle.png" -filter LanczosSharp -resize 250% \
  -unsharp 0x0.75+0.75+0.008            $SPR "$OUT/characters/hornet-sentinel.webp"
cp "$BOSSES/crystal-guardian.webp"            "$OUT/characters/crystal-guardian.webp"
magick "$BOSSES/Boss_false_knight.png" -resize 800x800 $SPR "$OUT/characters/false-knight.webp"
magick "$BOSSES/B_Kingsmould.png"        $SPR "$OUT/characters/kingsmould.webp"
magick "$BOSSES/B_Broken_Vessel-2.png"   $SPR "$OUT/characters/broken-vessel.webp"
magick "$BOSSES/Boss_soul_master.png" -resize 800x800 $SPR "$OUT/characters/soul-master.webp"

# ── 3. Knight idle animation sheet ────────────────────────────────────
# 9 uniform frames 349×186, knight content at +148+53. Crop every frame to the
# same 76×140+141+46 window (guarantees frame alignment), append horizontally,
# then 2× Lanczos upscale + mild sharpen so browser display is near 1:1.
frames=()
for f in "$BOSSES/the_knight/idle_still"/Knight_idle_still_02000*.png; do
  tmp=$(mktemp --suffix=.png)
  magick "$f" -crop 76x140+141+46 +repage "$tmp"
  frames+=("$tmp")
done
magick "${frames[@]}" +append -filter LanczosSharp -resize 200% \
  -unsharp 0x0.75+0.75+0.008 $SPR "$OUT/knight/knight-idle-sheet.webp"
rm -f "${frames[@]}"

# ── 4. mask-breakup assets ────────────────────────────────────────────
magick "$BOSSES/the_knight/Knight_head_clean_option.png"   $LOSSLESS "$OUT/knight/knight-head-clean.webp"
magick "$BOSSES/the_knight/Knight_head_cracked_option.png" $LOSSLESS "$OUT/knight/knight-head-cracked.webp"

# bling sparkle (reveal particle effect): 9 frames 226×190, last is blank —
# keep all 9 so the sheet ends on an empty frame (natural fade-out).
magick "$BOSSES/the_knight/_ effects/bling/"Knight_bling*.png +append $SPR "$OUT/knight/bling-sheet.webp"

echo "── processed assets ──"
find "$OUT" -name "*.webp" -newer package.json -o -name "*.webp" | sort | xargs -r ls -la "$OUT" 2>/dev/null | awk '{print $5, $9}' | sort -k2 -u
du -sh "$OUT"
