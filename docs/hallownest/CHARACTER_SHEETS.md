# CHARACTER REFERENCE SHEETS (redesign §1.5)

All illustrations are original hand-authored SVG (no game assets used — usage
conditions for wiki/game art do not permit redistribution; see ASSET_MANIFEST.md).
Each sheet records the researched canonical traits the illustration preserves.

## The Knight — `src/components/content/Knight.tsx`

Reference studied: hollowknight.wiki/w/The_Knight (CC BY-SA text, paraphrased);
official art direction observed via Team Cherry press imagery (reference only).

| Trait | Canonical | Implementation |
|---|---|---|
| Mask | Oversized white/bone shell, ~55% of total height | teardrop dome, chin tapered, bone gradient + sheen |
| Horns | Two, sweeping up and slightly outward, sharp tips | crescents from mask top sides, 1.2px edge |
| Face | Black void beneath the mask rim | black region with rim shadow cast by mask |
| Eyes | Pale glowing ovals, wide-set | radial-gradient eyes + halo; brighten on react |
| Body | Small, compact, black cloak | near-black cloak, fold lines, rim light, wind ribbons |
| Nail | Thin blade, simple guard, held low | pale blade + guard + handle at rest at side |
| Proportions | Head-dominant, tiny legs | mask 58%, body 32%, legs 10% |

Poses implemented: idle (bob 4.5s), reacting (eyes brighten + halo, cloak lift),
entrance (parent-controlled). No invented walk cycle — restrained transforms only.

Quality review (§1.6): compared in browser at 300–420px render heights against
reference silhouette; horn orientation, mask/chin taper, eye placement verified.

## Troupe Master Grimm — `src/components/bosses/Grimm.tsx`

Scarred white mask (vertical scar across left eye), black scalloped cloak with
scarlet inner rim, ribbed scarf, ember pulse. Idle: sway; reacting: scarf lift +
ember brighten. Reviewed in sweep (VISUAL_COMPARISON.md).

## All other region characters

Reviewed per-region in the 20-region sweep. The Knight redesign (above) sets the
new quality bar; further boss refinements are prioritized in REDESIGN_NOTES.md.
