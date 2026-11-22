"use client";

import { useEffect } from "react";
import type { RegionConfig } from "@/lib/types";
import type { PostMeta } from "@/lib/content/blog";
import RegionScene from "@/components/world/RegionScene";
import { getLayout } from "@/components/content/registry";
import { useAudio } from "@/lib/audio/AudioProvider";

/** Client host for one region page: wires ambience and the layer-09 layout. */
export default function RegionPageHost({
  config, isHome = false, latestPosts,
}: {
  config: RegionConfig;
  isHome?: boolean;
  latestPosts?: PostMeta[];
}) {
  const { setAmbience } = useAudio();
  useEffect(() => { setAmbience(config.ambience); }, [config.ambience, setAmbience]);

  const Layout = getLayout(config.layout);
  return (
    <main>
      <RegionScene config={config}>
        <div className="relative z-50 content-layer">
          <Layout config={config} isHome={isHome} extras={{ latestPosts }} />
        </div>
      </RegionScene>
    </main>
  );
}
