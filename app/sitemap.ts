import type { MetadataRoute } from "next";
import { SITE } from "@/components/constants/site";
import { FEATURED_PROJECTS } from "@/components/work/projects";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = SITE.url.replace(/\/$/, "");

  const projectEntries: MetadataRoute.Sitemap = FEATURED_PROJECTS.map(
    (project) => ({
      url: `${baseUrl}/work/${project.slug}`,
      changeFrequency: "monthly",
      priority: 0.8,
    })
  );

  return [
    {
      url: `${baseUrl}/`,
      changeFrequency: "monthly",
      priority: 1,
    },
    ...projectEntries,
  ];
}