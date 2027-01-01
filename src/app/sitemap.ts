import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { PACKAGES } from "@/data/packages";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = "2027-01-01";
  const staticRoutes = [
    "",
    "/packages",
    "/corporate-bank-leased",
    "/service-policies",
    "/contact",
  ].map((route) => ({
    url: `${siteConfig.url}${route}`,
    lastModified,
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1.0 : 0.85,
  }));

  const deviceRoutes = PACKAGES.map((pkg) => ({
    url: `${siteConfig.url}/devices/${pkg.slug}`,
    lastModified,
    changeFrequency: "weekly" as const,
    priority: pkg.isFlagship ? 0.95 : 0.8,
  }));

  return [...staticRoutes, ...deviceRoutes];
}
