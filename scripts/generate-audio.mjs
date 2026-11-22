#!/usr/bin/env node
/**
 * Generates the site's original SFX as WAV files (16-bit mono 22.05 kHz).
 * All sounds are synthesized here — nothing sampled from any game.
 * Run: node scripts/generate-audio.mjs
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const OUT = join(dirname(fileURLToPath(import.meta.url)), "..", "public", "assets", "audio");
mkdirSync(OUT, { recursive: true });

const SR = 22050;

// ── helpers ────────────────────────────────────────────────────────
function render(seconds, fn) {
  const n = Math.round(seconds * SR);
  const data = new Float32Array(n);
  for (let i = 0; i < n; i++) data[i] = fn(i / SR, i, n);
  return data;
}

function envelope(t, { attack = 0.004, decay = 0.2, peak = 1 }) {
  if (t < attack) return (t / attack) * peak;
  const e = Math.exp(-(t - attack) / decay);
  return e * peak;
}

let rngState = 12345;
function rand() {
  rngState = (rngState * 1103515245 + 12345) % 2147483648;
  return rngState / 2147483648 - 1;
}

function writeWav(name, data, gain = 0.9) {
  const n = data.length;
  const buf = Buffer.alloc(44 + n * 2);
  buf.write("RIFF", 0); buf.writeUInt32LE(36 + n * 2, 4); buf.write("WAVE", 8);
  buf.write("fmt ", 12); buf.writeUInt32LE(16, 16); buf.writeUInt16LE(1, 20);
  buf.writeUInt16LE(1, 22); buf.writeUInt32LE(SR, 24); buf.writeUInt32LE(SR * 2, 28);
  buf.writeUInt16LE(2, 32); buf.writeUInt16LE(16, 34);
  buf.write("data", 36); buf.writeUInt32LE(n * 2, 40);
  for (let i = 0; i < n; i++) {
    const v = Math.max(-1, Math.min(1, data[i] * gain));
    buf.writeInt16LE(Math.round(v * 32767), 44 + i * 2);
  }
  writeFileSync(join(OUT, `${name}.wav`), buf);
  console.log("wrote", name);
}

const noise = () => rand();
function lowpassSignal(data, cutoffHz) {
  const a = Math.exp(-2 * Math.PI * cutoffHz / SR);
  let y = 0;
  return data.map((x) => { y = (1 - a) * x + a * y; return y; });
}
function bandpassSignal(data, centerHz, q = 4) {
  const r = 2 * Math.PI * centerHz / SR;
  let y1 = 0, y2 = 0;
  return data.map((x) => {
    const y = x - (2 * Math.cos(r) / q) * y1 - (1 / (q * q)) * y2;
    y2 = y1; y1 = y;
    return y * q * 0.5;
  });
}

// ── the sounds ─────────────────────────────────────────────────────
// three escalating stone-mask cracks
for (const [name, f0, dur, bright] of [
  ["mask-crack-1", 1300, 0.24, 1], ["mask-crack-2", 1900, 0.26, 1.25], ["mask-crack-3", 2600, 0.3, 1.5],
]) {
  const raw = render(dur, (t) => {
    const click = Math.random() < 30 / SR ? 1 : 0;
    const body = noise() * Math.exp(-t / 0.05);
    const ring = Math.sin(2 * Math.PI * (f0 + bright * 120 * Math.sin(t * 40)) * t) * Math.exp(-t / 0.09);
    return (0.65 * body + 0.5 * ring + 0.3 * click * body) * envelope(t, { decay: 0.06, peak: 1 });
  });
  writeWav(name, bandpassSignal(raw, f0, 1.4), 0.85);
}

// shatter: granular cascade of short stone ticks
{
  const dur = 0.9;
  writeWav("mask-shatter", render(dur, (t) => {
    let s = 0;
    for (let k = 0; k < 7; k++) {
      const start = 0.04 + k * 0.09 + (k % 3) * 0.012;
      if (t > start && t < start + 0.12) {
        const lt = t - start;
        s += noise() * Math.exp(-lt / 0.03) * (0.8 - k * 0.07);
      }
    }
    return s;
  }), 0.8);
}

// discovery chime: soft fifth + octave shimmer
{
  writeWav("discovery", render(1.9, (t) => {
    const notes = [523.25, 784, 1046.5];
    let s = 0;
    notes.forEach((f, i) => {
      const lt = t - i * 0.09;
      if (lt > 0) s += Math.sin(2 * Math.PI * f * lt) * Math.exp(-lt / 0.7) * (0.4 - i * 0.1);
    });
    s += Math.sin(2 * Math.PI * 2093 * t) * Math.exp(-t / 0.4) * 0.05;
    return s;
  }), 0.7);
}

// fast travel: whoosh + thump
{
  const raw = render(0.8, (t) => {
    const body = noise() * Math.exp(-Math.pow((t - 0.28) / 0.2, 2));
    const thump = Math.sin(2 * Math.PI * 62 * t) * Math.exp(-t / 0.12) * 0.9;
    return body * 1.2 + thump;
  });
  writeWav("fast-travel", lowpassSignal(raw, 1800), 0.85);
}

// bench: warm two-note resolve
{
  writeWav("bench", render(1.4, (t) => {
    const g = (f, d, o) => Math.sin(2 * Math.PI * f * (t - o)) * Math.exp(-(t - o) / d) * (t > o ? 1 : 0);
    return 0.5 * g(392, 0.5, 0) + 0.4 * g(587.33, 0.6, 0.16) + 0.15 * g(784, 0.7, 0.16);
  }), 0.75);
}

// journal/map: paper flick
{
  const raw = render(0.16, (t) => noise() * Math.exp(-t / 0.045));
  writeWav("journal", bandpassSignal(raw, 3200, 2), 0.6);
}

// dream: reversed-feeling swell
{
  writeWav("dream", render(1.8, (t) => {
    const swell = Math.pow(Math.sin(Math.PI * Math.min(t / 1.6, 1)), 2);
    return (Math.sin(2 * Math.PI * 392 * t) + 0.6 * Math.sin(2 * Math.PI * 588 * t)) * swell * 0.35
      + noise() * swell * 0.05;
  }), 0.7);
}

// ui tick
{
  const raw = render(0.05, (t) => Math.sin(2 * Math.PI * 1318 * t) * Math.exp(-t / 0.012));
  writeWav("ui-tick", raw, 0.5);
}

// boss react: soft neutral accent
{
  writeWav("boss-react", render(0.5, (t) => {
    const f = 311 - 80 * t;
    return (Math.sin(2 * Math.PI * f * t) + 0.3 * Math.sin(2 * Math.PI * f * 2 * t))
      * Math.exp(-t / 0.16);
  }), 0.6);
}

console.log("done:", OUT);
