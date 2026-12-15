import { MetadataRoute } from "next";
import generatedPosts from "@/data/generated-posts.json";
import { releasedOnly } from "@/lib/blog/release";
import { SITE_URL } from "@/lib/seo";

// Rebuild hourly so scheduled blog posts join the sitemap soon after release.
export const revalidate = 3600;

type Frequency = MetadataRoute.Sitemap[number]["changeFrequency"];

const PAGES: [path: string, changeFrequency: Frequency, priority: number][] = [
  ["", "weekly", 1],
  ["/xogos-gaming", "weekly", 0.9],
  ["/games", "weekly", 0.9],
  ["/blog", "daily", 0.9],
  ["/scholarships", "monthly", 0.8],
  ["/parent-guide", "monthly", 0.8],
  ["/about", "monthly", 0.8],
  ["/classes", "monthly", 0.7],
  ["/incentives", "monthly", 0.7],
  ["/student-protection", "monthly", 0.7],
  ["/educational-philosophy", "monthly", 0.7],
  ["/events", "weekly", 0.7],
  ["/faq", "monthly", 0.7],
  ["/forum", "daily", 0.6],
  ["/docs", "monthly", 0.6],
  ["/whitepaper", "monthly", 0.6],
  ["/audits", "monthly", 0.6],
  ["/contact", "yearly", 0.6],
  ["/rss", "monthly", 0.4],
  ["/privacy", "yearly", 0.3],
  ["/terms", "yearly", 0.3],
];

interface SitemapPost {
  id: string;
  publishedAt: string;
  releaseAt?: string;
}

function postDate(post: SitemapPost): Date | undefined {
  const time = Date.parse(post.releaseAt || post.publishedAt);
  return Number.isNaN(time) ? undefined : new Date(time);
}

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const pages = PAGES.map(([path, changeFrequency, priority]) => ({
    url: `${SITE_URL}${path}`,
    lastModified: now,
    changeFrequency,
    priority,
  }));

  // Only posts that are out; scheduled posts appear after their release time.
  const posts = releasedOnly(generatedPosts as SitemapPost[]).map((post) => ({
    url: `${SITE_URL}/blog/${post.id}`,
    lastModified: postDate(post),
    changeFrequency: "yearly" as const,
    priority: 0.5,
  }));

  return [...pages, ...posts];
}
