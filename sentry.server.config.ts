import * as Sentry from "@sentry/nextjs";

import { sanitizeSentryEvent, sentryDataCollection, sentryTracesSampleRate } from "./lib/sentry";

/** SDK do runtime Node (tarefa 022), carregado por `instrumentation.ts`. */
const dsn = process.env.SENTRY_DSN;

if (dsn) {
  Sentry.init({
    dsn,
    tracesSampleRate: sentryTracesSampleRate(),
    dataCollection: sentryDataCollection,
    beforeSend: sanitizeSentryEvent,
  });
}
