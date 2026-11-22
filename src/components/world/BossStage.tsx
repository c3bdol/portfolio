"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import type { BossSceneConfig } from "@/lib/types";
import { useAudio } from "@/lib/audio/AudioProvider";
import { useReducedMotion } from "@/lib/hooks";

export type BossComponent = React.ComponentType<{ reacting: boolean }>;

/**
 * Layer 06 — the region's unique boss/guardian.
 * Entrance on mount, hover reaction, click → canonical info panel (portal).
 */
export default function BossStage({
  boss, Component,
}: {
  boss: BossSceneConfig;
  Component: BossComponent;
}) {
  const [hover, setHover] = useState(false);
  const [open, setOpen] = useState(false);
  const [entered, setEntered] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const btnRef = useRef<HTMLButtonElement>(null);
  const [rect, setRect] = useState<{ left: number; top: number } | null>(null);
  const { playSfx } = useAudio();
  const reduced = useReducedMotion();

  useEffect(() => {
    const t = window.setTimeout(() => setEntered(true), 350);
    return () => window.clearTimeout(t);
  }, []);

  useEffect(() => {
    if (!entered || reduced || !rootRef.current) return;
    const el = rootRef.current;
    el.animate(
      [
        { opacity: 0, transform: `translate(-50%, -50%) translateY(14px) scale(${boss.scenePosition.scale})` },
        { opacity: 1, transform: `translate(-50%, -50%) translateY(0) scale(${boss.scenePosition.scale})` },
      ],
      { duration: 1400, easing: "cubic-bezier(0.23,1,0.32,1)", fill: "forwards" }
    );
  }, [entered, reduced, boss.scenePosition.scale]);

  const toggle = () => {
    const el = btnRef.current;
    if (el) {
      const r = el.getBoundingClientRect();
      const width = Math.min(380, window.innerWidth - 48);
      let left = r.right + 14;
      if (left + width > window.innerWidth - 12) left = Math.max(12, r.left - width - 14);
      const top = Math.max(12, Math.min(r.top - 60, window.innerHeight - 240));
      setRect({ left, top });
    }
    setOpen((o) => !o);
    playSfx("boss-react", { priority: true });
  };

  const classificationLabel =
    boss.classification === "boss" ? "Canonical boss"
    : boss.classification === "guardian" ? "Local guardian"
    : "Void encounter";

  return (
    <div
      ref={rootRef}
      className="absolute z-20 select-none"
      style={{
        left: `${boss.scenePosition.x}%`,
        top: `${boss.scenePosition.y}%`,
        transform: `translate(-50%, -50%) scale(${boss.scenePosition.scale})`,
        opacity: entered ? 1 : 0,
      }}
    >
      <button
        ref={btnRef}
        className="block cursor-pointer bg-transparent border-0 p-0"
        aria-label={`${boss.name} — ${classificationLabel}`}
        onMouseEnter={() => { setHover(true); playSfx("boss-react"); }}
        onMouseLeave={() => setHover(false)}
        onClick={toggle}
      >
        <span className="boss-root block" data-reacting={hover}>
          <Component reacting={hover} />
        </span>
      </button>

      {open && rect && createPortal(
        <div
          className="hk-panel hk-frame"
          style={{ left: rect.left, top: rect.top }}
          role="dialog"
          aria-label={boss.name}
        >
          <h3>{boss.name}</h3>
          <p className="!text-[12px] !mb-2 tracking-[0.18em] uppercase" style={{ color: "var(--dim)" }}>
            {classificationLabel} · {boss.canonicalArea}
          </p>
          <p>{boss.info.description}</p>
          <p className="!text-[13px]">{boss.info.portfolio}</p>
          <button
            className="absolute top-2 right-3 text-xs"
            style={{ color: "var(--dim)" }}
            onClick={() => setOpen(false)}
            aria-label="Close"
          >
            ✕
          </button>
        </div>,
        document.body
      )}
    </div>
  );
}
