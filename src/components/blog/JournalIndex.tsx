"use client";

import { useEffect, useRef, useState, type PointerEvent } from "react";
import gsap from "gsap";
import CategorySigil, { sigilFor } from "@/components/blog/CategorySigil";
import { useTravel } from "@/components/world/TransitionDirector";
import type { PostMeta } from "@/lib/content/blog";

/**
 * The editorial index (adapted from the ABDOL journal design): hairline-ruled
 * rows, mono meta runs, titles that shift on hover — and the unique
 * Hallownest twist: the hovered row pulls out an original region-sigil
 * archive plate that follows the pointer.
 */
export default function JournalIndex({ posts, numberingFrom = 0 }: { posts: PostMeta[]; numberingFrom?: number }) {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const pullRef = useRef<HTMLDivElement | null>(null);
  const quickRef = useRef<{ x?: (v: number) => void; y?: (v: number) => void }>({});
  const activeRef = useRef<number | null>(null);
  const [active, setActive] = useState<number | null>(null);
  const { travel } = useTravel();

  const fine = useRef(true);
  useEffect(() => {
    fine.current = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const pull = pullRef.current;
    if (!pull || !fine.current) return;
    gsap.set(pull, { xPercent: -50, yPercent: -45, scale: 0.92, rotation: 1.2, opacity: 0 });
    quickRef.current.x = gsap.quickTo(pull, "x", { duration: 0.4, ease: "power3.out" });
    quickRef.current.y = gsap.quickTo(pull, "y", { duration: 0.4, ease: "power3.out" });
    return () => {
      gsap.killTweensOf(pull);
    };
  }, []);

  const showPull = (i: number) => {
    if (activeRef.current === i) return;
    activeRef.current = i;
    setActive(i);
    if (fine.current && pullRef.current) {
      gsap.to(pullRef.current, { opacity: 1, scale: 1, duration: 0.22, ease: "power2.out" });
    }
  };

  const hidePull = () => {
    activeRef.current = null;
    setActive(null);
    if (fine.current && pullRef.current) {
      gsap.to(pullRef.current, { opacity: 0, scale: 0.92, duration: 0.18, ease: "power2.out" });
    }
  };

  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!fine.current) return;
    const wrap = wrapRef.current;
    if (!wrap) return;
    const r = wrap.getBoundingClientRect();
    quickRef.current.x?.(e.clientX - r.left);
    quickRef.current.y?.(e.clientY - r.top);
  };

  return (
    <div ref={wrapRef} className="relative" onPointerMove={onMove} onPointerLeave={hidePull}>
      {posts.map((post, i) => (
        <div key={post.slug} className="border-t border-[color:var(--hairline)] first:border-t-0">
          <a
            href={`/blog/${post.slug}`}
            className="idx-row group grid grid-cols-[auto_1fr_auto] items-baseline gap-x-5 gap-y-2 py-7 sm:grid-cols-[56px_1fr_auto] sm:gap-x-8"
            onClick={(e) => { e.preventDefault(); travel(`/blog/${post.slug}`); }}
            onPointerEnter={() => { showPull(i); }}
          >
            <span className="pt-1.5 font-mono-hk text-[11.5px] max-sm:hidden" style={{ color: "var(--dim)" }} aria-hidden="true">
              {String(numberingFrom + i + 1).padStart(3, "0")}
            </span>
            <span className="min-w-0">
              <span className="font-mono-hk mb-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11.5px] tracking-wider" style={{ color: "var(--dim)" }}>
                <span className="sm:hidden">{String(numberingFrom + i + 1).padStart(3, "0")}</span>
                <span>{post.date}</span>
                <span aria-hidden="true">/</span>
                <span>{post.category.toUpperCase()}</span>
                <span aria-hidden="true">/</span>
                <span>{post.readingTime} MIN</span>
              </span>
              <span className="idx-title block font-display text-2xl font-semibold leading-snug sm:text-[1.7rem]" style={{ color: "var(--bone)" }}>
                {post.title}
              </span>
              <span className="mt-2 block max-w-2xl text-[15px] leading-relaxed" style={{ color: "var(--ash)" }}>
                {post.description}
              </span>
            </span>
            <span className="self-center justify-self-end pt-1">
              <svg className="idx-arrow h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" style={{ color: "var(--dim)" }} aria-hidden="true">
                <path d="M7 17L17 7M8 7h9v9" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
          </a>
        </div>
      ))}
      <div className="border-t border-[color:var(--hairline)]" aria-hidden="true" />

      {/* the pulled-out archive plate — an original sigil per category */}
      <div ref={pullRef} aria-hidden="true" className="pull-out hidden lg:block">
        <div className="pull-plate">
          {active !== null && posts[active] && <CategorySigil category={posts[active].category} />}
          <span className="pull-caption">
            {active !== null && posts[active] ? `ARCHIVE · ${sigilFor(posts[active].category).label}` : ""}
          </span>
        </div>
      </div>
    </div>
  );
}
