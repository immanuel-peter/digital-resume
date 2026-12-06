import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { resolve } from "node:path";
import test from "node:test";
import { BLOG_POSTS, formatBlogDate, getSitemapPaths } from "../blog.ts";
import { SITE_ORIGIN } from "../site.ts";

test("formatBlogDate formats YYYY-MM without undefined months", () => {
  assert.equal(formatBlogDate("2026-01"), "Jan 2026");
  assert.equal(formatBlogDate("2026-09"), "Sep 2026");
  assert.equal(formatBlogDate("2026-12"), "Dec 2026");
});

test("every blog post has a unique slug, existing route directory, and sitemap path", () => {
  const slugs = BLOG_POSTS.map((post) => post.slug);
  assert.equal(new Set(slugs).size, slugs.length, "Duplicate blog post slugs");

  const paths = new Set(getSitemapPaths());
  assert.ok(paths.has("/"));
  assert.ok(paths.has("/blog"));

  for (const post of BLOG_POSTS) {
    assert.ok(paths.has(`/blog/${post.slug}`), `Sitemap missing /blog/${post.slug}`);
    assert.ok(
      existsSync(resolve(process.cwd(), "app", "blog", post.slug, "page.tsx")),
      `Missing route page for blog slug "${post.slug}"`,
    );
  }
});

test("canonical origin uses the www host without a trailing slash", () => {
  assert.equal(SITE_ORIGIN, "https://www.ipeter.dev");
});
