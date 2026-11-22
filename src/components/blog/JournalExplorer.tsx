"use client";

import { useMemo, useState } from "react";
import JournalIndex from "@/components/blog/JournalIndex";
import { useAudio } from "@/lib/audio/AudioProvider";
import type { PostMeta } from "@/lib/content/blog";

const PAGE_SIZE = 6;

/** Discovery layer for the archive: search, category filtering, load more. */
export default function JournalExplorer({ posts, categories }: { posts: PostMeta[]; categories: string[] }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<string | null>(null);
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const { playSfx } = useAudio();

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return posts.filter((p) => {
      if (category && p.category !== category) return false;
      if (!q) return true;
      return (
        p.title.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.tags.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [posts, query, category]);

  const visible = filtered.slice(0, visibleCount);
  const hasMore = filtered.length > visibleCount;

  const pickCategory = (c: string | null) => {
    setCategory(c);
    setVisibleCount(PAGE_SIZE);
    playSfx("ui-tick");
  };

  return (
    <div>
      <div className="mt-12 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
        <div className="relative w-full max-w-md">
          <svg className="pointer-events-none absolute left-0 top-1/2 h-4 w-4 -translate-y-1/2" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" style={{ color: "var(--dim)" }} aria-hidden="true">
            <circle cx="11" cy="11" r="6.5" /><path d="M16 16l5 5" strokeLinecap="round" />
          </svg>
          <input
            type="search"
            value={query}
            onChange={(e) => { setQuery(e.target.value); setVisibleCount(PAGE_SIZE); }}
            placeholder="Search the archive…"
            aria-label="Search articles by title, description, or tag"
            className="w-full border-b py-2.5 pl-7 pr-8 text-sm bg-transparent focus:outline-none"
            style={{ borderColor: "var(--hairline-strong)", color: "var(--bone)" }}
          />
          {query ? (
            <button
              type="button"
              onClick={() => { setQuery(""); setVisibleCount(PAGE_SIZE); playSfx("ui-tick"); }}
              aria-label="Clear search"
              className="absolute right-0 top-1/2 -translate-y-1/2 text-sm transition-colors"
              style={{ color: "var(--dim)" }}
            >
              ✕
            </button>
          ) : null}
        </div>

        <div className="flex flex-wrap items-center gap-x-5 gap-y-2" role="group" aria-label="Filter by category">
          <button
            type="button"
            onClick={() => pickCategory(null)}
            aria-pressed={category === null}
            className="border-b pb-1 font-mono-hk text-[11.5px] tracking-widest transition-colors"
            style={{
              borderColor: category === null ? "var(--soul)" : "transparent",
              color: category === null ? "var(--bone)" : "var(--dim)",
            }}
          >
            ALL
          </button>
          {categories.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => pickCategory(c)}
              aria-pressed={category === c}
              className="border-b pb-1 font-mono-hk text-[11.5px] tracking-widest transition-colors"
              style={{
                borderColor: category === c ? "var(--soul)" : "transparent",
                color: category === c ? "var(--bone)" : "var(--dim)",
              }}
            >
              {c.toUpperCase()}
            </button>
          ))}
        </div>
      </div>

      {posts.length === 0 ? (
        <div className="mt-12 border-t py-12 text-center" style={{ borderColor: "var(--hairline)" }}>
          <p className="font-mono-hk text-sm tracking-widest" style={{ color: "var(--ash)" }}>THE ARCHIVE IS EMPTY.</p>
          <p className="mx-auto mt-3 max-w-sm text-sm leading-relaxed" style={{ color: "var(--dim)" }}>
            No published articles yet. When the first field note goes live, it will appear here automatically.
          </p>
        </div>
      ) : visible.length === 0 ? (
        <div className="mt-12 border-t py-12 text-center" style={{ borderColor: "var(--hairline)" }}>
          <p className="font-mono-hk text-sm tracking-widest" style={{ color: "var(--ash)" }}>NO TRACES MATCH.</p>
          <p className="mx-auto mt-3 max-w-sm text-sm leading-relaxed" style={{ color: "var(--dim)" }}>
            Nothing found for “{query}”{category ? ` in ${category}` : ""}. Try a different keyword or clear the filter.
          </p>
        </div>
      ) : (
        <>
          <div className="mt-12">
            <JournalIndex posts={visible} />
          </div>

          <div className="mt-10 flex flex-col items-center gap-3">
            {hasMore ? (
              <button
                onClick={() => setVisibleCount((c) => c + PAGE_SIZE)}
                className="hk-frame px-6 py-3 font-display text-[12px] tracking-[0.18em] hover:bg-white/5 transition-colors"
                style={{ color: "var(--bone)" }}
              >
                LOAD MORE ({filtered.length - visibleCount} REMAINING)
              </button>
            ) : (
              <p className="font-mono-hk text-[11.5px] tracking-widest" style={{ color: "var(--dim)" }}>
                — END OF ARCHIVE · {filtered.length} {filtered.length === 1 ? "ENTRY" : "ENTRIES"} —
              </p>
            )}
          </div>
        </>
      )}
    </div>
  );
}
