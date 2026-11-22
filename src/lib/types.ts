// Shared contracts for the Hallownest world engine.
// Every region scene/boss/layout component and data config adheres to these.

export type ParticleKind =
  | "leaf" | "spore" | "rain" | "ash" | "dust" | "crystal" | "void"
  | "essence" | "silk" | "bubble" | "petal" | "honey" | "debris" | "mote";

export type ParticleShape = "dot" | "streak" | "glow" | "shard" | "flake";

export interface EmitterConfig {
  id: string;
  kind: ParticleKind;
  count: number;
  /** spawn area as fractions of viewport, defaults to full */
  area?: { x: number; y: number; w: number; h: number };
  /** horizontal drift px/s (positive = right) */
  wind?: number;
  /** move upward instead of falling */
  rise?: boolean;
  speed: [number, number];
  size: [number, number];
  colors: string[];
  opacity: [number, number];
  sway?: number;
  swayHz?: number;
  shape?: ParticleShape;
}

export interface Palette {
  /** darkest silhouette tone */
  deep: string;
  /** dominant mid tone */
  base: string;
  /** region accent (one saturated color) */
  accent: string;
  /** light source / glow tone */
  glow: string;
}

export type IconKind =
  | "bench" | "sign" | "map" | "relic" | "plant" | "orb" | "crystal"
  | "pipe" | "web" | "statue" | "tent" | "well" | "archive" | "grub"
  | "stone" | "egg" | "hive" | "cage";

export interface InteractableConfig {
  id: string;
  /** position in % of the scene viewport */
  x: number;
  y: number;
  label: string;
  title: string;
  body: string;
  link?: { href: string; label: string };
  icon: IconKind;
  sfx?: string;
}

export type BossClassification = "boss" | "guardian" | "encounter";

export interface BossSceneConfig {
  id: string;
  name: string;
  canonicalArea: string;
  classification: BossClassification;
  /** component key in src/components/bosses/registry.ts */
  component: string;
  entrance: string;
  idle: string;
  hover: string;
  click: string;
  ambientSound?: string;
  /** position in % of scene viewport + render scale */
  scenePosition: { x: number; y: number; scale: number };
  relatedContent: string[];
  info: {
    type: string;
    description: string;
    portfolio: string;
  };
}

export type TransitionKind =
  | "well-descent" | "tunnel" | "descent" | "ascent" | "dream" | "flash" | "gate";

export type AmbienceId =
  | "dirtmouth" | "kings-pass" | "forgotten-crossroads" | "greenpath"
  | "fog-canyon" | "fungal-wastes" | "queens-gardens" | "crystal-peak"
  | "resting-grounds" | "city-of-tears" | "royal-waterways" | "deepnest"
  | "ancient-basin" | "abyss" | "kingdoms-edge" | "hive" | "colosseum"
  | "white-palace" | "godhome" | "howling-cliffs";

export interface RegionConfig {
  slug: string;
  name: string;
  /** two-digit display number, "01".."20" */
  number: string;
  purpose: string;
  /** one-line original intro used by the discovery card */
  intro: string;
  palette: Palette;
  particles: EmitterConfig[];
  bossId: string;
  interactables: InteractableConfig[];
  /** component key in src/components/content/registry.ts */
  layout: string;
  /** component key in src/components/scenes/registry.ts */
  scene: string;
  ambience: AmbienceId;
  /** how arrival here looks */
  arrival: TransitionKind;
  /** canonical stag fast-travel station exists here */
  stagStation?: boolean;
  /** canonical bench location label */
  bench?: string;
  /** map coordinates (fractions 0..1) for the World Map */
  map: { x: number; y: number };
}
