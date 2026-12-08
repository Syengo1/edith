// src/app/sitemap.ts
import type { MetadataRoute } from "next";
import { foundationRepository } from "@/lib/repositories";

const SITE_URL = "https://edithnyenzefoundation.org";
const STATIC_LAST_MODIFIED = "2026-01-15";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [programs, articles] = await Promise.all([
    foundationRepository.getPrograms(),
    foundationRepository.getNewsArticles(),
  ]);

  const staticRoutes: MetadataRoute.Sitemap = [
    "",
    "/about",
    "/programs",
    "/impact",
    "/news",
    "/donate",
    "/contact",
  ].map((path) => ({
    url: `${SITE_URL}${path}`,
    lastModified: STATIC_LAST_MODIFIED,
    changeFrequency: path === "" || path === "/news" ? "weekly" : "monthly",
    priority: path === "" ? 1 : path === "/donate" ? 0.9 : 0.8,
  }));

  const programRoutes: MetadataRoute.Sitemap = programs.map((program) => ({
    url: `${SITE_URL}/programs/${program.slug}`,
    lastModified: program.updatedAt,
    changeFrequency: "monthly",
    priority: program.category === "flagship-project" ? 0.9 : 0.75,
  }));

  const newsRoutes: MetadataRoute.Sitemap = articles.map((article) => ({
    url: `${SITE_URL}/news/${article.slug}`,
    lastModified: article.publishedAt,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  return [...staticRoutes, ...programRoutes, ...newsRoutes];
}