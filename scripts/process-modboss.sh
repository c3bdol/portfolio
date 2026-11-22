#!/usr/bin/env bash
# Background-removed creative-pose bosses (modboss/) -> site character assets.
# Source: owner-provided modified art in modboss/. Backgrounds removed via
# corner/edge flood-fill; originals untouched.
set -euo pipefail
cd "$(dirname "$0")/.."
SRC=modboss
OUT=public/assets
SPR="-define webp:method=6 -quality 90"

# per-image flood-fill recipes (corners + edge midpoints, tuned fuzz)
magick "$SRC/crystal.webp" -alpha set -fuzz 14% -fill none \
  -draw "alpha 0,0 floodfill" -draw "alpha 1022,0 floodfill" \
  -draw "alpha 0,1023 floodfill" -draw "alpha 1022,1023 floodfill" \
  -trim +repage $SPR "$OUT/characters/crystal-guardian.webp"

magick "$SRC/false_knight.webp" -alpha set -fuzz 8% -fill none \
  -draw "alpha 0,0 floodfill" -draw "alpha 1023,0 floodfill" \
  -draw "alpha 0,808 floodfill" -draw "alpha 1023,808 floodfill" \
  -draw "alpha 511,0 floodfill" -draw "alpha 511,808 floodfill" \
  -draw "alpha 0,404 floodfill" -draw "alpha 1023,404 floodfill" \
  -trim +repage $SPR "$OUT/characters/false-knight.webp"

magick "$SRC/hornet_about.webp" -alpha set -fuzz 14% -fill none \
  -draw "alpha 0,0 floodfill" -draw "alpha 881,0 floodfill" \
  -draw "alpha 0,1023 floodfill" -draw "alpha 881,1023 floodfill" \
  -trim +repage $SPR "$OUT/characters/hornet-protector.webp"

magick "$SRC/hornet_contact.webp" -alpha set -fuzz 14% -fill none \
  -draw "alpha 0,0 floodfill" -draw "alpha 1023,0 floodfill" \
  -draw "alpha 0,532 floodfill" -draw "alpha 1023,532 floodfill" \
  -trim +repage $SPR "$OUT/characters/hornet-sentinel.webp"

# the Knight: JPG (no alpha) -> despeckle -> flood-fill -> trimmed WebP
magick "$SRC/kinght.jpg" -despeckle -alpha set -fuzz 20% -fill none \
  -draw "alpha 0,0 floodfill" -draw "alpha 1007,0 floodfill" \
  -draw "alpha 0,1043 floodfill" -draw "alpha 1007,1043 floodfill" \
  -trim +repage $SPR "$OUT/knight/knight-mod.webp"

echo "── modboss processed ──"
ls -la "$OUT/characters/"*guardian* "$OUT/characters/"false-knight* "$OUT/characters/"hornet-* "$OUT/knight/knight-mod.webp"
