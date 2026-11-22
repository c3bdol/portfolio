"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useAudio } from "@/lib/audio/AudioProvider";
import { useReducedMotion } from "@/lib/hooks";

/**
 * Signature interaction (master redesign §2.2): three clicks break the
 * downloaded Knight mask — first crack (cracked head asset), fragment falls,
 * then the mask breaks into independent clip-path shards of the real asset,
 * the bling sparkle effect (downloaded `_ effects/bling` frames) plays, and
 * the owner portrait is revealed underneath with the final identity message.
 * Portrait file: public/assets/portrait.jpg (REPLACE placeholder — an
 * original silhouette renders until provided).
 */

const HEAD_W = 120;
const HEAD_H = 132;
const PORTRAIT_SIZE = 144;

// irregular shard regions over the head box (horns, eye blocks, chin halves)
const SHARDS = [
  "polygon(0% 0%, 40% 0%, 55% 22%, 30% 30%, 0% 24%)",
  "polygon(40% 0%, 100% 0%, 100% 24%, 62% 28%, 55% 14%)",
  "polygon(0% 24%, 30% 30%, 38% 60%, 0% 64%)",
  "polygon(62% 28%, 100% 24%, 100% 64%, 58% 62%, 55% 40%)",
  "polygon(0% 64%, 38% 60%, 48% 100%, 0% 100%)",
  "polygon(58% 62%, 100% 64%, 100% 100%, 48% 100%)",
];

