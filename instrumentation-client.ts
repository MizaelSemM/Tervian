import * as Sentry from "@sentry/nextjs";

import { sanitizeSentryEvent, sentryDataCollection, sentryTracesSampleRate } from "./lib/sentry";

/**
 * SDK de browser (tarefa 022). Precisa ser inicializado antes da hidratação —
 * por isso o arquivo é o `instrumentation-client.ts` da raiz, não um módulo
 * importado por um componente.
 *
 * `NEXT_PUBLIC_SENTRY_DSN` é lido diretamente de `process.env` porque o Next
 * substitui variáveis públicas no bundle em tempo de build; passar por
 * `lib/env` (que valida DATABASE_URL, segredos etc.) quebraria o cliente.
 */
const dsn = process.env.NEXT_PUBLIC_SENTRY_DSN;

if (dsn) {
  Sentry.init({
    dsn,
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

export const onRouterTransitionStart = Sentry.captureRouterTransitionStart;
