"use client";

import { useEffect, useState } from "react";
import type { TocItem } from "@/lib/content/blog";

/** Sticky scroll-spy table of contents — rendered only for long articles, lg+. */
export default function ArticleTOC({ items }: { items: TocItem[] }) {
  const [activeId, setActiveId] = useState<string | null>(items[0]?.id ?? null);

  useEffect(() => {
    const headings = items
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => el !== null);
    if (headings.length === 0) return;

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActiveId(entry.target.id);
        }
      },
      { rootMargin: "-15% 0px -70% 0px", threshold: 0 },
    );
    headings.forEach((h) => io.observe(h));
    return () => io.disconnect();
  }, [items]);

  return (
    <nav aria-label="Table of contents" className="max-h-[70vh] overflow-y-auto pr-2">
      <p className="mb-3 font-mono-hk text-[11.5px] tracking-widest" style={{ color: "var(--dim)" }}>ON THIS PAGE</p>
      <ul className="space-y-1.5 border-l" style={{ borderColor: "var(--hairline)" }}>
        {items.map((item) => (
          <li key={item.id}>
            <a
              href={`#${item.id}`}
              aria-current={activeId === item.id ? "true" : undefined}
              className="-ml-px block border-l-2 py-1 text-[13px] leading-snug transition-colors"
              style={{
                paddingLeft: item.level === 3 ? 24 : 12,
                borderColor: activeId === item.id ? "var(--soul)" : "transparent",
                color: activeId === item.id ? "var(--bone)" : "var(--dim)",
              }}
            >
              {item.text}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
