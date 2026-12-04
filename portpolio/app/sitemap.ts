import type { MetadataRoute } from "next";
import { experienceCases, projects, siteUrl } from "@/lib/content";

/** Build-time snapshot of "now", cached so the sitemap prerenders stably. */
async function lastModified(): Promise<string> {
  "use cache";
  return new Date().toISOString();
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const lastmod = await lastModified();

  return [
    {
      url: siteUrl("/"),
      lastModified: lastmod,
      changeFrequency: "monthly",
      priority: 1,
    },
    ...projects.map((project) => ({
      url: siteUrl(`/projects/${project.slug}`),
      lastModified: lastmod,
      changeFrequency: "yearly" as const,
      priority: 0.7,
    })),
    ...experienceCases.map((c) => ({
      url: siteUrl(`/experience/${c.slug}`),
      lastModified: lastmod,
      changeFrequency: "yearly" as const,
      priority: 0.6,
    })),
  ];
}
