"use client";

import { useEffect, useState } from "react";

/**
 * Scroll-to-Top (master refinement §4): a fixed circular arrow button that
 * expands into a "Go to top" pill on hover/focus, appears after ~350px of
 * scrolling, and smooth-scrolls to the top of the current page.
 */
export default function ScrollToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 350);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <button
      type="button"
      aria-label="Go to top"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className={`scroll-to-top ${visible ? "visible" : ""}`}
    >
      <svg
        viewBox="0 0 24 24"
        width="19"
        height="19"
        aria-hidden
        style={{ stroke: "currentColor", fill: "none", strokeWidth: 1.9, flexShrink: 0 }}
      >
        <path d="M12 19V5M5 12l7-7 7 7" />
      </svg>
      <span className="stt-label">Go to top</span>
    </button>
  );
}
