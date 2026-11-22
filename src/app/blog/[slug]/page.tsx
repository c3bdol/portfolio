import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ArticleTOC from "@/components/blog/ArticleTOC";
import CopyCodeButtons from "@/components/blog/CopyCodeButtons";
import ReadingProgress from "@/components/blog/ReadingProgress";
import BackLink from "@/components/blog/BackLink";
import { getAllPosts, getPost } from "@/lib/content/blog";

export function generateStaticParams() {
  return getAllPosts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  return { title: post.title, description: post.description };
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const showToc = post.toc.length >= 2;

  return (
    <main className="min-h-dvh pt-24 pb-28" style={{ background: "var(--ink)" }}>
      <ReadingProgress />
      <div className="hk-container">
        <nav aria-label="Location">
          <p className="landing-eyebrow">03 · The Forgotten Crossroads — archive wing</p>
        </nav>
        <header className="max-w-3xl mt-3">
          <h1 className="region-title">{post.title}</h1>
          <p className="landing-sub mt-4 text-[17px]">{post.description}</p>
          <div className="font-mono-hk mt-5 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11.5px] tracking-wider" style={{ color: "var(--dim)" }}>
            <span>{post.date}</span>
            <span aria-hidden="true">/</span>
            <span>{post.readingTime} MIN READ</span>
            {post.tags.map((t) => (
              <span key={t} className="border px-2 py-0.5" style={{ borderColor: "var(--hairline)" }}>
                {t}
              </span>
            ))}
          </div>
          <div className="hk-rule my-8" />
        </header>

        <div className={showToc ? "grid gap-12 lg:grid-cols-[minmax(0,1fr)_240px]" : ""}>
          <article className="article-prose" style={{ maxWidth: "72ch" }} dangerouslySetInnerHTML={{ __html: post.html }} />
          {showToc && (
            <aside className="hidden lg:block">
              <div className="sticky top-28">
                <ArticleTOC items={post.toc} />
              </div>
            </aside>
          )}
        </div>

        <div className="hk-rule my-10 max-w-3xl" />
        <div className="flex flex-wrap items-center gap-6">
          <BackLink />
          <p className="text-[12px]" style={{ color: "var(--dim)" }}>
            Unofficial fan work inspired by Hollow Knight (Team Cherry) — all art, audio &amp; text original.
          </p>
        </div>
      </div>
      <CopyCodeButtons />
    </main>
  );
}
