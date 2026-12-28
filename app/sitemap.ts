import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    "/",
    "/blog",
    "/blog/vision-tower-bench",
    "/blog/late-not-last",
    "/blog/past-the-projector",
  ].map((path) => ({ url: `https://www.ipeter.dev${path}` }));
}
