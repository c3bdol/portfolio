import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { unified } from "unified";
import remarkParse from "remark-parse";
import remarkGfm from "remark-gfm";
import remarkRehype from "remark-rehype";
import rehypeSlug from "rehype-slug";
import rehypeHighlight from "rehype-highlight";
import rehypeStringify from "rehype-stringify";

const CONTENT_DIR = path.join(process.cwd(), "content", "blog");

export interface PostMeta {
  slug: string;
  title: string;
  description: string;
  category: string;
  date: string;
  readingTime: number;
  tags: string[];
}

export interface TocItem {
  id: string;
  text: string;
  level: 2 | 3;
}

export interface Post extends PostMeta {
  html: string;
  toc: TocItem[];
}

function readingTimeOf(text: string): number {
  return Math.max(1, Math.round(text.split(/\s+/).length / 220));
}

/** Extract h2/h3 headings (rehype-slug adds the ids) into TOC items. */
function extractToc(html: string): TocItem[] {
  const items: TocItem[] = [];
  const re = /<h([23]) id="([^"]+)"[^>]*>([\s\S]*?)<\/h\1>/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(html)) !== null) {
    items.push({
      level: Number(m[1]) as 2 | 3,
      id: m[2],
      text: m[3].replace(/<[^>]+>/g, "").trim(),
    });
  }
  return items;
}

export function getAllPosts(): PostMeta[] {
  if (!fs.existsSync(CONTENT_DIR)) return [];
  const posts: PostMeta[] = [];
  for (const file of fs.readdirSync(CONTENT_DIR).filter((f) => f.endsWith(".mdx"))) {
    const raw = fs.readFileSync(path.join(CONTENT_DIR, file), "utf8");
    const { data, content } = matter(raw);
    if (data.published === false) continue;
    posts.push({
      slug: data.slug ?? file.replace(/\.mdx$/, ""),
      title: data.title ?? "Untitled",
      description: data.description ?? "",
      category: data.category ?? "Journal",
      date: data.publishedAt ?? "",
      readingTime: data.readingTime ?? readingTimeOf(content),
      tags: data.tags ?? [],
    });
  }
  return posts.sort((a, b) => (a.date < b.date ? 1 : -1));
}

export function getLatest(n: number): PostMeta[] {
  return getAllPosts().slice(0, n);
}

export function getPost(slug: string): Post | null {
  const file = path.join(CONTENT_DIR, `${slug}.mdx`);
  if (!fs.existsSync(file)) return null;
  const raw = fs.readFileSync(file, "utf8");
  const { data, content } = matter(raw);
  const result = unified()
    .use(remarkParse)
    .use(remarkGfm)
    .use(remarkRehype, { allowDangerousHtml: false })
    .use(rehypeSlug)
    .use(rehypeHighlight)
    .use(rehypeStringify)
    .processSync(content);
  return {
    slug: data.slug ?? slug,
    title: data.title ?? "Untitled",
    description: data.description ?? "",
    category: data.category ?? "Journal",
    date: data.publishedAt ?? "",
    readingTime: data.readingTime ?? readingTimeOf(content),
    tags: data.tags ?? [],
    html: String(result),
    toc: extractToc(String(result)),
  };
}
