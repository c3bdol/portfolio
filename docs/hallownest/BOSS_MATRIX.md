# BOSS / GUARDIAN MATRIX — validated 2026-11-18

Validation: `hallownest-api.vercel.app/api/v1/boss/{slug}` → `area` field for the
16 seeded bosses; wiki page existence for guardians. One boss per region, no repeats.

| Page | Boss / Guardian | Classification | API area | Validation |
|---|---|---|---|---|
| Dirtmouth | Troupe Master Grimm | Canonical boss (Grimm Troupe DLC) | dirtmouth | API ✓ |
| King's Pass | Elder Baldur | Guardian (canonical enemy) | — | wiki page ✓ (not a boss — labeled Guardian) |
| Forgotten Crossroads | False Knight | Canonical boss | forgotten-crossroads | API ✓ |
| Greenpath | Hornet Protector | Canonical boss | greenpath | API ✓ |
| Fog Canyon | Uumuu | Canonical boss | fog-canyon | API ✓ |
| Fungal Wastes | Mantis Lords | Canonical boss (duel) | fungal-wastes | API ✓ |
| Queen's Gardens | Traitor Lord | Canonical boss | queens-gardens | API ✓ |
| Crystal Peak | Crystal Guardian | Canonical boss | crystal-peak | API ✓ |
| Resting Grounds | Xero | Canonical boss (Warrior Dream) | resting-grounds | API ✓ |
| City of Tears | Soul Master | Canonical boss | city-of-tears | API ✓ |
| Royal Waterways | Dung Defender | Canonical boss | royal-waterways | API ✓ |
| Deepnest | Nosk | Canonical boss | deepnest | API ✓ |
| Ancient Basin | Broken Vessel | Canonical boss | ancient-basin | API ✓ |
| The Abyss | Siblings | Void-born encounter — **Guardian**, not a named boss | — | wiki lore ✓ (classified as enemy) |
| Kingdom's Edge | Hornet Sentinel | Canonical boss | — | wiki page ✓ (Second Hornet fight, Kingdom's Edge) |
| The Hive | Hive Knight | Canonical boss | hive | API ✓ |
| Colosseum of Fools | God Tamer | Canonical boss (final trial) | colosseum-of-fools | API ✓ |
| White Palace | Kingsmould | Guardian (canonical enemy) | — | wiki page ✓ (labeled Guardian) |
| Godhome | Absolute Radiance | Canonical boss (final) | godhome | API ✓ |
| Howling Cliffs | Gorb | Canonical boss (optional) | howling-cliffs | API ✓ |

Notes:
- Hornet Sentinel is not separately seeded in the API (the API seeds the first
  Hornet fight as `hornet-protector`/greenpath); wiki confirms the Kingdom's Edge
  duel. Kept as canonical boss, distinct page from Hornet Protector.
- Metadata field `classification` on every BossSceneConfig carries the exact label
  ("boss" | "guardian" | "encounter"); guardian types never render boss-style
  health framing or "boss" copy.

## Per-boss presentation contract (unique per character)

| Character | Entrance | Idle | Hover | Click | Audio accent |
|---|---|---|---|---|---|
| Troupe Master Grimm | steps from a red-lit tent shadow | slow cloak sway, scarf ripple, embers | scarf lifts toward pointer | scarred mask glints; panel | low scarlet chime |
| Elder Baldur | rolls in, hard stop | slow breathing bob, armor plates shift | curls slightly | head plates rattle | dull stone knock |
| False Knight | slams mace down on entrance | heavy sway, mace rest, maggot peek | helmet tilts | armor shake, mace lift | mace thud |
| Hornet Protector | drops on thread | needle rest, cloak twitch | cloak flares, needle rises | mask turn; panel | silk snap |
| Uumuu | bubbles in through fog | jelly pulse, orbiting Uumuu children | membrane brightens | inner squid rotates into view | wet pulse |
| Mantis Lords | two drop from above | twin poised stances, spear tips swivel | heads track pointer | synchronized bow | chittering metallic tick |
| Traitor Lord | lands heavy, arms flex | three-arm sway, head tremor | arms rise slightly | roar pose (silhouette) | guttural croak |
| Crystal Guardian | parachutes down on crystal | lantern sway, miner bob | crystal glints | beam aims briefly | crystal ping |
| Xero | rises as dream haze | floating shroud drift, nail grounded | shroud thins | raises nail | airy whisper |
| Soul Master | floats up in robe swirl | robe ripple, soul orbs orbit | orbs brighten | casts small soul burst | choir-like pad blip |
| Dung Defender | dives from ceiling into burrow mound | bobbing laugh, dung ball spin | ball wobbles | throws ball to catch it | booming chuckle tone |
| Nosk | crawls down wall face-first | unsettling near-stillness, tiny twitch | head tilts wrong-way | silhouette dims, steps back | skin-crawl drone |
| Broken Vessel | drops hanging from thread | lurching tilt, orange flare crackle | infection pulses | cracks glow brighter | cracked bell |
| Siblings | seep up from floor as shades | slow orbit, flicker | dart slightly | scatter & reform | void hush |
| Hornet Sentinel | thread drop, needle salvo pose | combat stance, cloak snap | stance widens | needle point at pointer | sharp silk whip |
| Hive Knight | buzzes in, lands heavy | honey drip from stinger, bee orbit | stinger glows | summons small bee loop | hive drone buzz |
| God Tamer | strides in, beast circles | lance rest, beast pacing | lance lowers | beast roars pose | arena roar swell |
| Kingsmould | marches to post | rigid guard sway, wings flicker | visor glows | spear slam | hollow armor clank |
| Absolute Radiance | descends in light pillar | wing shimmer, thread-light sway | radiance intensifies | sword ring flash | high choir swell |
| Gorb | floats up spinning | bobbing, brain-glow pulses | spins once | "ASCEND!" flash (original flavor) | goofy echo blip |
