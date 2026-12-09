import type { MetadataRoute } from "next";

import { SITE_URL } from "@/lib/site";

/** Sitemap das páginas públicas (tarefa 023). Área logada e /f/* ficam de fora. */
export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return [
    { url: SITE_URL, lastModified, changeFrequency: "weekly", priority: 1 },
    { url: `${SITE_URL}/precos`, lastModified, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/termos`, lastModified, changeFrequency: "yearly", priority: 0.3 },
    { url: `${SITE_URL}/privacidade`, lastModified, changeFrequency: "yearly", priority: 0.3 },
  ];
}
