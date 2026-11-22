"use client";

import dynamic from "next/dynamic";
import type { ComponentType } from "react";
import type { RegionConfig } from "@/lib/types";
import type { PostMeta } from "@/lib/content/blog";

export type LayoutProps = {
  config: RegionConfig;
  isHome?: boolean;
  extras?: { latestPosts?: PostMeta[] };
};

const loading = () => null;

const REGISTRY: Record<string, ComponentType<LayoutProps>> = {
  dirtmouth: dynamic(() => import("@/components/content/DirtmouthLayout"), { ssr: false, loading }),
  "pipes-flow": dynamic(() => import("@/components/content/PipesFlowLayout"), { ssr: false, loading }),
  "dark-panels": dynamic(() => import("@/components/content/DarkPanelsLayout"), { ssr: false, loading }),
  "case-study": dynamic(() => import("@/components/content/CaseStudyLayout"), { ssr: false, loading }),
  "arena-archive": dynamic(() => import("@/components/content/ArenaArchiveLayout"), { ssr: false, loading }),
  "relic-gallery": dynamic(() => import("@/components/content/RelicGalleryLayout"), { ssr: false, loading }),
  "evidence-collection": dynamic(() => import("@/components/content/EvidenceCollectionLayout"), { ssr: false, loading }),
  "external-profiles": dynamic(() => import("@/components/content/ExternalProfilesLayout"), { ssr: false, loading }),
  "vertical-path": dynamic(() => import("@/components/content/VerticalPathLayout"), { ssr: false, loading }),
  "journal-archive": dynamic(() => import("@/components/content/JournalArchiveLayout"), { ssr: false, loading }),
  "layered-editorial": dynamic(() => import("@/components/content/LayeredEditorialLayout"), { ssr: false, loading }),
  "floating-orbs": dynamic(() => import("@/components/content/FloatingOrbsLayout"), { ssr: false, loading }),
  "mushroom-gallery": dynamic(() => import("@/components/content/MushroomGalleryLayout"), { ssr: false, loading }),
  "monument-garden": dynamic(() => import("@/components/content/MonumentGardenLayout"), { ssr: false, loading }),
  "minimal-deep": dynamic(() => import("@/components/content/MinimalDeepLayout"), { ssr: false, loading }),
  "wide-contact": dynamic(() => import("@/components/content/WideContactLayout"), { ssr: false, loading }),
  honeycomb: dynamic(() => import("@/components/content/HoneycombLayout"), { ssr: false, loading }),
  "crystal-cluster": dynamic(() => import("@/components/content/CrystalClusterLayout"), { ssr: false, loading }),
  memorial: dynamic(() => import("@/components/content/MemorialLayout"), { ssr: false, loading }),
  "tall-columns": dynamic(() => import("@/components/content/TallColumnsLayout"), { ssr: false, loading }),
};

export function getLayout(key: string): ComponentType<LayoutProps> {
  return REGISTRY[key] ?? loading;
}
