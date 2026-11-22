"use client";

import React, {
  createContext, useCallback, useContext, useEffect, useRef, useState,
} from "react";
import type { Howl } from "howler";
import { AMBIENCE, type AmbienceRecipe } from "@/lib/audio/ambience";
import type { AmbienceId } from "@/lib/types";

type SfxId =
  | "mask-crack-1" | "mask-crack-2" | "mask-crack-3" | "mask-shatter"
  | "discovery" | "fast-travel" | "bench" | "journal" | "dream"
  | "ui-tick" | "boss-react";

const STORAGE_KEY = "hw-sound-enabled";
const GLOBAL_SPACING_MS = 1000;

/**
 * Central audio configuration:
 * - Reduced master gains so background ambience on both the home page
 *   and subpages is gentle, subtle, and atmospheric without being loud.
 * - navigationClick: ONE shared sound (ui-tick) for side navigation buttons.
 */
const GLOBAL_AMBIENCE_GAIN = 0.22;
const AMBIENCE_GAIN: Partial<Record<AmbienceId, number>> = {
  dirtmouth: 0.16,
};
const NAVIGATION_CLICK_SFX: SfxId = "ui-tick";
const NAVIGATION_CLICK_VOLUME = 0.35;

interface AudioCtx {
  playSfx: (id: SfxId, opts?: { priority?: boolean }) => void;
  /** The one shared click sound for every side navigation button. */
  playNavigationClick: () => void;
  setAmbience: (id: AmbienceId) => void;
  unlocked: boolean;
}

const Ctx = createContext<AudioCtx | null>(null);

export function useAudio(): AudioCtx {
  const v = useContext(Ctx);
  if (!v) throw new Error("useAudio outside AudioProvider");
  return v;
}

const noisBufCache = new Map<string, AudioBuffer>();
function noiseBuffer(ctx: AudioContext, type: string): AudioBuffer {
  const hit = noisBufCache.get(type);
  if (hit) return hit;
  const len = ctx.sampleRate * 2;
  const buf = ctx.createBuffer(1, len, ctx.sampleRate);
  const d = buf.getChannelData(0);
  let b0 = 0, b1 = 0, b2 = 0;
  for (let i = 0; i < len; i++) {
    const w = Math.random() * 2 - 1;
    if (type === "brown") {
      b0 = (b0 + 0.02 * w) / 1.02;
      d[i] = b0 * 3.5;
    } else if (type === "pink") {
      b0 = 0.99765 * b0 + w * 0.099046;
      b1 = 0.963 * b1 + w * 0.2965164;
      b2 = 0.57 * b2 + w * 1.0526913;
      d[i] = (b0 + b1 + b2 + w * 0.1848) * 0.25;
    } else {
      d[i] = w * 0.5;
    }
  }
  noisBufCache.set(type, buf);
  return buf;
}

interface AmbienceNodes {
  master: GainNode;
  sources: AudioScheduledSourceNode[];
  timers: number[];
}

