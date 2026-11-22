import type { Metadata } from "next";
import JournalExplorer from "@/components/blog/JournalExplorer";
import DestinationShell from "@/components/content/DestinationShell";
import { SECTIONS } from "@/data/destinations";
import { getAllPosts } from "@/lib/content/blog";

export const metadata: Metadata = {
  title: "Technical Blog",
  description: "Technical articles on web security, API security and tooling — the Journal archive.",
};

export default function BlogIndex() {
  const posts = getAllPosts();
  const categories = [...new Set(posts.map((p) => p.category))];

  const section = SECTIONS.find((s) => s.id === "journal")!;
  return (
    <DestinationShell section={section}>
      <div className="hk-container pt-2 pb-28">
        <JournalExplorer posts={posts} categories={categories} />
      </div>
    </DestinationShell>
  );
}
