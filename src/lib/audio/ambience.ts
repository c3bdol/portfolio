import type { AmbienceId } from "@/lib/types";

/**
 * Procedural ambience recipes — original synthesis, per region.
 * bed = looping noise through a lowpass; drones = sustained oscillators;
 * events = occasional one-shot color (drips, chimes, skitters).
 */
export interface AmbienceRecipe {
  bed: {
    noise: "white" | "pink" | "brown";
    cutoff: number;
    gain: number;
    lfo?: { rate: number; depth: number };
  };
  drones: Array<{
    freq: number;
    type: OscillatorType;
    gain: number;
    lfo?: { rate: number; depth: number };
  }>;
  events?: Array<{
    kind: "drip" | "chime" | "rumble" | "tick" | "buzz" | "whoosh";
    every: [number, number];
    gain?: number;
  }>;
}

export const AMBIENCE: Record<AmbienceId, AmbienceRecipe> = {
  dirtmouth: {
    bed: { noise: "pink", cutoff: 420, gain: 0.05, lfo: { rate: 0.07, depth: 0.015 } },
    drones: [{ freq: 138, type: "sine", gain: 0.02, lfo: { rate: 0.05, depth: 0.008 } }],
    events: [{ kind: "whoosh", every: [9, 20], gain: 0.03 }, { kind: "tick", every: [7, 16], gain: 0.015 }],
  },
  "kings-pass": {
    bed: { noise: "brown", cutoff: 300, gain: 0.055, lfo: { rate: 0.05, depth: 0.012 } },
    drones: [{ freq: 98, type: "sine", gain: 0.022 }],
    events: [{ kind: "rumble", every: [12, 26], gain: 0.03 }, { kind: "tick", every: [6, 14], gain: 0.02 }],
  },
  "forgotten-crossroads": {
    bed: { noise: "brown", cutoff: 260, gain: 0.05 },
    drones: [
      { freq: 110, type: "sine", gain: 0.02, lfo: { rate: 0.06, depth: 0.006 } },
      { freq: 220.5, type: "triangle", gain: 0.006 },
    ],
    events: [{ kind: "drip", every: [4, 11], gain: 0.02 }, { kind: "rumble", every: [16, 30], gain: 0.02 }],
  },
  greenpath: {
    bed: { noise: "pink", cutoff: 620, gain: 0.045, lfo: { rate: 0.09, depth: 0.014 } },
    drones: [
      { freq: 164.8, type: "sine", gain: 0.018, lfo: { rate: 0.07, depth: 0.005 } },
      { freq: 247, type: "sine", gain: 0.008, lfo: { rate: 0.11, depth: 0.004 } },
    ],
    events: [{ kind: "drip", every: [5, 13], gain: 0.018 }, { kind: "chime", every: [11, 24], gain: 0.012 }],
  },
  "fog-canyon": {
    bed: { noise: "brown", cutoff: 180, gain: 0.06, lfo: { rate: 0.04, depth: 0.02 } },
    drones: [{ freq: 73.4, type: "sine", gain: 0.03, lfo: { rate: 0.05, depth: 0.01 } }],
    events: [{ kind: "buzz", every: [6, 14], gain: 0.02 }, { kind: "drip", every: [7, 15], gain: 0.02 }],
  },
  "fungal-wastes": {
    bed: { noise: "pink", cutoff: 500, gain: 0.045 },
    drones: [
      { freq: 116.5, type: "triangle", gain: 0.016, lfo: { rate: 0.08, depth: 0.006 } },
      { freq: 233, type: "sine", gain: 0.007 },
    ],
    events: [{ kind: "buzz", every: [5, 12], gain: 0.02 }, { kind: "tick", every: [8, 18], gain: 0.015 }],
  },
  "queens-gardens": {
    bed: { noise: "pink", cutoff: 900, gain: 0.035, lfo: { rate: 0.06, depth: 0.01 } },
    drones: [
      { freq: 196, type: "sine", gain: 0.016, lfo: { rate: 0.06, depth: 0.005 } },
      { freq: 294, type: "sine", gain: 0.007 },
    ],
    events: [{ kind: "chime", every: [8, 18], gain: 0.014 }],
  },
  "crystal-peak": {
    bed: { noise: "white", cutoff: 2400, gain: 0.018 },
    drones: [
      { freq: 329.6, type: "sine", gain: 0.014, lfo: { rate: 0.13, depth: 0.006 } },
      { freq: 494, type: "sine", gain: 0.006 },
    ],
    events: [{ kind: "chime", every: [4, 9], gain: 0.02 }, { kind: "rumble", every: [14, 30], gain: 0.02 }],
  },
  "resting-grounds": {
    bed: { noise: "pink", cutoff: 700, gain: 0.035, lfo: { rate: 0.045, depth: 0.012 } },
    drones: [
      { freq: 261.6, type: "sine", gain: 0.016, lfo: { rate: 0.05, depth: 0.006 } },
      { freq: 392, type: "sine", gain: 0.008, lfo: { rate: 0.07, depth: 0.004 } },
    ],
    events: [{ kind: "chime", every: [9, 20], gain: 0.015 }],
  },
  "city-of-tears": {
    bed: { noise: "white", cutoff: 1500, gain: 0.032, lfo: { rate: 0.11, depth: 0.008 } },
    drones: [
      { freq: 130.8, type: "sine", gain: 0.02 },
      { freq: 196, type: "triangle", gain: 0.006, lfo: { rate: 0.06, depth: 0.003 } },
    ],
    events: [{ kind: "drip", every: [2, 6], gain: 0.022 }, { kind: "rumble", every: [18, 36], gain: 0.025 }],
  },
  "royal-waterways": {
    bed: { noise: "brown", cutoff: 220, gain: 0.055 },
    drones: [{ freq: 87.3, type: "sine", gain: 0.022, lfo: { rate: 0.05, depth: 0.008 } }],
    events: [{ kind: "drip", every: [2, 7], gain: 0.02 }, { kind: "whoosh", every: [10, 22], gain: 0.02 }],
  },
  deepnest: {
    bed: { noise: "brown", cutoff: 140, gain: 0.065, lfo: { rate: 0.03, depth: 0.015 } },
    drones: [{ freq: 61.7, type: "sine", gain: 0.03 }],
    events: [{ kind: "tick", every: [3, 9], gain: 0.02 }, { kind: "buzz", every: [8, 17], gain: 0.02 }],
  },
  "ancient-basin": {
    bed: { noise: "pink", cutoff: 240, gain: 0.05, lfo: { rate: 0.035, depth: 0.01 } },
    drones: [
      { freq: 92.5, type: "sine", gain: 0.02 },
      { freq: 185, type: "sine", gain: 0.006 },
    ],
    events: [{ kind: "drip", every: [6, 14], gain: 0.02 }, { kind: "rumble", every: [15, 32], gain: 0.02 }],
  },
  abyss: {
    bed: { noise: "brown", cutoff: 90, gain: 0.07, lfo: { rate: 0.02, depth: 0.02 } },
    drones: [{ freq: 46.2, type: "sine", gain: 0.035, lfo: { rate: 0.03, depth: 0.012 } }],
    events: [{ kind: "rumble", every: [10, 24], gain: 0.03 }],
  },
  "kingdoms-edge": {
    bed: { noise: "white", cutoff: 800, gain: 0.04, lfo: { rate: 0.15, depth: 0.015 } },
    drones: [{ freq: 110, type: "triangle", gain: 0.014 }],
    events: [{ kind: "whoosh", every: [4, 10], gain: 0.03 }, { kind: "tick", every: [6, 13], gain: 0.015 }],
  },
  hive: {
    bed: { noise: "pink", cutoff: 380, gain: 0.04 },
    drones: [
      { freq: 146.8, type: "sawtooth", gain: 0.01, lfo: { rate: 6, depth: 0.004 } },
      { freq: 220, type: "sine", gain: 0.01, lfo: { rate: 4.2, depth: 0.003 } },
    ],
    events: [{ kind: "buzz", every: [3, 8], gain: 0.02 }],
  },
  colosseum: {
    bed: { noise: "brown", cutoff: 320, gain: 0.045 },
    drones: [{ freq: 98, type: "triangle", gain: 0.018, lfo: { rate: 0.07, depth: 0.006 } }],
    events: [{ kind: "rumble", every: [7, 15], gain: 0.025 }, { kind: "tick", every: [5, 12], gain: 0.02 }],
  },
  "white-palace": {
    bed: { noise: "pink", cutoff: 1100, gain: 0.03 },
    drones: [
      { freq: 174.6, type: "sine", gain: 0.015, lfo: { rate: 0.05, depth: 0.005 } },
      { freq: 261.6, type: "sine", gain: 0.008 },
    ],
    events: [{ kind: "chime", every: [10, 22], gain: 0.012 }],
  },
  godhome: {
    bed: { noise: "pink", cutoff: 640, gain: 0.035, lfo: { rate: 0.04, depth: 0.01 } },
    drones: [
      { freq: 130.8, type: "sine", gain: 0.018 },
      { freq: 196, type: "sine", gain: 0.01, lfo: { rate: 0.06, depth: 0.005 } },
      { freq: 392, type: "sine", gain: 0.005 },
    ],
    events: [{ kind: "chime", every: [8, 18], gain: 0.014 }],
  },
  "howling-cliffs": {
    bed: { noise: "white", cutoff: 950, gain: 0.045, lfo: { rate: 0.18, depth: 0.02 } },
    drones: [{ freq: 123.5, type: "triangle", gain: 0.012 }],
    events: [{ kind: "whoosh", every: [3, 8], gain: 0.035 }],
  },
};
