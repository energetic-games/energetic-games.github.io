import type { MetadataRoute } from "next";
import { GAMES, STUDIO } from "@/data/games";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date("2026-12-25");

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: `${STUDIO.siteUrl}/`,
      lastModified,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${STUDIO.siteUrl}/privacy/`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${STUDIO.siteUrl}/terms/`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.5,
    },
    {
      url: `${STUDIO.siteUrl}/delete-account/`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.5,
    },
  ];

  const gameRoutes: MetadataRoute.Sitemap = GAMES.map((game) => ({
    url: `${STUDIO.siteUrl}/games/${game.slug}/`,
    lastModified,
    changeFrequency: "weekly",
    priority: game.status === "featured" ? 0.95 : 0.85,
  }));

  const privacyRoutes: MetadataRoute.Sitemap = GAMES.map((game) => ({
    url: `${STUDIO.siteUrl}/games/${game.slug}/privacy/`,
    lastModified,
    changeFrequency: "monthly",
    priority: 0.5,
  }));

  return [...staticRoutes, ...gameRoutes, ...privacyRoutes];
}
