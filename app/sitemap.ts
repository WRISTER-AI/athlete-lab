import type { MetadataRoute } from "next";
import { programPages } from "./lib/program-pages";
import { siteUrl } from "./lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", "/schedule", ...programPages.map(({ slug }) => `/programs/${slug}`)].map((path) => ({ url: `${siteUrl}${path}` }));
}
