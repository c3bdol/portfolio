"use client";

import { createPortal } from "react-dom";
import { useRef, useState } from "react";
import type { InteractableConfig } from "@/lib/types";

export function HotspotIcon({ kind }: { kind: InteractableConfig["icon"] }) {
  const paths: Record<string, React.ReactNode> = {
    bench: <><path d="M3 10h10M4 10v3M12 10v3M3 8h10" /></>,
    sign: <><path d="M8 3v10M4 5h8l2 1.5L12 8H4z" /></>,
    map: <><path d="M3 4l4-1.5L11 4l4-1.5V12l-4 1.5L7 12l-4 1.5zM7 4v8M11 4v8" /></>,
    relic: <><path d="M6 3h5v3a4 4 0 01-5 0zM8.5 9v3M6 13h5" /></>,
    plant: <><path d="M8.5 13V7M8.5 7C8.5 4 6 3 4 3c0 3 2 4 4.5 4zM8.5 8c0-2.5 2-4 4.5-4 0 3-2 4.5-4.5 4.5" /></>,
    orb: <><circle cx="8.5" cy="8" r="4.5" /><circle cx="7" cy="6.5" r="1.2" /></>,
    crystal: <><path d="M8.5 2.5l4 5-4 6.5-4-6.5z" /><path d="M8.5 2.5v11" /></>,
    pipe: <><path d="M2 6h9v4H6v4" /><path d="M2 8h6" /></>,
    web: <><path d="M8.5 2v12M2 8h13M4 3.5l9 9M13 3.5l-9 9" /><circle cx="8.5" cy="8" r="2.4" /></>,
    statue: <><path d="M8.5 3a2 2 0 100 4 2 2 0 000-4zM8.5 7v4M6 13h5" /></>,
    tent: <><path d="M2.5 13L8.5 4l6 9zM6.5 13l2-4 2 4" /></>,
    well: <><path d="M4 7v6h9V7M4 7l4.5-3L13 7M8.5 4v9" /></>,
    archive: <><path d="M4 3h9v10H4zM6 3v10M8 6h3M8 8.5h3" /></>,
    grub: <><path d="M4 11c0-3.5 2.5-6 5-6 2 0 3.5 1.5 3.5 3.5S11 12 9.5 12 7 11 7 10" /><circle cx="11.5" cy="6.5" r=".6" /></>,
    stone: <><path d="M3 12l2.5-6 3-3 4.5 3.5L14 12zM6 6.5l3 5.5" /></>,
    egg: <><path d="M8.5 3c2.8 0 4.5 3.5 4.5 6a4.5 4.5 0 01-9 0c0-2.5 1.7-6 4.5-6z" /></>,
    hive: <><path d="M8.5 2.5l5 3v5l-5 3-5-3v-5zM8.5 8v6M3.5 5.5l5 2.5 5-2.5" /></>,
    cage: <><path d="M4 13V7a4.5 4.5 0 019 0v6M4 10h9M4 7.5h9M4 13h9" /></>,
  };
  return <svg viewBox="0 0 17 17" aria-hidden>{paths[kind]}</svg>;
}

/** Layer 05/08 — environmental object that opens an info panel (portal, above content). */
export default function Interactable({
  config, open, onOpen, glow,
}: {
  config: InteractableConfig;
  open: boolean;
  onOpen: (id: string | null) => void;
  glow?: boolean;
}) {
  const btnRef = useRef<HTMLButtonElement>(null);
  const [rect, setRect] = useState<{ left: number; top: number } | null>(null);

  const toggle = () => {
    const el = btnRef.current;
    if (el) {
      const r = el.getBoundingClientRect();
      const width = Math.min(380, window.innerWidth - 48);
      let left = r.right + 14;
      if (left + width > window.innerWidth - 12) left = Math.max(12, r.left - width - 14);
      const top = Math.max(12, Math.min(r.top - 40, window.innerHeight - 220));
      setRect({ left, top });
    }
    onOpen(open ? null : config.id);
  };

  return (
    <div className="hotspot" style={{ left: `${config.x}%`, top: `${config.y}%` }}>
      <button
        ref={btnRef}
        className={`hotspot-ring ${glow ? "hotspot-glow" : ""}`}
        onClick={toggle}
        aria-expanded={open}
        aria-label={config.label}
      >
        <HotspotIcon kind={config.icon} />
      </button>
      <span className="hotspot-label">{config.label}</span>
      {open && rect && createPortal(
        <div className="hk-panel hk-frame" style={{ left: rect.left, top: rect.top }} role="dialog" aria-label={config.title}>
          <h3>{config.title}</h3>
          <p>{config.body}</p>
          {config.link && (
            <a href={config.link.href} className="underline decoration-dotted underline-offset-4 text-[13px] tracking-wide" style={{ color: "var(--soul)" }}>
              {config.link.label} ↗
            </a>
          )}
          <button
            className="absolute top-2 right-3 text-xs"
            style={{ color: "var(--dim)" }}
            onClick={() => onOpen(null)}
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
