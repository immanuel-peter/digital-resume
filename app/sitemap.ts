import type { MetadataRoute } from "next";
import { getSitemapPaths } from "@/lib/blog";
import { SITE_ORIGIN } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return getSitemapPaths().map((path) => ({ url: `${SITE_ORIGIN}${path}` }));
}
