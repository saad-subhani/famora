import type { MetadataRoute } from "next";
import { servicesData } from "@/data/pages";
import { defaultPortfolio } from "@/data/portfolio";

const baseUrl = "https://famora-ruby.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = ["", "/get-started", "/portfolio", "/privacy-policy", "/terms-of-service"].map((path) => ({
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
  const portfolioRoutes = defaultPortfolio.map((project) => ({
    url: `${baseUrl}/portfolio/${project.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [...staticRoutes, ...serviceRoutes, ...portfolioRoutes];
}
