import type { BossSceneConfig } from "@/lib/types";

/**
 * One unique boss/guardian per region. Associations validated against the
 * Hallownest API (area field) and Hollow Knight Wiki — see docs/hallownest/BOSS_MATRIX.md.
 * Classification is canonical: Elder Baldur, Kingsmould are guardians (enemies),
 * Siblings are a void encounter — never presented as named bosses.
 */
export const BOSSES: Record<string, BossSceneConfig> = {
  grimm: {
    id: "grimm",
    name: "Troupe Master Grimm",
    canonicalArea: "Dirtmouth",
    classification: "boss",
    component: "grimm",
    entrance: "Steps out of the troupe tent's red shadow",
    idle: "Slow cloak sway, scarf ripple, drifting embers",
    hover: "Scarf lifts toward the pointer",
    click: "Scarred mask glints",
    ambientSound: "boss-react",
    scenePosition: { x: 78, y: 62, scale: 1 },
    relatedContent: ["identity", "intro"],
    info: {
      type: "DLC boss — leader of the Grimm Troupe",
      description:
        "Master of a wandering troupe that arrives with the scarlet lantern lit. A showman bound to the flame he carries and the ritual it demands.",
      portfolio:
        "Portfolio link: the showman's craft — turning careful preparation into a performance that lands. Security reporting works the same way.",
    },
  },
  "elder-baldur": {
    id: "elder-baldur",
    name: "Elder Baldur",
    canonicalArea: "King's Pass",
    classification: "guardian",
    component: "elder-baldur",
    entrance: "Rolls into the pass and stops hard",
    idle: "Slow breathing bob, armor plates shifting",
    hover: "Curls slightly inward",
    click: "Head plates rattle",
    ambientSound: "boss-react",
    scenePosition: { x: 30, y: 64, scale: 1 },
    relatedContent: ["journey"],
    info: {
      type: "Guardian — armored burrowing creature (not a boss)",
      description:
        "An armored, snail-like elder that blocks the first road into Hallownest. Its shells grow harder with age; patience is its only real weak point.",
      portfolio:
        "Portfolio link: the first obstacle on any journey — fundamentals before flair.",
    },
  },
  "false-knight": {
    id: "false-knight",
    name: "False Knight",
    canonicalArea: "Forgotten Crossroads",
    classification: "boss",
    component: "false-knight",
    entrance: "Slams its stolen mace down on arrival",
    idle: "Heavy sway, mace at rest, maggot peeking from the helm",
    hover: "Helmet tilts, armor creaks",
    click: "Armor shakes, mace lifts",
    ambientSound: "boss-react",
    scenePosition: { x: 24, y: 66, scale: 1.05 },
    relatedContent: ["journal", "latest"],
    info: {
      type: "Canonical boss — first major encounter",
      description:
        "A small maggot in a stolen suit of armor, wielding a mace far larger than itself — pretending to be something it is not, guarding a road it never built.",
      portfolio:
        "Portfolio link: a reminder that pretense collapses under one honest question — the essence of good vulnerability testing.",
    },
  },
  "hornet-protector": {
    id: "hornet-protector",
    name: "Hornet (Protector)",
    canonicalArea: "Greenpath",
    classification: "boss",
    component: "hornet-protector",
    entrance: "Drops onto a silk thread",
    idle: "Needle at rest, cloak twitching",
    hover: "Cloak flares, needle rises",
    click: "Mask turns; thread snaps taut",
    ambientSound: "boss-react",
    scenePosition: { x: 70, y: 56, scale: 0.95 },
    relatedContent: ["about"],
    info: {
      type: "Canonical boss — protector of Greenpath",
      description:
        "A fleet hunter who tests everyone entering the green depths, standing guard over the half of Hallownest that chose the wild over the kingdom.",
      portfolio:
        "Portfolio link: precision and speed — the same qualities that make a good API test.",
    },
  },
  uumuu: {
    id: "uumuu",
    name: "Uumuu",
    canonicalArea: "Fog Canyon",
    classification: "boss",
    component: "uumuu",
    entrance: "Bubbles up through the fog",
    idle: "Jelly pulse, small companions orbiting",
    hover: "Membrane brightens",
    click: "The inner squid rotates into view",
    ambientSound: "boss-react",
    scenePosition: { x: 62, y: 44, scale: 1.1 },
    relatedContent: ["api-security"],
    info: {
      type: "Canonical boss — knowledge embodied",
      description:
        "A floating mass of living membrane shepherded by an unseen scholar — the archives of Fog Canyon given a body.",
      portfolio:
        "Portfolio link: API security research — finding what moves behind the membrane.",
    },
  },
  "mantis-lords": {
    id: "mantis-lords",
    name: "Mantis Lords",
    canonicalArea: "Fungal Wastes",
    classification: "boss",
    component: "mantis-lords",
    entrance: "Two drop from the heights above",
    idle: "Twin poised stances, spear tips swiveling",
    hover: "Both heads track the pointer",
    click: "A synchronized bow — respect offered",
    ambientSound: "boss-react",
    scenePosition: { x: 26, y: 52, scale: 1 },
    relatedContent: ["labs"],
    info: {
      type: "Canonical boss — honored duel",
      description:
        "Sisters who rule the mantis tribe from a village swallowed by spores. They accept only challenges offered with skill, and grant passage to the worthy.",
      portfolio:
        "Portfolio link: practice as a duel — labs are where skill is proven, not claimed.",
    },
  },
  "traitor-lord": {
    id: "traitor-lord",
    name: "Traitor Lord",
    canonicalArea: "Queen's Gardens",
    classification: "boss",
    component: "traitor-lord",
    entrance: "Lands heavy, three arms flexing",
    idle: "Heavy sway, head tremor",
    hover: "Arms rise slightly",
    click: "A furious posture, silhouette flaring",
    ambientSound: "boss-react",
    scenePosition: { x: 72, y: 50, scale: 1.05 },
    relatedContent: ["community"],
    info: {
      type: "Canonical boss — fallen guardian",
      description:
        "Once a guardian of the gardens, now consumed by the very sickness he was set against — what betrayal does to a protector.",
      portfolio:
        "Portfolio link: guarding communities means watching for rot that starts from inside.",
    },
  },
  "crystal-guardian": {
    id: "crystal-guardian",
    name: "Crystal Guardian",
    canonicalArea: "Crystal Peak",
    classification: "boss",
    component: "crystal-guardian",
    entrance: "Parachutes down on a shard of crystal",
    idle: "Lantern sway, pick resting on shoulder",
    hover: "Crystal helm glints",
    click: "A charged beam aims briefly",
    ambientSound: "boss-react",
    scenePosition: { x: 68, y: 58, scale: 1 },
    relatedContent: ["skills", "tools"],
    info: {
      type: "Canonical boss — miner under contract",
      description:
        "A mine overseer fused with the crystals he was hired to cut, still zealously guarding a claim that long outlived its owners.",
      portfolio:
        "Portfolio link: tool mastery — sharp edges, well maintained, cut fastest.",
    },
  },
  xero: {
    id: "xero",
    name: "Xero",
    canonicalArea: "Resting Grounds",
    classification: "boss",
    component: "xero",
    entrance: "Rises out of dream haze at the grave",
    idle: "Floating shroud drift, nail grounded",
    hover: "The shroud thins",
    click: "Raises the greatnail in salute",
    ambientSound: "boss-react",
    scenePosition: { x: 30, y: 48, scale: 0.95 },
    relatedContent: ["education"],
    info: {
      type: "Canonical boss — Warrior Dream",
      description:
        "The lingering dream of a betrayed loyalist, condemned in life and remembered at this grave. Dreams here replay what once was.",
      portfolio:
        "Portfolio link: milestones remembered and documented — where the record outlives the moment.",
    },
  },
  "soul-master": {
    id: "soul-master",
    name: "Soul Master",
    canonicalArea: "City of Tears",
    classification: "boss",
    component: "soul-master",
    entrance: "Floats up in a swirl of robes",
    idle: "Robe ripple, soul orbs orbiting",
    hover: "Orbs brighten",
    click: "Casts a small burst of soul",
    ambientSound: "boss-react",
    scenePosition: { x: 74, y: 40, scale: 1.05 },
    relatedContent: ["research"],
    info: {
      type: "Canonical boss — head of the Soul Sanctum",
      description:
        "The scholar-sorcerer who led the Sanctum's pursuit of immortality through soul — ambition that ended in obsession.",
      portfolio:
        "Portfolio link: research ethics — technical brilliance still needs restraint.",
    },
  },
  "dung-defender": {
    id: "dung-defender",
    name: "Dung Defender",
    canonicalArea: "Royal Waterways",
    classification: "boss",
    component: "dung-defender",
    entrance: "Dives from the ceiling into a burrow mound",
    idle: "Boisterous bobbing, dung ball spinning",
    hover: "The ball wobbles",
    click: "Tosses the ball and catches it, laughing",
    ambientSound: "boss-react",
    scenePosition: { x: 30, y: 62, scale: 1 },
    relatedContent: ["engineering"],
    info: {
      type: "Canonical boss — jovial guardian",
      description:
        "A cheerful old knight keeping the waterways' tunnels dug and defended — pride in honest, unglamorous work.",
      portfolio:
        "Portfolio link: infrastructure engineering — the pipes nobody praises until they break.",
    },
  },
  nosk: {
    id: "nosk",
    name: "Nosk",
    canonicalArea: "Deepnest",
    classification: "boss",
    component: "nosk",
    entrance: "Crawls down the far wall, face-first",
    idle: "Unsettling near-stillness with tiny twitches",
    hover: "Head tilts the wrong way",
    click: "The silhouette dims and steps back",
    ambientSound: "boss-react",
    scenePosition: { x: 66, y: 50, scale: 1.1 },
    relatedContent: ["research", "reports"],
    info: {
      type: "Canonical boss — the shape-stealer",
      description:
        "A creature of the deep dark that wears borrowed shapes to lure prey. What looks familiar down here usually is not.",
      portfolio:
        "Portfolio link: advanced research — the most dangerous vulnerabilities wear trusted shapes.",
    },
  },
  "broken-vessel": {
    id: "broken-vessel",
    name: "Broken Vessel",
    canonicalArea: "Ancient Basin",
    classification: "boss",
    component: "broken-vessel",
    entrance: "Drops hanging from a thread of infection",
    idle: "Lurching tilt, orange cracks crackling",
    hover: "The infection pulses",
    click: "Cracks flare brighter",
    ambientSound: "boss-react",
    scenePosition: { x: 68, y: 52, scale: 1 },
    relatedContent: ["forensiq"],
    info: {
      type: "Canonical boss — discarded shell",
      description:
        "One of many vessels cast into the dark and broken by what grew inside — a case file in shell and scar, reconstructable by the observant.",
      portfolio:
        "Portfolio link: ForensIQ — reconstructing what happened from the artifacts left behind.",
    },
  },
  siblings: {
    id: "siblings",
    name: "Siblings",
    canonicalArea: "The Abyss",
    classification: "encounter",
    component: "siblings",
    entrance: "Seep up from the floor as shades",
    idle: "Slow orbit, occasional flicker",
    hover: "They dart slightly closer",
    click: "Scatter, then reform",
    ambientSound: "boss-react",
    scenePosition: { x: 56, y: 60, scale: 1 },
    relatedContent: ["philosophy"],
    info: {
      type: "Void-born encounter — not a named boss",
      description:
        "Countless small shades drifting in the chasm where vessels were discarded — the kingdom's uncounted, unremembered children.",
      portfolio:
        "Portfolio link: deep investigation — the unknown surfaces that nobody mapped.",
    },
  },
  "hornet-sentinel": {
    id: "hornet-sentinel",
    name: "Hornet (Sentinel)",
    canonicalArea: "Kingdom's Edge",
    classification: "boss",
    component: "hornet-sentinel",
    entrance: "Thread-drop, needle leveled in salute",
    idle: "Combat stance, cloak snapping in ash wind",
    hover: "Stance widens",
    click: "Needle points at the pointer",
    ambientSound: "boss-react",
    scenePosition: { x: 28, y: 54, scale: 1 },
    relatedContent: ["contact"],
    info: {
      type: "Canonical boss — final trial by the needle",
      description:
        "The protector at her most resolute, holding the edge of the kingdom against everything the wind carries in.",
      portfolio:
        "Portfolio link: professional contact — the same resolute posture, offered to collaboration.",
    },
  },
  "hive-knight": {
    id: "hive-knight",
    name: "Hive Knight",
    canonicalArea: "The Hive",
    classification: "boss",
    component: "hive-knight",
    entrance: "Buzzes in and lands heavy",
    idle: "Honey drips from the stinger, a small bee orbits",
    hover: "Stinger glows",
    click: "Summons a small bee loop",
    ambientSound: "boss-react",
    scenePosition: { x: 70, y: 54, scale: 1 },
    relatedContent: ["tools", "automation"],
    info: {
      type: "Canonical boss — sworn protector of the Hive",
      description:
        "A knight who swore himself to a queen the kingdom forgot, guarding a golden city hidden below the ash.",
      portfolio:
        "Portfolio link: automation and tooling — a hive of small workers, each doing one job well.",
    },
  },
  "god-tamer": {
    id: "god-tamer",
    name: "God Tamer",
    canonicalArea: "Colosseum of Fools",
    classification: "boss",
    component: "god-tamer",
    entrance: "Strides in; the beast circles the floor",
    idle: "Lance at rest, beast pacing",
    hover: "Lance lowers",
    click: "The beast rears in silhouette",
    ambientSound: "boss-react",
    scenePosition: { x: 62, y: 62, scale: 1.05 },
    relatedContent: ["ctf"],
    info: {
      type: "Canonical boss — final trial champion",
      description:
        "The trainer and tamer of the Colosseum's fiercest beast, closing the Trial of the Fool for anyone who reaches the last gate.",
      portfolio:
        "Portfolio link: CTFs — the arena where hands-on skill is graded by challenge, not claim.",
    },
  },
  kingsmould: {
    id: "kingsmould",
    name: "Kingsmould",
    canonicalArea: "White Palace",
    classification: "guardian",
    component: "kingsmould",
    entrance: "Marches to its post and plants its spear",
    idle: "Rigid guard sway, wings flickering",
    hover: "The visor glows",
    click: "Slams the spear butt down",
    ambientSound: "boss-react",
    scenePosition: { x: 30, y: 55, scale: 1 },
    relatedContent: ["projects"],
    info: {
      type: "Guardian — king's construct (not a boss)",
      description:
        "A palace sentinel grown from void and crowned in white armor, standing its post in the king's dream long after the king is gone.",
      portfolio:
        "Portfolio link: featured projects — built artifacts still standing their ground.",
    },
  },
  "absolute-radiance": {
    id: "absolute-radiance",
    name: "Absolute Radiance",
    canonicalArea: "Godhome",
    classification: "boss",
    component: "absolute-radiance",
    entrance: "Descends inside a pillar of light",
    idle: "Wing shimmer, thread-light sway",
    hover: "Radiance intensifies",
    click: "A ring of light-swords flashes",
    ambientSound: "boss-react",
    scenePosition: { x: 50, y: 42, scale: 1.15 },
    relatedContent: ["capabilities"],
    info: {
      type: "Canonical boss — the light at the top",
      description:
        "The oldest light of this land, ruling from beyond dreams — the final trial at the summit of Godhome.",
      portfolio:
        "Portfolio link: demonstrated capabilities — evidence presented at the summit, claim by claim.",
    },
  },
  gorb: {
    id: "gorb",
    name: "Gorb",
    canonicalArea: "Howling Cliffs",
    classification: "boss",
    component: "gorb",
    entrance: "Floats up, spinning slowly",
    idle: "Gentle bobbing, crown pulsing",
    hover: "Spins once",
    click: "An exclamation of ascension echoes",
    ambientSound: "boss-react",
    scenePosition: { x: 74, y: 48, scale: 0.9 },
    relatedContent: ["external"],
    info: {
      type: "Canonical boss — optional, beloved",
      description:
        "A strange ascended spirit with a mind for geometry, offering cryptic wisdom and one unforgettable word to everyone who climbs this far.",
      portfolio:
        "Portfolio link: external presence — ASCEND with the profiles linked here.",
    },
  },
};
