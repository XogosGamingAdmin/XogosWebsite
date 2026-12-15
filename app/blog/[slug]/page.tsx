import { Metadata } from "next";
import { notFound } from "next/navigation";
import generatedPosts from "@/data/generated-posts.json";
import { isReleased } from "@/lib/blog/release";
import BlogPostClient from "./BlogPostClient";

interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  author: {
    name: string;
    avatar: string;
    role: string;
  };
  category: string;
  publishedAt: string;
  readTime: string;
  imageUrl: string;
  featured?: boolean;
  releaseAt?: string;
}

const staticPosts = generatedPosts as BlogPost[];

const SITE_URL = "https://xogosgaming.com";

// Render on every request: scheduled posts must appear at their release time
// (see lib/blog/release.ts), not when the page was first cached.
export const dynamic = "force-dynamic";

function absoluteUrl(url: string): string {
  return url.startsWith("http") ? url : `${SITE_URL}${url}`;
}

function toIsoDate(post: BlogPost): string | undefined {
  const time = Date.parse(post.releaseAt || post.publishedAt);
  return Number.isNaN(time) ? undefined : new Date(time).toISOString();
}

// Fetch post from database
async function getDbPost(id: string): Promise<BlogPost | null> {
  try {
    const { query } = await import("@/lib/database");
    const result = await query(
      `SELECT id, title, excerpt, content, author_name, author_avatar, author_role,
              category, published_at, read_time, image_url, featured
       FROM blog_posts
       WHERE id = $1`,
      [id]
    );
    if (result.rows.length === 0) return null;
    const row = result.rows[0] as {
      id: string;
      title: string;
      excerpt: string;
      content: string;
      author_name: string;
      author_avatar: string;
      author_role: string;
      category: string;
      published_at: string;
      read_time: string;
      image_url: string;
      featured: boolean;
    };
    return {
      id: row.id,
      title: row.title,
      excerpt: row.excerpt,
      content: row.content,
      author: {
        name: row.author_name,
        avatar: row.author_avatar,
        role: row.author_role,
      },
      category: row.category,
      publishedAt: row.published_at,
      readTime: row.read_time,
      imageUrl: row.image_url,
      featured: row.featured,
    };
  } catch (error) {
    console.error("Error fetching DB post:", error);
    return null;
  }
}

// Get post by slug (checks DB first, then static posts)
async function getPost(slug: string): Promise<BlogPost | null> {
  // First check database
  const dbPost = await getDbPost(slug);
  if (dbPost) return dbPost;

  // Fall back to static posts, hiding scheduled posts until they are released
  const post = staticPosts.find((p) => p.id === slug);
  return post && isReleased(post) ? post : null;
}

// Generate metadata for the blog post (enables OG images for link previews)
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPost(slug);

  if (!post) {
    return {
      title: "Article Not Found | Xogos Blog",
      description: "The requested article could not be found.",
    };
  }

  // Convert relative image URLs to absolute URLs for OG
  const imageUrl = absoluteUrl(post.imageUrl);

  return {
    title: { absolute: `${post.title} | Xogos Blog` },
    description: post.excerpt,
    alternates: { canonical: `/blog/${slug}` },
    authors: [{ name: post.author.name }],
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: "article",
      url: `${SITE_URL}/blog/${slug}`,
      publishedTime: toIsoDate(post),
      authors: [post.author.name],
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 630,
          alt: post.title,
        },
      ],
      siteName: "Xogos Gaming",
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.excerpt,
      images: [imageUrl],
    },
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getPost(slug);

  // A scheduled post that isn't out yet is a real 404, not an empty page.
  if (!post && staticPosts.some((p) => p.id === slug)) notFound();

  const structuredData = post && {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    image: absoluteUrl(post.imageUrl),
    datePublished: toIsoDate(post),
    author: { "@type": "Person", name: post.author.name },
    publisher: {
      "@type": "Organization",
      name: "Xogos Gaming, Inc.",
      logo: { "@type": "ImageObject", url: `${SITE_URL}/images/XogosLogo.png` },
    },
    mainEntityOfPage: `${SITE_URL}/blog/${slug}`,
    articleSection: post.category,
  };

  return (
    <>
      {structuredData && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
          }}
        />
      )}
      <BlogPostClient slug={slug} initialPost={post} />
    </>
  );
}
