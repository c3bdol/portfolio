"use client";

import { useEffect } from "react";

/**
 * Adds a copy button to every code block inside the article body
 * (event-delegated; one listener, no per-block state).
 */
export default function CopyCodeButtons() {
  useEffect(() => {
    const root = document.querySelector(".article-prose");
    if (!root) return;

    const ICON =
      '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="9" y="9" width="11" height="11" rx="1.5"/><path d="M5 15V5.5A1.5 1.5 0 016.5 4H15"/></svg>';

    for (const pre of Array.from(root.querySelectorAll("pre"))) {
      if (pre.querySelector(".code-copy-btn")) continue;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "code-copy-btn";
      btn.setAttribute("aria-label", "Copy code");
      btn.innerHTML = `${ICON}<span>copy</span>`;
      btn.addEventListener("click", () => {
        const code = pre.querySelector("code")?.textContent ?? pre.textContent ?? "";
        const write = navigator.clipboard?.writeText(code);
        const label = btn.querySelector("span");
        if (label) label.textContent = "copied";
        if (write) {
          write.then(() => {
            window.setTimeout(() => { if (label) label.textContent = "copy"; }, 1600);
          }).catch(() => {
            window.setTimeout(() => { if (label) label.textContent = "copy"; }, 1600);
          });
        } else {
          window.setTimeout(() => { if (label) label.textContent = "copy"; }, 1600);
        }
      });
      pre.appendChild(btn);
    }
  }, []);

  return null;
}
