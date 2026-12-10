import type { MetadataRoute } from "next";

import { SITE_URL } from "@/lib/site";

/** Robots da landing (tarefa 023). Só páginas públicas podem ser rastreadas. */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: ["/", "/precos", "/termos", "/privacidade"],
      disallow: [
        "/hoje",
        "/negocios",
        "/contatos",
        "/painel",
        "/equipe",
        "/configuracoes",
        "/convite/",
        "/login",
        "/cadastro",
        "/esqueci-senha",
        "/redefinir-senha",
        "/f/",
        "/api/",
        "/ingest/",
      ],
    },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
