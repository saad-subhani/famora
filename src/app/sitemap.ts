import type { MetadataRoute } from "next";
import { servicesData } from "@/data/pages";

const baseUrl = "https://famora-ruby.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = ["", "/get-started", "/privacy-policy", "/terms-of-service"].map((path) => ({
    url: `${baseUrl}${path}`,
    lastModified: new Date(),
    changeFrequency: path ? ("monthly" as const) : ("weekly" as const),
    priority: path ? 0.8 : 1,
  }));
  const serviceRoutes = Object.keys(servicesData).map((slug) => ({
    url: `${baseUrl}/services/${slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  return [...staticRoutes, ...serviceRoutes];
}
