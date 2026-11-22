"use client";

import dynamic from "next/dynamic";
import type { ComponentType } from "react";
import type { Palette } from "@/lib/types";

export type SceneProps = { palette: Palette };

const loading = () => (
  <div className="scene-layer" style={{ zIndex: 5 }}>
    <svg className="scene-svg" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice" aria-hidden>
      <defs>
        <linearGradient id="fbg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#3a4656" stopOpacity="0.35" />
          <stop offset="1" stopColor="#1a2230" />
        </linearGradient>
      </defs>
      <rect width="1600" height="900" fill="url(#fbg)" />
      <rect width="1600" height="900" fill="#1a2230" opacity="0.55" />
    </svg>
  </div>
);

const REGISTRY: Record<string, ComponentType<SceneProps>> = {
  dirtmouth: dynamic(() => import("@/components/scenes/DirtmouthScene"), { ssr: false, loading }),
  "royal-waterways": dynamic(() => import("@/components/scenes/RoyalWaterwaysScene"), { ssr: false, loading }),
  deepnest: dynamic(() => import("@/components/scenes/DeepnestScene"), { ssr: false, loading }),
  "ancient-basin": dynamic(() => import("@/components/scenes/AncientBasinScene"), { ssr: false, loading }),
  "colosseum-of-fools": dynamic(() => import("@/components/scenes/ColosseumScene"), { ssr: false, loading }),
  "white-palace": dynamic(() => import("@/components/scenes/WhitePalaceScene"), { ssr: false, loading }),
  godhome: dynamic(() => import("@/components/scenes/GodhomeScene"), { ssr: false, loading }),
  "howling-cliffs": dynamic(() => import("@/components/scenes/HowlingCliffsScene"), { ssr: false, loading }),
  "kings-pass": dynamic(() => import("@/components/scenes/KingsPassScene"), { ssr: false, loading }),
  "forgotten-crossroads": dynamic(() => import("@/components/scenes/ForgottenCrossroadsScene"), { ssr: false, loading }),
  greenpath: dynamic(() => import("@/components/scenes/GreenpathScene"), { ssr: false, loading }),
  "fog-canyon": dynamic(() => import("@/components/scenes/FogCanyonScene"), { ssr: false, loading }),
  "fungal-wastes": dynamic(() => import("@/components/scenes/FungalWastesScene"), { ssr: false, loading }),
  "queens-gardens": dynamic(() => import("@/components/scenes/QueensGardensScene"), { ssr: false, loading }),
  "the-abyss": dynamic(() => import("@/components/scenes/TheAbyssScene"), { ssr: false, loading }),
  "kingdoms-edge": dynamic(() => import("@/components/scenes/KingdomsEdgeScene"), { ssr: false, loading }),
  "the-hive": dynamic(() => import("@/components/scenes/TheHiveScene"), { ssr: false, loading }),
  "crystal-peak": dynamic(() => import("@/components/scenes/CrystalPeakScene"), { ssr: false, loading }),
  "resting-grounds": dynamic(() => import("@/components/scenes/RestingGroundsScene"), { ssr: false, loading }),
  "city-of-tears": dynamic(() => import("@/components/scenes/CityOfTearsScene"), { ssr: false, loading }),
};

export function getScene(key: string): ComponentType<SceneProps> {
  return REGISTRY[key] ?? loading;
}
