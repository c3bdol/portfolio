import type { Metadata } from "next";
import { notFound } from "next/navigation";
import RegionPageHost from "@/components/RegionPageHost";
import DestinationPage from "@/components/content/DestinationPage";
import { REGIONS, REGION_BY_SLUG } from "@/data/regions";
import { SECTIONS } from "@/data/destinations";

/* homepage sections whose full destination carries the section design (§12) */
/* removed pages (master update §7): Research */
const REMOVED_SLUGS = new Set(["city-of-tears"]);

const DEST_SECTIONS: Record<string, string> = {
  greenpath: "about",
  "crystal-peak": "skills",
  "ancient-basin": "forensiq",
  "kingdoms-edge": "contact",
};
import { getLatest } from "@/lib/content/blog";

export function generateStaticParams() {
  return REGIONS.filter((r) => r.slug !== "dirtmouth" && !REMOVED_SLUGS.has(r.slug)).map((r) => ({ slug: r.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const region = REGION_BY_SLUG[slug];
  if (!region) return {};
  const dest = DEST_SECTIONS[slug] ? SECTIONS.find((s) => s.id === DEST_SECTIONS[slug]) : undefined;
  if (dest?.pageTitle) {
    return { title: dest.pageTitle, description: region.intro };
  }
  return {
    title: region.purpose,
    description: region.intro,
  };
}

export default async function RegionPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const region = REGION_BY_SLUG[slug];
  if (!region || slug === "dirtmouth" || REMOVED_SLUGS.has(slug)) notFound();
  const latestPosts = getLatest(3);
  const destId = DEST_SECTIONS[slug];
  if (destId) return <DestinationPage sectionId={destId} latestPosts={latestPosts} />;
  return <RegionPageHost config={region} latestPosts={latestPosts} />;
}
