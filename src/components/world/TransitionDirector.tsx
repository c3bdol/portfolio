"use client";

import React, {
  createContext, useCallback, useContext, useEffect, useRef, useState,
} from "react";
import { useRouter, usePathname } from "next/navigation";
import { REGION_BY_SLUG } from "@/data/regions";
import { useReducedMotion } from "@/lib/hooks";

export type TravelSfx = "fast-travel" | "dream" | "bench" | "journal" | "ui-tick";

interface TravelCtx {
  travel: (href: string, opts?: { sfx?: TravelSfx; origin?: { x: number; y: number } }) => void;
  traveling: boolean;
}

const ROUTE_LABELS: Record<string, string> = {
  blog: "Journal",
  projects: "Projects",
};

const Ctx = createContext<TravelCtx | null>(null);
export function useTravel(): TravelCtx {
  const v = useContext(Ctx);
  if (!v) throw new Error("useTravel outside TransitionDirector");
  return v;
}

interface VeilState {
  phase: "idle" | "mount" | "entering" | "leaving";
  title: string;
  deep: string;
  accent: string;
}

/**
 * Lightweight, GPU-composited Hallownest region transition:
 * A tinted Void veil + region crest sigil fades in via opacity/transform only
 * while Next.js switches routes in parallel, then lifts cleanly as the new
 * region settles. Zero layout thrash, zero oversized rasterized layers.
 */
export function TransitionProvider({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const reduced = useReducedMotion();

  const [veil, setVeil] = useState<VeilState>({
    phase: "idle",
    title: "",
    deep: "#0b0e12",
    accent: "#8a93a6",
  });

  const busyRef = useRef(false);
  const timerRef = useRef<number | null>(null);
  const failsafeRef = useRef<number | null>(null);

  const clearTimers = useCallback(() => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    if (failsafeRef.current !== null) {
      window.clearTimeout(failsafeRef.current);
      failsafeRef.current = null;
    }
  }, []);

  const reveal = useCallback(() => {
    clearTimers();
    setVeil((prev) => (prev.phase === "idle" ? prev : { ...prev, phase: "leaving" }));
    timerRef.current = window.setTimeout(() => {
      busyRef.current = false;
      setVeil((prev) => ({ ...prev, phase: "idle" }));
    }, 260);
  }, [clearTimers]);

  const travel = useCallback(
    (href: string) => {
      if (typeof window === "undefined") return;

      const cleanHref = href.split(/[?#]/)[0] || "/";
      const cleanPath = (pathname || "/").replace(/\/$/, "") || "/";
      const targetPath = cleanHref.replace(/\/$/, "") || "/";

      if (targetPath === cleanPath) {
        router.push(href);
        return;
      }

      if (reduced) {
        router.push(href);
        return;
      }

      const slug = targetPath.replace(/^\//, "").split("/")[0] || "dirtmouth";
      const region = REGION_BY_SLUG[slug];
      const title = region?.name ?? ROUTE_LABELS[slug] ?? "Hallownest";
      const deep = region?.palette.deep ?? "#0b0e12";
      const accent = region?.palette.accent ?? "#c9a86a";

      clearTimers();
      busyRef.current = true;
      setVeil({ phase: "mount", title, deep, accent });
      requestAnimationFrame(() => {
        setVeil((prev) => (prev.phase === "mount" ? { ...prev, phase: "entering" } : prev));
      });

      // Navigate immediately in parallel so prefetched/new chunks swap without delay
      router.push(href);

      // Failsafe in case pathname doesn't change (e.g. aborted or same route)
      failsafeRef.current = window.setTimeout(() => {
        if (busyRef.current) reveal();
      }, 1100);
    },
    [pathname, router, reduced, clearTimers, reveal]
  );

  // Lift the veil as soon as the destination route mounts
  useEffect(() => {
    if (!busyRef.current) return;
    const t = window.setTimeout(reveal, 90);
    return () => window.clearTimeout(t);
  }, [pathname, reveal]);

  useEffect(() => clearTimers, [clearTimers]);

  const visible = veil.phase !== "idle";
  const active = veil.phase === "entering";

  return (
    <Ctx.Provider value={{ travel, traveling: visible }}>
      {children}
      {visible && (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-[100] grid place-items-center"
          style={{
            opacity: active ? 1 : 0,
            transition: active
              ? "opacity 170ms cubic-bezier(0.22, 1, 0.36, 1)"
              : "opacity 250ms cubic-bezier(0.4, 0, 0.2, 1)",
            background: `radial-gradient(ellipse at 50% 45%, ${veil.deep}f2 0%, #06080cf7 78%)`,
            willChange: "opacity",
          }}
        >
          <div
            className="flex flex-col items-center gap-3 select-none"
            style={{
              opacity: active ? 1 : 0,
              transform: active ? "translate3d(0, 0, 0) scale(1)" : "translate3d(0, -6px, 0) scale(0.96)",
              transition: "opacity 200ms ease-out, transform 240ms cubic-bezier(0.22, 1, 0.36, 1)",
              willChange: "transform, opacity",
            }}
          >
            {/* Hallownest diamond crest sigil */}
            <svg width="42" height="42" viewBox="0 0 48 48" fill="none" aria-hidden="true">
              <path
                d="M24 4L36 24L24 44L12 24Z"
                stroke={veil.accent}
                strokeWidth="1.4"
                strokeOpacity="0.85"
              />
              <path
                d="M24 12L30.5 24L24 36L17.5 24Z"
                stroke="#e8e4d8"
                strokeWidth="1"
                strokeOpacity="0.5"
              />
              <circle cx="24" cy="24" r="2.2" fill={veil.accent} />
            </svg>

            <div className="flex items-center gap-3">
              <span
                className="block h-px w-8"
                style={{ background: `linear-gradient(90deg, transparent, ${veil.accent})` }}
              />
              <span
                className="font-display text-sm tracking-[0.26em] uppercase"
                style={{ color: "#e8e4d8" }}
              >
                {veil.title}
              </span>
              <span
                className="block h-px w-8"
                style={{ background: `linear-gradient(90deg, ${veil.accent}, transparent)` }}
              />
            </div>
          </div>
        </div>
      )}
    </Ctx.Provider>
  );
}