export default function MaskBreakup({ onReact }: { onReact?: () => void }) {
  const [stage, setStage] = useState(0); // 0..3
  const [blingOn, setBlingOn] = useState(false);
  const [portraitOk, setPortraitOk] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const shardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const { playSfx } = useAudio();
  const reduced = useReducedMotion();

  // reveal the portrait photo only once it has actually loaded — the
  // placeholder silhouette is the styled fallback, never raw alt text
  useEffect(() => {
    let alive = true;
    const probe = new window.Image();
    probe.onload = () => { if (alive) setPortraitOk(true); };
    probe.onerror = () => { /* silhouette stays */ };
    probe.src = "/assets/portrait.jpg";
    return () => { alive = false; };
  }, []);

  // stage 2 — one fragment breaks off and falls
  useEffect(() => {
    if (stage !== 2 || reduced || !rootRef.current) return;
    const eye = shardRefs.current[3];
    if (!eye) return;
    gsap.to(eye, {
      y: 320 + Math.random() * 90,
      x: 30 + Math.random() * 60,
      rotation: 50 + Math.random() * 60,
      opacity: 0,
      duration: 1.15,
      delay: 0.18,
      ease: "power2.in",
    });
  }, [stage, reduced]);

  const advance = () => {
    if (stage >= 3) return;
    const next = stage + 1;
    setStage(next);
    onReact?.();
    const root = rootRef.current;
    if (next === 3) {
      playSfx("mask-crack-3", { priority: true });
      window.setTimeout(() => playSfx("mask-shatter", { priority: true }), 120);
      window.setTimeout(() => setBlingOn(true), 620);
      if (reduced || !root) return;
      // the mask breaks into independent pieces that fall on their own
      shardRefs.current.forEach((g, i) => {
        if (!g) return;
        gsap.to(g, {
          y: 380 + Math.random() * 240,
          x: (Math.random() - 0.5) * 300,
          rotation: (Math.random() - 0.5) * 170,
          opacity: 0,
          duration: 1.5 + Math.random() * 1.2,
          delay: i * 0.055,
          ease: "power2.in",
        });
      });
      gsap.to(root.querySelector("[data-portrait]"), {
        opacity: 1, scale: 1, duration: 1.6, delay: 0.5, ease: "power2.out",
      });
      gsap.to(root.querySelector("[data-message]"), {
        opacity: 1, y: 0, duration: 1.4, delay: 1.3, ease: "power2.out",
      });
    } else {
      playSfx(`mask-crack-${next}` as "mask-crack-1", { priority: true });
      if (!reduced && root) {
        gsap.fromTo(
          root.querySelector("[data-maskgroup]"),
          { x: -3, rotation: -1.6 },
          { x: 0, rotation: 0, duration: 0.5, ease: "elastic.out(1.6, 0.3)" }
        );
      }
    }
  };

  const broken = stage >= 3;

  return (
    <div ref={rootRef} className="relative w-full max-w-[210px] mx-auto select-none">
      {/* centered stage for mask and portrait */}
      <div className="relative w-[150px] h-[150px] mx-auto flex items-center justify-center">
        {/* portrait underneath (REPLACE: public/assets/portrait.jpg) —
            margin-centered so GSAP's scale transform never displaces it */}
        <div
          data-portrait
          className="absolute rounded-full overflow-hidden"
          style={{
            width: PORTRAIT_SIZE,
            height: PORTRAIT_SIZE,
            left: "50%",
            top: "50%",
            marginLeft: -PORTRAIT_SIZE / 2,
            marginTop: -PORTRAIT_SIZE / 2,
            opacity: reduced ? 1 : 0,
            transform: reduced ? "none" : "scale(0.86)",
            outline: "1px solid var(--hairline)",
            outlineOffset: "4px",
          }}
        >
          {/* original placeholder silhouette until the owner provides the real photo */}
          <svg viewBox="0 0 200 200" className="absolute inset-0 w-full h-full" aria-hidden>
            <defs>
              <radialGradient id="pw-glow" cx="0.5" cy="0.42" r="0.65">
                <stop offset="0" stopColor="#8a9bb0" stopOpacity="0.35" />
                <stop offset="1" stopColor="#8a9bb0" stopOpacity="0" />
              </radialGradient>
            </defs>
            <rect width="200" height="200" fill="#0d1219" />
            <rect width="200" height="200" fill="url(#pw-glow)" />
            {/* hooded figure silhouette */}
            <path d="M100 34 C 62 34 46 66 44 104 C 42 138 52 166 66 200 L134 200 C 148 166 158 138 156 104 C 154 66 138 34 100 34 Z" fill="#1a2230" />
            <path d="M100 52 C 74 52 62 76 62 102 C 62 128 80 148 100 150 C 120 148 138 128 138 102 C 138 76 126 52 100 52 Z" fill="#0a0e14" />
            <ellipse cx="84" cy="102" rx="9" ry="13" fill="#e8e4d8" opacity="0.85" />
            <ellipse cx="116" cy="102" rx="9" ry="13" fill="#e8e4d8" opacity="0.85" />
            <path d="M60 200 L70 168 L84 186 L100 160 L116 186 L130 168 L140 200 Z" fill="#12181f" />
          </svg>
          {/* real photo renders only after a successful preload (styled fallback: silhouette) */}
          {portraitOk && (
            /* eslint-disable-next-line @next/next/no-img-element */
            <img
              src="/assets/portrait.jpg"
              alt="ABDOL — portrait"
              className="w-full h-full object-cover"
              style={{ filter: "grayscale(1) contrast(1.08)" }}
            />
          )}
          {!portraitOk && (
            <span className="absolute bottom-2 left-1/2 -translate-x-1/2 text-[9px] tracking-[0.2em] uppercase" style={{ color: "var(--dim)" }}>
              portrait placeholder
            </span>
          )}
        </div>

        {/* atmospheric reveal sparkle — downloaded bling effect frames */}
        <div className={`bling-fx ${blingOn ? "play" : ""}`} aria-hidden />

        {/* the mask — the downloaded Knight head assets, centered in stage */}
        <button
          onClick={advance}
          className="absolute cursor-pointer bg-transparent border-0 p-0"
          aria-label={broken ? "Mask broken" : `Crack the mask (stage ${stage} of 3)`}
          style={{
            width: HEAD_W,
            height: HEAD_H,
            left: "50%",
            top: "50%",
            marginLeft: -HEAD_W / 2,
            marginTop: -HEAD_H / 2,
            visibility: broken && !reduced ? "hidden" : "visible",
            transition: "opacity 0.6s",
            opacity: broken ? 0 : 1,
          }}
        >
          <div
            data-maskgroup
            className="relative w-full h-full"
            style={{ filter: "drop-shadow(0 10px 22px rgba(0,0,0,0.5))" }}
            aria-hidden
          >
            {/* intact head */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/assets/knight/knight-head-clean.webp"
              alt=""
              width={HEAD_W}
              height={HEAD_H}
              className="absolute inset-0 w-full h-full object-contain"
              style={{ opacity: stage === 0 ? 1 : 0, transition: "opacity 0.25s" }}
            />
            {/* cracked head — appears at stage 1 */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/assets/knight/knight-head-cracked.webp"
              alt=""
              width={HEAD_W}
              height={HEAD_H}
              className="absolute inset-0 w-full h-full object-contain"
              style={{
                opacity: stage >= 1 ? 1 : 0,
                transition: "opacity 0.25s",
                filter: stage >= 1 ? "drop-shadow(0 0 6px rgba(201, 86, 58, 0.4))" : "none",
              }}
            />
            {/* shards of the real asset — one falls at stage 2, all at stage 3 */}
            {stage >= 2 && SHARDS.map((clip, i) => (
              <div
                key={i}
                ref={(el) => { shardRefs.current[i] = el; }}
                className="absolute inset-0"
                style={{
                  clipPath: clip,
                  WebkitClipPath: clip,
                  backgroundImage: "url(/assets/knight/knight-head-clean.webp)",
                  backgroundSize: "100% 100%",
                  opacity: stage === 2 && i !== 3 ? 0 : 1,
                }}
              />
            ))}
          </div>
        </button>
      </div>

      {/* stage hint and message slot — consistent fitted height */}
      <div className="relative mt-2 min-h-[36px] flex items-center justify-center">
        {/* stage hint */}
        <p
          className="font-mono-hk text-[10.5px] tracking-[0.25em] uppercase transition-opacity duration-300"
          style={{
            color: "var(--dim)",
            opacity: broken ? 0 : 1,
            position: broken ? "absolute" : "relative",
            pointerEvents: broken ? "none" : "auto",
          }}
          aria-hidden
        >
          {stage === 0 ? "CLICK THE MASK" : stage === 1 ? "AGAIN" : "ONE MORE"}
        </p>

        {/* final identity message */}
        <div
          data-message
          className="text-center"
          style={{
            opacity: reduced ? 1 : 0,
            transform: reduced ? "none" : "translateY(8px)",
            position: broken ? "relative" : "absolute",
            pointerEvents: broken ? "auto" : "none",
          }}
        >
          <p className="font-display text-[12.5px] tracking-[0.16em] uppercase" style={{ color: "var(--ash)" }}>
            BEYOND THE MASK
          </p>
          <p className="font-display text-[14px] tracking-[0.12em] uppercase mt-0.5" style={{ color: "var(--bone)" }}>
            THERE IS <span style={{ color: "#f06449", textShadow: "0 0 12px rgba(240, 100, 73, 0.5)", fontWeight: 700 }}>ABDOL</span>
          </p>
        </div>
      </div>
    </div>
  );
}
