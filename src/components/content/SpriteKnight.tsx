"use client";

import { useReducedMotion } from "@/lib/hooks";

/**
 * The Knight — owner-modified creative pose (modboss/kinght.jpg, background
 * removed) as a static ground-standing figure. The reacting state lifts and
 * brightens the figure (used by the mask interaction).
 */
export default function SpriteKnight({
  className = "",
  style,
  reacting = false,
  alt = "The Knight",
}: {
  className?: string;
  style?: React.CSSProperties;
  reacting?: boolean;
  alt?: string;
}) {
  const reduced = useReducedMotion();
  return (
    <img
      src="/assets/knight/knight-mod.webp"
      alt={alt}
      className={`hero-knight ${className}`}
      data-reacting={reacting && !reduced ? "true" : "false"}
      decoding="async"
      style={style}
    />
  );
}
