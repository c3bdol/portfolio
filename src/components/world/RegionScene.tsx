"use client";

import React, { useState } from "react";
import type { RegionConfig } from "@/lib/types";
import ParticleField from "@/components/world/ParticleField";
import Interactable from "@/components/world/Interactable";
import DiscoveryOverlay from "@/components/world/DiscoveryOverlay";
import { getScene } from "@/components/scenes/registry";
import { getBossComponent } from "@/components/bosses/registry";
import { useAudio } from "@/lib/audio/AudioProvider";
import { useReducedMotion, useFinePointer, usePointerNorm } from "@/lib/hooks";

/**
 * Assembles layers 01–08 for one region. Layer 09 (content) arrives as children.
 * The scene component owns layers 01–03 + 07 with parallax depths.
 */
export default function RegionScene({
  config, children,
}: {
  config: RegionConfig;
  children: React.ReactNode;
}) {
  const [openId, setOpenId] = useState<string | null>(null);
  const { playSfx } = useAudio();
  const reduced = useReducedMotion();
  const fine = useFinePointer();
  usePointerNorm(!reduced && fine);

  const Scene = getScene(config.scene);
  const Boss = getBossComponent(config.bossId);

  return (
    <>
      {/* visual scene — below the content layer */}
      <div
        className="scene-stage"
        style={{ "--region-accent": config.palette.accent } as React.CSSProperties}
      >
        <Scene palette={config.palette} />
        <ParticleField emitters={config.particles} />
        {/* bottom vignette (part of layer 07) */}
        <div
          className="scene-layer"
          style={{
            zIndex: 45,
            pointerEvents: "none",
            background: "linear-gradient(180deg, rgba(4,6,10,0.35) 0%, transparent 22%, transparent 72%, rgba(4,6,10,0.75) 100%)",
          }}
          aria-hidden
        />
      </div>

      {/* interactive scene objects — above the content layer so they stay usable */}
      <div className="scene-interactive" style={{ "--region-accent": config.palette.accent } as React.CSSProperties}>
        {config.interactables.map((it) => (
          <Interactable
            key={it.id}
            config={it}
            open={openId === it.id}
            onOpen={(id) => {
              setOpenId(id);
              if (id) playSfx((it.sfx ?? "ui-tick") as Parameters<typeof playSfx>[0], { priority: false });
            }}
            glow={it.icon === "orb" || it.icon === "crystal" || it.icon === "hive" || it.icon === "egg"}
          />
        ))}
      </div>

      {children}
      <DiscoveryOverlay region={config} />
    </>
  );
}

// local import to avoid circular registry dependency
import { BOSSES } from "@/data/bosses";
function getBossScene(id: string) {
  return BOSSES[id];
}
