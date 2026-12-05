"use client";

import { useEffect, useRef } from "react";
import type { EmitterConfig } from "@/lib/types";
import { useReducedMotion } from "@/lib/hooks";

interface P {
  x: number; y: number;
  vx: number; vy: number;
  size: number; opacity: number;
  color: string;
  phase: number;
  rot: number; vr: number;
}

const rand = (a: number, b: number) => a + Math.random() * (b - a);
const pick = <T,>(arr: T[]): T => arr[(Math.random() * arr.length) | 0];

/**
 * Layer 04 — region-specific environmental particles on one shared canvas.
 * Static and empty under reduced motion (backgrounds stay readable on their own).
 */
export default function ParticleField({ emitters }: { emitters: EmitterConfig[] }) {
  const reduced = useReducedMotion();
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (reduced) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let w = 0, h = 0, dpr = 1;
    const particles: P[] = [];
    const glowSprites = new Map<string, HTMLCanvasElement>();

    const getGlowSprite = (color: string) => {
      let sprite = glowSprites.get(color);
      if (sprite) return sprite;
      const r = 32;
      sprite = document.createElement("canvas");
      sprite.width = r * 2;
      sprite.height = r * 2;
      const sctx = sprite.getContext("2d");
      if (sctx) {
        const g = sctx.createRadialGradient(r, r, 0, r, r, r);
        g.addColorStop(0, color);
        g.addColorStop(1, "transparent");
        sctx.fillStyle = g;
        sctx.fillRect(0, 0, r * 2, r * 2);
      }
      glowSprites.set(color, sprite);
      return sprite;
    };

    const spawn = (e: EmitterConfig, p: P, initial: boolean) => {
      const area = e.area ?? { x: 0, y: 0, w: 1, h: 1 };
      p.x = rand(area.x * w, (area.x + area.w) * w);
      if (initial) p.y = rand(area.y * h, (area.y + area.h) * h);
      else if (e.rise) p.y = (area.y + area.h) * h + rand(0, 40);
      else p.y = area.y * h - rand(0, 40);
      p.size = rand(e.size[0], e.size[1]);
      p.opacity = rand(e.opacity[0], e.opacity[1]);
      p.color = pick(e.colors);
      p.phase = Math.random() * Math.PI * 2;
      p.rot = Math.random() * Math.PI * 2;
      const speed = rand(e.speed[0], e.speed[1]);
      const dir = e.rise ? -1 : 1;
      p.vy = speed * dir;
      p.vx = (e.wind ?? 0) * rand(0.6, 1.4);
      p.vr = rand(-1.2, 1.2);
    };

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      particles.length = 0;
      for (const e of emitters) {
        for (let i = 0; i < e.count; i++) {
          const p: P = { x: 0, y: 0, vx: 0, vy: 0, size: 0, opacity: 0, color: "", phase: 0, rot: 0, vr: 0 };
          spawn(e, p, true);
          particles.push(p);
          // keep a per-particle back-reference to its emitter config
          (p as P & { __e?: EmitterConfig }).__e = e;
        }
      }
    };
    resize();
    window.addEventListener("resize", resize);

    let raf = 0;
    let running = true;
    const onVis = () => { running = document.visibilityState === "visible"; };
    document.addEventListener("visibilitychange", onVis);

    let last = performance.now();
    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      if (!running) return;
      ctx.clearRect(0, 0, w, h);
      for (const p of particles) {
        const e = (p as P & { __e: EmitterConfig }).__e;
        p.phase += (e.swayHz ?? 0.4) * dt * Math.PI * 2;
        p.x += (p.vx + Math.sin(p.phase) * (e.sway ?? 0)) * dt;
        p.y += p.vy * dt;
        p.rot += p.vr * dt;
        const area = e.area ?? { x: 0, y: 0, w: 1, h: 1 };
        const yTop = area.y * h - 60;
        const yBot = (area.y + area.h) * h + 60;
        if (p.y < yTop || p.y > yBot || p.x < -60 || p.x > w + 60) spawn(e, p, false);
        ctx.globalAlpha = p.opacity;
        switch (e.shape ?? "dot") {
          case "streak": {
            const dx = p.vx * 0.02 * p.size;
            const dy = p.vy * 0.02 * p.size;
            ctx.strokeStyle = p.color;
            ctx.lineWidth = Math.max(0.6, p.size * 0.35);
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p.x - dx, p.y - dy);
            ctx.stroke();
            break;
          }
          case "glow": {
            const rad = p.size * 2.4;
            ctx.drawImage(getGlowSprite(p.color), p.x - rad, p.y - rad, rad * 2, rad * 2);
            break;
          }
          case "shard": {
            ctx.save();
            ctx.translate(p.x, p.y);
            ctx.rotate(p.rot);
            ctx.fillStyle = p.color;
            ctx.fillRect(-p.size / 2, -p.size * 0.3, p.size, p.size * 0.6);
            ctx.restore();
            break;
          }
          case "flake": {
            ctx.save();
            ctx.translate(p.x, p.y);
            ctx.rotate(p.rot);
            ctx.fillStyle = p.color;
            ctx.beginPath();
            ctx.ellipse(0, 0, p.size * 0.55, p.size * 0.28, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
            break;
          }
          default: {
            ctx.fillStyle = p.color;
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }
      ctx.globalAlpha = 1;
    };
    raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, [emitters, reduced]);

  if (reduced) return null;
  return (
    <div className="scene-layer" style={{ zIndex: 40, pointerEvents: "none" }} aria-hidden>
      <canvas ref={canvasRef} className="scene-svg" />
    </div>
  );
}
