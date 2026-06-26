import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://laxraniailabs.in/privacy-policy",
      lastModified: new Date("2026-06-27"),
      changeFrequency: "yearly",
      priority: 1
    }
  ];
}