export function AudioProvider({ children }: { children: React.ReactNode }) {
  const [muted, setMuted] = useState(false);
  const [unlocked, setUnlocked] = useState(false);
  const ctxRef = useRef<AudioContext | null>(null);
  const ambRef = useRef<AmbienceNodes | null>(null);
  const ambIdRef = useRef<AmbienceId | null>(null);
  const lastSfxRef = useRef(0);
  const howlsRef = useRef(new Map<string, Howl>());
  const mutedRef = useRef(false);

  // persisted preference
  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw != null) setMuted(JSON.parse(raw));
    } catch { /* ignore */ }
  }, []);
  useEffect(() => { mutedRef.current = muted; }, [muted]);

  const toggleMuted = useCallback(() => {
    setMuted((m) => {
      const next = !m;
      try { window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next)); } catch { /* ignore */ }
      return next;
    });
  }, []);

  // unlock on first gesture (autoplay policy)
  useEffect(() => {
    const unlock = () => {
      if (!ctxRef.current) {
        const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
        ctxRef.current = new AC();
      }
      void ctxRef.current.resume().then(() => {
        setUnlocked(true);
      });
    };
    window.addEventListener("pointerdown", unlock, { once: true });
    window.addEventListener("keydown", unlock, { once: true });
    return () => {
      window.removeEventListener("pointerdown", unlock);
      window.removeEventListener("keydown", unlock);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // ── synth fallback for sfx (used when file asset missing) ────────
  const synthSfx = useCallback((ctx: AudioContext, id: SfxId, gain: number) => {
    const t = ctx.currentTime;
    const master = ctx.createGain();
    master.gain.value = gain;
    master.connect(ctx.destination);
    const env = (peak: number, dur: number) => {
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(peak, t + 0.008);
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      g.connect(master);
      return g;
    };
    if (id.startsWith("mask-crack")) {
      const n = ctx.createBufferSource();
      n.buffer = noiseBuffer(ctx, "white");
      const f = ctx.createBiquadFilter();
      f.type = "bandpass";
      f.frequency.value = 1400 + (id === "mask-crack-2" ? 500 : 0) + (id === "mask-crack-3" ? 1100 : 0);
      f.Q.value = 1.4;
      n.connect(f).connect(env(0.9, 0.22));
      n.start(t); n.stop(t + 0.25);
    } else if (id === "mask-shatter") {
      for (let i = 0; i < 6; i++) {
        const n = ctx.createBufferSource();
        n.buffer = noiseBuffer(ctx, "white");
        const f = ctx.createBiquadFilter();
        f.type = "bandpass";
        f.frequency.value = 900 + i * 420 + Math.random() * 200;
        const g = ctx.createGain();
        g.gain.setValueAtTime(0.0001, t + i * 0.035);
        g.gain.exponentialRampToValueAtTime(0.5, t + i * 0.035 + 0.01);
        g.gain.exponentialRampToValueAtTime(0.0001, t + i * 0.035 + 0.18);
        n.connect(f).connect(g).connect(master);
        n.start(t + i * 0.035); n.stop(t + i * 0.035 + 0.2);
      }
    } else if (id === "discovery" || id === "dream") {
      const base = id === "discovery" ? 523.25 : 392;
      [1, 1.5, 2].forEach((mul, i) => {
        const o = ctx.createOscillator();
        o.type = "sine";
        o.frequency.value = base * mul;
        const g = ctx.createGain();
        g.gain.setValueAtTime(0.0001, t + i * 0.06);
        g.gain.exponentialRampToValueAtTime(0.28 / (i + 1), t + i * 0.06 + 0.05);
        g.gain.exponentialRampToValueAtTime(0.0001, t + 1.6);
        o.connect(g).connect(master);
        o.start(t + i * 0.06); o.stop(t + 1.7);
      });
    } else if (id === "fast-travel") {
      const n = ctx.createBufferSource();
      n.buffer = noiseBuffer(ctx, "pink");
      const f = ctx.createBiquadFilter();
      f.type = "lowpass";
      f.frequency.setValueAtTime(2600, t);
      f.frequency.exponentialRampToValueAtTime(180, t + 0.5);
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(0.4, t + 0.08);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.55);
      n.connect(f).connect(g).connect(master);
      n.start(t); n.stop(t + 0.6);
    } else if (id === "bench") {
      [392, 587.33].forEach((fq, i) => {
        const o = ctx.createOscillator();
        o.type = "sine";
        o.frequency.value = fq;
        const g = ctx.createGain();
        g.gain.setValueAtTime(0.0001, t + i * 0.12);
        g.gain.exponentialRampToValueAtTime(0.2, t + i * 0.12 + 0.03);
        g.gain.exponentialRampToValueAtTime(0.0001, t + i * 0.12 + 0.9);
        o.connect(g).connect(master);
        o.start(t + i * 0.12); o.stop(t + i * 0.12 + 1);
      });
    } else if (id === "journal") {
      const n = ctx.createBufferSource();
      n.buffer = noiseBuffer(ctx, "white");
      const f = ctx.createBiquadFilter();
      f.type = "highpass";
      f.frequency.value = 2800;
      n.connect(f).connect(env(0.28, 0.12));
      n.start(t); n.stop(t + 0.14);
    } else if (id === "ui-tick") {
      const o = ctx.createOscillator();
      o.type = "sine";
      o.frequency.value = 1318;
      o.connect(env(0.12, 0.05));
      o.start(t); o.stop(t + 0.06);
    } else {
      // boss-react
      const o = ctx.createOscillator();
      o.type = "triangle";
      o.frequency.setValueAtTime(311, t);
      o.frequency.exponentialRampToValueAtTime(233, t + 0.3);
      o.connect(env(0.22, 0.35));
      o.start(t); o.stop(t + 0.4);
    }
  }, []);

  const playSfx = useCallback((id: SfxId, opts?: { priority?: boolean }) => {
    if (!unlocked || mutedRef.current || !ctxRef.current) return;
    const now = performance.now();
    if (!opts?.priority && now - lastSfxRef.current < GLOBAL_SPACING_MS) return;
    lastSfxRef.current = now;
    // file asset via Howler, synth fallback otherwise
    let howl = howlsRef.current.get(id);
    if (!howl) {
      // eslint-disable-next-line @typescript-eslint/no-require-imports
      import("howler").then(({ Howl }) => {
        howl = new Howl({ src: [`/assets/audio/${id}.wav`], volume: 0.45, html5: false });
        howl.once("loaderror", () => { howlsRef.current.delete(id); });
        howlsRef.current.set(id, howl);
        if (!mutedRef.current) howl.play();
      });
      return;
    }
    if (howl.state() === "loaded") howl.play();
    else synthSfx(ctxRef.current, id, 0.6);
  }, [unlocked, synthSfx]);

  // ── ambience graph ───────────────────────────────────────────────
  const stopAmbience = useCallback(() => {
    const cur = ambRef.current;
    if (!cur || !ctxRef.current) return;
    const ctx = ctxRef.current;
    const t = ctx.currentTime;
    cur.master.gain.cancelScheduledValues(t);
    cur.master.gain.setValueAtTime(cur.master.gain.value, t);
    cur.master.gain.linearRampToValueAtTime(0.0001, t + 1.5);
    cur.timers.forEach((id) => window.clearTimeout(id));
    const srcs = cur.sources;
    window.setTimeout(() => {
      srcs.forEach((s) => { try { s.stop(); } catch { /* stopped */ } });
      try { cur.master.disconnect(); } catch { /* disconnected */ }
    }, 1700);
    ambRef.current = null;
  }, []);

  const scheduleEvents = useCallback((ctx: AudioContext, master: GainNode, rec: AmbienceRecipe, timers: number[]) => {
    if (!rec.events) return;
    const runEvent = (kind: string, gain: number) => {
      const t = ctx.currentTime;
      const g = ctx.createGain();
      g.gain.value = gain;
      g.connect(master);
      if (kind === "drip") {
        const o = ctx.createOscillator();
        o.type = "sine";
        o.frequency.setValueAtTime(880 + Math.random() * 400, t);
        o.frequency.exponentialRampToValueAtTime(300, t + 0.09);
        const e = ctx.createGain();
        e.gain.setValueAtTime(0.0001, t);
        e.gain.exponentialRampToValueAtTime(1, t + 0.005);
        e.gain.exponentialRampToValueAtTime(0.0001, t + 0.12);
        o.connect(e).connect(g);
        o.start(t); o.stop(t + 0.14);
      } else if (kind === "chime") {
        const base = 660 + Math.random() * 500;
        [1, 2.01].forEach((mul, i) => {
          const o = ctx.createOscillator();
          o.type = "sine";
          o.frequency.value = base * mul;
          const e = ctx.createGain();
          e.gain.setValueAtTime(0.0001, t);
          e.gain.exponentialRampToValueAtTime(0.5 / (i + 1), t + 0.01);
          e.gain.exponentialRampToValueAtTime(0.0001, t + 1.2);
          o.connect(e).connect(g);
          o.start(t); o.stop(t + 1.3);
        });
      } else if (kind === "rumble") {
        const n = ctx.createBufferSource();
        n.buffer = noiseBuffer(ctx, "brown");
        const f = ctx.createBiquadFilter();
        f.type = "lowpass";
        f.frequency.value = 90;
        const e = ctx.createGain();
        e.gain.setValueAtTime(0.0001, t);
        e.gain.exponentialRampToValueAtTime(1, t + 0.4);
        e.gain.exponentialRampToValueAtTime(0.0001, t + 2.2);
        n.connect(f).connect(e).connect(g);
        n.start(t); n.stop(t + 2.3);
      } else if (kind === "tick") {
        const n = ctx.createBufferSource();
        n.buffer = noiseBuffer(ctx, "white");
        const f = ctx.createBiquadFilter();
        f.type = "bandpass";
        f.frequency.value = 2200 + Math.random() * 2000;
        f.Q.value = 6;
        const e = ctx.createGain();
        e.gain.setValueAtTime(0.0001, t);
        e.gain.exponentialRampToValueAtTime(0.8, t + 0.004);
        e.gain.exponentialRampToValueAtTime(0.0001, t + 0.05);
        n.connect(f).connect(e).connect(g);
        n.start(t); n.stop(t + 0.06);
      } else if (kind === "buzz") {
        const o = ctx.createOscillator();
        o.type = "sawtooth";
        o.frequency.setValueAtTime(90 + Math.random() * 60, t);
        const lfo = ctx.createOscillator();
        lfo.frequency.value = 26;
        const lg = ctx.createGain();
        lg.gain.value = 18;
        lfo.connect(lg).connect(o.frequency);
        const e = ctx.createGain();
        e.gain.setValueAtTime(0.0001, t);
        e.gain.exponentialRampToValueAtTime(0.5, t + 0.06);
        e.gain.exponentialRampToValueAtTime(0.0001, t + 0.5);
        o.connect(e).connect(g);
        o.start(t); o.stop(t + 0.55);
        lfo.start(t); lfo.stop(t + 0.55);
      } else {
        // whoosh
        const n = ctx.createBufferSource();
        n.buffer = noiseBuffer(ctx, "pink");
        const f = ctx.createBiquadFilter();
        f.type = "bandpass";
        f.frequency.setValueAtTime(400, t);
        f.frequency.exponentialRampToValueAtTime(1400, t + 0.8);
        f.frequency.exponentialRampToValueAtTime(300, t + 1.7);
        f.Q.value = 1.8;
        const e = ctx.createGain();
        e.gain.setValueAtTime(0.0001, t);
        e.gain.exponentialRampToValueAtTime(0.9, t + 0.7);
        e.gain.exponentialRampToValueAtTime(0.0001, t + 1.8);
        n.connect(f).connect(e).connect(g);
        n.start(t); n.stop(t + 1.9);
      }
    };
    for (const ev of rec.events) {
      const loop = () => {
        const wait = (ev.every[0] + Math.random() * (ev.every[1] - ev.every[0])) * 1000;
        const id = window.setTimeout(() => {
          if (!mutedRef.current && ambRef.current) runEvent(ev.kind, ev.gain ?? 0.02);
          loop();
        }, wait);
        timers.push(id);
      };
      loop();
    }
  }, []);

  const startAmbience = useCallback((id: AmbienceId) => {
    if (!ctxRef.current) { ambIdRef.current = id; return; }
    stopAmbience();
    const ctx = ctxRef.current;
    const rec = AMBIENCE[id];
    const master = ctx.createGain();
    master.gain.value = 0.0001;
    master.connect(ctx.destination);
    const sources: AudioScheduledSourceNode[] = [];
    const timers: number[] = [];

    // noise bed
    const n = ctx.createBufferSource();
    n.buffer = noiseBuffer(ctx, rec.bed.noise);
    n.loop = true;
    const f = ctx.createBiquadFilter();
    f.type = "lowpass";
    f.frequency.value = rec.bed.cutoff;
    const bg = ctx.createGain();
    bg.gain.value = rec.bed.gain;
    if (rec.bed.lfo) {
      const lfo = ctx.createOscillator();
      lfo.frequency.value = rec.bed.lfo.rate;
      const lg = ctx.createGain();
      lg.gain.value = rec.bed.lfo.depth;
      lfo.connect(lg).connect(bg.gain);
      lfo.start();
      sources.push(lfo);
    }
    n.connect(f).connect(bg).connect(master);
    n.start();
    sources.push(n);

    // drones
    for (const d of rec.drones) {
      const o = ctx.createOscillator();
      o.type = d.type;
      o.frequency.value = d.freq;
      o.detune.value = (Math.random() - 0.5) * 8;
      const dg = ctx.createGain();
      dg.gain.value = d.gain;
      if (d.lfo) {
        const lfo = ctx.createOscillator();
        lfo.frequency.value = d.lfo.rate;
        const lg = ctx.createGain();
        lg.gain.value = d.lfo.depth;
        lfo.connect(lg).connect(dg.gain);
        lfo.start();
        sources.push(lfo);
      }
      o.connect(dg).connect(master);
      o.start();
      sources.push(o);
    }

    scheduleEvents(ctx, master, rec, timers);
    master.gain.linearRampToValueAtTime(
      mutedRef.current ? 0.0001 : (AMBIENCE_GAIN[id] ?? GLOBAL_AMBIENCE_GAIN),
      ctx.currentTime + 1.5
    );
    ambRef.current = { master, sources, timers };
    ambIdRef.current = id;
  }, [stopAmbience, scheduleEvents]);

  // §4: environmental background sounds removed entirely — kept as a no-op
  // so region hosts can call it harmlessly. No audio files are loaded.
  const setAmbience = useCallback((_id: AmbienceId) => {}, []);

  // Professional View (§9): environmental audio stays muted while enabled
  const [proView, setProView] = useState(false);
  useEffect(() => {
    const apply = () => setProView(document.documentElement.classList.contains("pro-view"));
    apply();
    window.addEventListener("hw-pro-view", apply);
    return () => window.removeEventListener("hw-pro-view", apply);
  }, []);

  // mute/unmute ambience live (muted toggle OR Professional View)
  useEffect(() => {
    const ctx = ctxRef.current;
    if (!ctx || !ambRef.current) return;
    const t = ctx.currentTime;
    const regionGain = AMBIENCE_GAIN[ambIdRef.current ?? "dirtmouth"] ?? GLOBAL_AMBIENCE_GAIN;
    ambRef.current.master.gain.cancelScheduledValues(t);
    ambRef.current.master.gain.setValueAtTime(ambRef.current.master.gain.value, t);
    ambRef.current.master.gain.linearRampToValueAtTime(muted || proView ? 0.0001 : regionGain, t + 0.6);
  }, [muted, proView, unlocked]);

  useEffect(() => () => stopAmbience(), [stopAmbience]);

  const playNavigationClick = useCallback(() => {
    // one shared sound, one configured volume, for every side nav button (§7)
    playSfx(NAVIGATION_CLICK_SFX, { priority: false });
  }, [playSfx]);

  return (
    <Ctx.Provider value={{ playSfx, playNavigationClick, setAmbience, unlocked }}>
      {children}
    </Ctx.Provider>
  );
}
