import type { MetadataRoute } from "next";
import { site, projects, experience } from "@/lib/content";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/projects", ...projects.map((p) => `/projects/${p.slug}`), ...experience.map((e) => `/experience/${e.slug}`)].map((path) => ({ url: `${site.url}${path}` }));
}
