import type { MetadataRoute } from "next";
import { site } from "@/data/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: new URL("/", site.domain).toString(),
      lastModified: new Date("2026-12-20"),
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: new URL("/discord/", site.domain).toString(),
      lastModified: new Date("2026-12-20"),
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: new URL("/terms/", site.domain).toString(),
      lastModified: new Date("2026-12-20"),
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: new URL("/privacy/", site.domain).toString(),
      lastModified: new Date("2026-12-20"),
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ];
}
