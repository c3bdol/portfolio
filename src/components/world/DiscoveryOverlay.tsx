"use client";

import { useEffect, useState } from "react";
import type { RegionConfig } from "@/lib/types";
import { useAudio } from "@/lib/audio/AudioProvider";
import { useReducedMotion } from "@/lib/hooks";

const KEY = "hw-visited-regions";

/**
 * Region discovery (Part 9.4): first visit shows the region title card
 * with an original one-line introduction and a soft chime.
 */
export default function DiscoveryOverlay({ region }: { region: RegionConfig }) {
  const [visited, setVisited] = useState<string[] | null>(null);
  const [show, setShow] = useState(false);
  const { playSfx } = useAudio();
  const reduced = useReducedMotion();

  useEffect(() => {
    let list: string[] = [];
    try {
      list = JSON.parse(window.localStorage.getItem(KEY) ?? "[]");
    } catch { /* ignore */ }
    const first = !list.includes(region.slug);
    setVisited(list);
    if (first) setShow(true);
  }, [region.slug]);

  useEffect(() => {
    if (!show) return;
    playSfx("discovery", { priority: true });
    const on = () => dismiss();
    window.addEventListener("keydown", on);
    const t = window.setTimeout(dismiss, 7000);
    return () => {
      window.removeEventListener("keydown", on);
      window.clearTimeout(t);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [show]);

  const dismiss = () => {
    setShow(false);
    setVisited((v) => {
      const list = v ?? [];
      if (!list.includes(region.slug)) {
        const next = [...list, region.slug];
        try { window.localStorage.setItem(KEY, JSON.stringify(next)); } catch { /* ignore */ }
        return next;
      }
      return list;
    });
  };

  if (!show || visited === null) return null;

  return (
    <div className="discovery-card" onClick={dismiss} role="button" aria-label={`Discovered ${region.name} — click to continue`}>
      <div className="text-center px-8">
        <div className="region-eyebrow mb-4" style={{ color: region.palette.accent }}>
          {region.number} · {region.purpose}
        </div>
        <h2>{region.name}</h2>
        <div className="hk-rule my-6 w-56 mx-auto" />
        <p className="prose-hk max-w-md mx-auto">{region.intro}</p>
        <p className="mt-8 text-[11px] tracking-[0.3em] uppercase" style={{ color: "var(--dim)" }}>
          {reduced ? "click to continue" : "click anywhere to continue"}
        </p>
      </div>
    </div>
  );
}
