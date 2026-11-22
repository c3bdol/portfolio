"use client";

import React, {
  createContext, useCallback, useContext, useEffect, useRef, useState,
} from "react";
import { useRouter, usePathname } from "next/navigation";
import gsap from "gsap";
import { REGION_BY_SLUG } from "@/data/regions";
import { useReducedMotion } from "@/lib/hooks";

export type TravelSfx = "fast-travel" | "dream" | "bench" | "journal" | "ui-tick";

interface TravelCtx {
  travel: (href: string, opts?: { sfx?: TravelSfx; origin?: { x: number; y: number } }) => void;
  traveling: boolean;
}

const Ctx = createContext<TravelCtx | null>(null);
export function useTravel(): TravelCtx {
  const v = useContext(Ctx);
  if (!v) throw new Error("useTravel outside TransitionDirector");
  return v;
}

/**
 * Cinematic region transition (adapted from the ABDOL symbiote design): an
 * organic blob expands from the interaction point, covers the screen in the
 * destination region's palette, the route changes behind it, then the blob
 * retracts. Fails safe: reduced motion → immediate navigation; a stuck route
 * → forced push + reveal; Back/Forward always trigger a reveal.
 */
export function TransitionProvider({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const [traveling, setTraveling] = useState(false);
  const blobRef = useRef<HTMLDivElement | null>(null);
  const busyRef = useRef(false);
  const coveredRef = useRef(false);
  // §13: the latest requested destination always wins — mid-transition clicks
  // update this ref and the pending push picks it up when the cover completes
  const pendingHrefRef = useRef<string>("");
  const pointerRef = useRef({ x: 0, y: 0 });
  const reduced = useReducedMotion();

  // remember where the user last interacted — blobs grow from there
  useEffect(() => {
    const onDown = (e: PointerEvent) => { pointerRef.current = { x: e.clientX, y: e.clientY }; };
    window.addEventListener("pointerdown", onDown, { passive: true });
    return () => window.removeEventListener("pointerdown", onDown);
  }, []);

  const reveal = useCallback(() => {
    const blob = blobRef.current;
    if (!blob || !coveredRef.current) {
      busyRef.current = false;
      setTraveling(false);
      return;
    }
    try {
      gsap.to(blob, {
        scale: 0,
        rotate: "-=18",
        duration: 0.6,
        ease: "power3.out",
        onComplete: () => {
          coveredRef.current = false;
          busyRef.current = false;
          setTraveling(false);
        },
      });
    } catch {
      gsap.set(blob, { scale: 0 });
      coveredRef.current = false;
      busyRef.current = false;
      setTraveling(false);
    }
  }, []);

  const travel = useCallback(
    (href: string, opts?: { sfx?: TravelSfx; origin?: { x: number; y: number } }) => {
      if (typeof window === "undefined") return;
      if (busyRef.current || coveredRef.current) {
        // §13: a click during a running transition replaces the pending
        // destination — the cover completion pushes the LATEST one
        pendingHrefRef.current = href;
        return;
      }
      pendingHrefRef.current = href;

      const slug = href.replace(/^\//, "").split(/[?#]/)[0] || "dirtmouth";
      const region = REGION_BY_SLUG[slug];

      if (reduced || !blobRef.current) {
        router.push(href);
        return;
      }

      busyRef.current = true;
      setTraveling(true);

      let covered = false;
      try {
        const x = opts?.origin?.x ?? pointerRef.current.x ?? window.innerWidth / 2;
        const y = opts?.origin?.y ?? pointerRef.current.y ?? window.innerHeight / 2;
        const blob = blobRef.current;
        // tint the blob with the destination region's palette
        const deep = region?.palette.deep ?? "#0b0e12";
        const accent = region?.palette.accent ?? "#8a93a6";
        blob.style.background = `radial-gradient(circle at 50% 38%, ${deep} 0%, #07090d 55%, #030406 100%)`;
        blob.style.boxShadow = `inset 0 0 140px ${accent}22, 0 0 80px rgba(0,0,0,0.92)`;

        gsap.set(blob, { x, y, rotate: 0, scale: 0 });
        coveredRef.current = true;
        covered = true;
        gsap.to(blob, {
          scale: 3,
          rotate: 12,
          duration: 0.55,
          ease: "power3.in",
          onComplete: () => {
            router.push(pendingHrefRef.current);
          },
        });
      } catch {
        // animation failed — navigate immediately and clear state
        if (covered) {
          gsap.set(blobRef.current, { scale: 0 });
          coveredRef.current = false;
        }
        busyRef.current = false;
        setTraveling(false);
        router.push(href);
        return;
      }

      // failsafe: if the route never changes, force navigation and reveal
      window.setTimeout(() => {
        if (busyRef.current) {
          router.push(pendingHrefRef.current);
          window.setTimeout(reveal, 350);
        }
      }, 2400);
    },
    [router, reduced]
  );

  // reveal whenever the pathname changes while covered (also covers Back/Forward)
  useEffect(() => {
    if (coveredRef.current) {
      const t = window.setTimeout(reveal, 90);
      return () => window.clearTimeout(t);
    }
  }, [pathname, reveal]);

  return (
    <Ctx.Provider value={{ travel, traveling }}>
      {children}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[100]">
        <div
          ref={blobRef}
          className="absolute top-0 left-0 will-change-transform"
          style={{
            width: "170vmax",
            height: "170vmax",
            marginLeft: "-85vmax",
            marginTop: "-85vmax",
            borderRadius: "44% 56% 58% 42% / 46% 42% 58% 54%",
            background: "radial-gradient(circle at 50% 38%, #0b0e12 0%, #07090d 55%, #030406 100%)",
            transform: "scale(0)",
          }}
        />
      </div>
    </Ctx.Provider>
  );
}
