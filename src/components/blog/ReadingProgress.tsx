"use client";

import { useEffect, useRef } from "react";

/**
 * Soul-line reading progress: a thin pale line creeping up the left edge
 * with a small glowing head — subtle, no sounds, purely a scroll indicator.
 */
export default function ReadingProgress() {
  const fillRef = useRef<HTMLDivElement | null>(null);
  const headRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    let raf = 0;
    let queued = false;

    const update = () => {
      queued = false;
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      const progress = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      if (fillRef.current) {
        fillRef.current.style.transform = `scaleY(${progress})`;
        fillRef.current.style.opacity = progress > 0.01 ? "1" : "0";
      }
      if (headRef.current) {
        headRef.current.style.transform = `translateY(${progress * window.innerHeight - 6}px)`;
        headRef.current.style.opacity = progress > 0.01 ? "1" : "0";
      }
    };

    const onScroll = () => {
      if (!queued) {
        queued = true;
        raf = requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <div aria-hidden="true" className="reading-rail">
      <div className="rail-track">
        <div ref={fillRef} className="rail-fill" />
        <div ref={headRef} className="rail-head" style={{ top: 0 }} />
      </div>
    </div>
  );
}
