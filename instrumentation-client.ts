import * as Sentry from "@sentry/nextjs";

import { sanitizeSentryEvent, sentryDataCollection, sentryTracesSampleRate } from "./lib/sentry";

/**
 * Observabilidade de browser (tarefa 022 + PostHog).
 *
 * Precisa rodar antes da hidratação — por isso é o `instrumentation-client.ts`
 * da raiz. `NEXT_PUBLIC_*` é lido diretamente de `process.env` para o Next
 * inlinar o valor no bundle; passar por `lib/env` traria validação de banco e
 * segredos para o cliente.
 */

// Sentry: o DSN ausente desliga o SDK sem quebrar o app.
const sentryDsn = process.env.NEXT_PUBLIC_SENTRY_DSN;

if (sentryDsn) {
  Sentry.init({
    dsn: sentryDsn,
    tracesSampleRate: sentryTracesSampleRate(),
    integrations: [
      Sentry.replayIntegration({
        // O CRM exibe nomes, telefones e notas: mascarar texto e mídia evita
        // que um replay vire dado pessoal fora do controle da aplicação.
        maskAllText: true,
        blockAllMedia: true,
      }),
    ],
    replaysSessionSampleRate: 0.1,
    replaysOnErrorSampleRate: 1.0,
    dataCollection: sentryDataCollection,
    beforeSend: sanitizeSentryEvent,
  });
}

// PostHog: proxy same-origin (rewrites em next.config.ts) contra ad blockers.
// A landing é estática e não precisa do SDK no browser (os eventos de marketing
// saem por `trackEvent` no servidor), então o módulo só é carregado sob demanda
// fora das rotas públicas. Isso tira ~200 KiB do critical path do LCP mobile.
const MARKETING_PATHS = ["/", "/precos", "/termos", "/privacidade"];
const pathname = typeof window === "undefined" ? "" : window.location.pathname;
const isMarketing = MARKETING_PATHS.includes(pathname) || pathname.startsWith("/f/");

const posthogToken = process.env.NEXT_PUBLIC_POSTHOG_KEY?.trim();

if (posthogToken && !isMarketing) {
  void import("posthog-js").then(({ default: posthog }) => {
    posthog.init(posthogToken, {
      api_host: "/ingest",
      ui_host: process.env.NEXT_PUBLIC_POSTHOG_HOST?.includes("eu.")
        ? "https://eu.posthog.com"
        : "https://us.posthog.com",
      defaults: "2026-08-30",
      capture_exceptions: true,
      debug: process.env.NODE_ENV === "development",
    });
  });
} else if (!posthogToken && !isMarketing && process.env.NODE_ENV === "development") {
  console.error(
    "NEXT_PUBLIC_POSTHOG_KEY variable required by PostHog is missing or un-configured, this causes events to be silently missed. This error stops appearing once NEXT_PUBLIC_POSTHOG_KEY is configured",
  );
}

export const onRouterTransitionStart = Sentry.captureRouterTransitionStart;
