import posthog from "posthog-js";

// Next.js 15.3+ executa este arquivo uma vez no navegador (efeito colateral).
// Sem token, o app segue funcionando e o PostHog simplesmente não inicializa.
// O projeto lê `env` de lib/env.ts no servidor, mas variáveis NEXT_PUBLIC_ no
// cliente precisam ser referenciadas diretamente para o Next inlinar o valor.
const token = process.env.NEXT_PUBLIC_POSTHOG_KEY?.trim();

if (token) {
  posthog.init(token, {
    // Proxy same-origin (rewrites em next.config.ts) para não cair em ad blockers.
    api_host: "/ingest",
    ui_host: process.env.NEXT_PUBLIC_POSTHOG_HOST?.includes("eu.")
      ? "https://eu.posthog.com"
      : "https://us.posthog.com",
    defaults: "2026-08-30",
    capture_exceptions: true,
    debug: process.env.NODE_ENV === "development",
  });
} else if (process.env.NODE_ENV === "development") {
  console.error(
    "NEXT_PUBLIC_POSTHOG_KEY variable required by PostHog is missing or un-configured, this causes events to be silently missed. This error stops appearing once NEXT_PUBLIC_POSTHOG_KEY is configured",
  );
}
