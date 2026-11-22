"use client";

import type { CSSProperties, ReactNode } from "react";

/** Wraps a scene layer; depth 0..1 (0 = static far, 1 = foreground). */
export default function ParallaxLayer({
  depth, z, children, style,
}: {
  depth: number;
  z: number;
  children: ReactNode;
  style?: CSSProperties;
}) {
  return (
    <div
      className="scene-layer para"
      style={{ zIndex: z, "--depth": depth, ...style } as CSSProperties}
    >
      {children}
    </div>
  );
}
