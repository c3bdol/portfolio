"use client";

import { useEffect } from "react";
import { SECTIONS } from "@/data/destinations";
import { REGION_BY_SLUG } from "@/data/regions";
import { getLayout } from "@/components/content/registry";
import DestinationShell from "@/components/content/DestinationShell";
import { useAudio } from "@/lib/audio/AudioProvider";
import type { PostMeta } from "@/lib/content/blog";

/**
 * A full destination page (§12): renders the homepage section's design via
 * DestinationShell and mounts the region's own content layout beneath it —
 * the content and ambience stay, the presentation matches the section that
 * linked here.
 */
export default function DestinationPage({ sectionId, latestPosts }: { sectionId: string; latestPosts?: PostMeta[] }) {
  const section = SECTIONS.find((s) => s.id === sectionId);
  const slug = section?.href.replace("/", "");
  const region = slug ? REGION_BY_SLUG[slug] : undefined;
  const { setAmbience } = useAudio();

  useEffect(() => {
    if (region) setAmbience(region.ambience);
  }, [region, setAmbience]);

  if (!section || !region) return null;
  const Layout = getLayout(region.layout);

  return (
    <DestinationShell section={section}>
      <Layout config={region} extras={{ latestPosts }} />
    </DestinationShell>
  );
}
