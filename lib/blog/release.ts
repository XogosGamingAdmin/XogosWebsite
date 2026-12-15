/**
 * Scheduled blog releases.
 *
 * A Markdown post can set `releaseAt` in its frontmatter (an ISO time, e.g.
 * "2026-12-16T08:00:00-05:00"). scripts/merge-scraped-posts.js copies it into
 * data/generated-posts.json, and every place that serves posts filters with
 * isReleased(), checked on each request. So a post appears on /blog, at
 * /blog/<slug>, and in the sitemap at its release time with no deploy or
 * cron job. Posts without `releaseAt` are always visible.
 *
 * Release times are set by scripts/schedule-blog-posts.js.
 */

export interface Releasable {
  releaseAt?: string | null;
}

export function isReleased(
  post: Releasable,
  now: number = Date.now()
): boolean {
  if (!post.releaseAt) return true;
  const releaseTime = Date.parse(post.releaseAt);
  // An unparseable date never publishes, so a typo can't release a post early.
  return !Number.isNaN(releaseTime) && releaseTime <= now;
}

export function releasedOnly<T extends Releasable>(
  posts: T[],
  now: number = Date.now()
): T[] {
  return posts.filter((post) => isReleased(post, now));
}
