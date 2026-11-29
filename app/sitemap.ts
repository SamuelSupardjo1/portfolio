import type { MetadataRoute } from "next";
import { site, projects } from "@/lib/content";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/projects", ...projects.map((p) => `/projects/${p.slug}`)].map((path) => ({ url: `${site.url}${path}` }));
}
