# VISUAL COMPARISON SHEETS — implemented vs. reference (Part 15)

Method: every region page was opened in a real browser (production build,
1440×900 and 390×844), screenshotted, and compared against the documented
reference composition (wiki description notes + API validation, see WORLD_BIBLE).
Verified 2026-11-18. Boss/interaction checks were click-tested via browser automation.

Legend: ✅ verified in browser · ⚠ minor known deviation (accepted, noted)

| # | Region | Reference composition (studied) | Implemented scene | Canonical elements present | Deviations / notes |
|---|---|---|---|---|---|
| 01 | Dirtmouth | twilight valley town, central well, curved-roof houses, bench, graveyard east, troupe tent, lift to Crystal Peak | ✅ layered twilight sky + moon, 5 houses w/ lit windows + chimney smoke, well w/ frame + bucket, bench, 3 grave stones, scarlet tent w/ lantern | all present | Grimm partially behind content plate by design (discoverable) |
| 02 | King's Pass | chiseled descending pass, cave mouth, light shafts, milestone plaques | ✅ stepped chiseled wall, arch + passage crack, light shaft on boss, debris | all present | — |
| 03 | Forgotten Crossroads | blue-gray cavern highways, arch viaducts, church, rickety platforms, archive | ✅ 3-arch viaduct, Gruz church w/ glowing windows, floating + wooden platforms, lamp | all present | drawers show the 3 real latest posts (verified) |
| 04 | Greenpath | dense moss layers, lake w/ Unn statue, acid pools, foliage layers | ✅ lake + ringed statue, glowing acid pool + bubbles, moss ridges, ruin arch, vines | all present | dev-post notes (serene acid, ambient life) reflected |
| 05 | Fog Canyon | mist layers, acid lakes w/ bubbles, teacher's archives dome, drifting jellies | ✅ 3 mist bands, acid pools, dome w/ windows, jellyfish drift, organic hanging shapes | all present | — |
| 06 | Fungal Wastes | purple/ochre mushrooms of all sizes, acid pools, mantis village gate | ✅ mushroom skyline + platforms + caps, acid pools, carved gate glyph | all present | — |
| 07 | Queen's Gardens | white-green colonnade, chapel, monuments, greenhouse, vines/thorns | ✅ colonnade, chapel spire, 4 monuments + winding path, greenhouse panes, bound-root figure | all present | — |
| 08 | Crystal Peak | cyan crystals everywhere, mine structures, cart+rails, vertical shaft | ✅ crystal roof+floor, timbered arch, cart on rails, light shaft | all present | — |
| 09 | Resting Grounds | tombstone rows, dream shrine statues, Seer's alcove, blue-gray + essence | ✅ tomb rows, shrine + statues, alcove w/ figure, lake hint, wisps | all present | honest blank certification stone implemented |
| 10 | City of Tears | gothic towers, eternal rain, bridges, lamps, Sanctum, water below | ✅ towers w/ lit windows, bridge, lamps + reflections, Sanctum dome, rain streaks baked in | all present | canvas rain is the signature effect (engine) |
| 11 | Royal Waterways | pipe tunnels, valves, stone corridors, pale-green channel, flukes | ✅ pipe collars + valves + wheel handles, glowing channel, fluke silhouettes | all present | — |
| 12 | Deepnest | near-black tunnels, webs, egg clusters, creature silhouettes, trap door | ✅ 3 webs, hanging + ground egg clusters, skittering silhouettes, trap door, Midwife alcove | all present | Nosk's wrong-way head tilt reads correctly unsettling |
| 13 | Ancient Basin | pale slate ruins, light shafts, broken fountain, tram arch | ✅ pale towers + slabs, shafts, fountain (left), tram arch + rails (right) | all present | — |
| 14 | The Abyss | giant chasm, vessel shells, lighthouse w/ beam, altar with faces | ✅ receding ledges, chains, lighthouse + beam, shells w/ horn nubs, screaming-face altar | all present | — |
| 15 | Kingdom's Edge | ochre cliffs, ash drifts, wyrm remains, wind streaks | ✅ striated cliffs, ash caps, rib/spine remains in haze, wind bands, chime outcrop | all present | — |
| 16 | The Hive | translucent amber hexagon comb architecture, honey drips, warm light | ✅ parametric hexagon comb (r 34–84), capped cells, drips, pools, light shafts, bee motes | all present | — |
| 17 | Colosseum | tiered audience, arena floor + platforms, torches, cage, trial board | ✅ scalloped crowd tiers, pilasters + torches, spiked gates, hanging board + cage, warriors' pit | all present | — |
| 18 | White Palace | pale architecture, geometric friezes, buzz-saws, light well, gold floor | ✅ friezes + chevrons, gold inlay, 3 spinning saws, great light-well, balustrade foreground | all present | — |
| 19 | Godhome | golden pantheon tiers, floating arches, god rays, godseekers, central dais | ✅ tiered structures descending to dais, arches/discs, hooded godseekers, rays | all present | composition built around Absolute Radiance (verified) |
| 20 | Howling Cliffs | cliff edge, wasteland vista, wind-swept grass, marker, Joni's grave | ✅ cliff edge + mesas, leaning grass, marker stone, grave w/ flowers, broken wind arch | all present | — |

## Boss / guardian recognition check (click-tested)

Grimm (scarred mask, scalloped cloak, embers) ✅ · Elder Baldur (armored roller) ✅ ·
False Knight (maggot in stolen armor + mace) ✅ · Hornet (red cloak, needle, thread) ✅ ·
Uumuu (membrane + inner squid) ✅ · Mantis Lords (twin mantises) ✅ · Traitor Lord
(hunched, infection cracks) ✅ · Crystal Guardian (pick + parachute shard) ✅ ·
Xero (shroud + greatnail) ✅ · Soul Master (robed, soul orbs) ✅ · Dung Defender
(dung ball hug) ✅ · Nosk (wrong mask on spider body) ✅ · Broken Vessel (cracked shell,
orange infection) ✅ · Siblings (three shades) ✅ · Hornet Sentinel (leveled needle) ✅ ·
Hive Knight (bee knight + comb crown) ✅ · God Tamer (lance + beast) ✅ · Kingsmould
(white construct + spear) ✅ · Absolute Radiance (light body + sword ring) ✅ ·
Gorb (pot body + brain crown) ✅

Interaction checks (browser automation, production build): 3-click mask breakup →
portrait reveal + message ✅ · boss info panels ✅ · hotspot panels ✅ · discovery
cards ✅ · world map travel ✅ · stag list (10 canonical stations) ✅ · journal
article navigation ✅ · ambience switch + mute ✅ (pref toggle verified) ·
production build 29/29 routes ✅ · mobile 390px layout stacking ✅

## Known accepted deviations

- ⚠ Fixed bosses/hotspots can pass behind scrolling content on small viewports
  (interactive layer stays clickable; visual overlap tolerated).
- ⚠ Portrait is a marked placeholder until `public/assets/portrait.jpg` is provided.
- ⚠ All REPLACE-tagged evidence/profile/tool links intentionally hollow until the
  owner fills them — no fabricated claims (spec Part 6/17).
