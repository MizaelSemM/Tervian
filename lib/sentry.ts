import type { ErrorEvent } from "@sentry/nextjs";

import { sanitizeAnalyticsProps, scrubErrorText } from "./privacy";

/**
 * Higiene de dados dos eventos do SDK (tarefa 022).
 *
 * A tarefa 013 define que e-mail/telefone são mascarados em mensagens de erro e
 * que `extra`/`tags` não levam PII. O `beforeSend` aplica as mesmas regras a
 * TUDO que o SDK captura automaticamente (erros não tratados, React, rotas),
 * não só ao `reportError()` explícito.
 */
export function sanitizeSentryEvent(event: ErrorEvent): ErrorEvent {
  if (event.message) {
    event.message = scrubErrorText(event.message);
  }

  for (const exception of event.exception?.values ?? []) {
    if (exception.value) {
      exception.value = scrubErrorText(exception.value);
    }
  }

  if (event.extra) {
    event.extra = sanitizeAnalyticsProps(
      event.extra as Record<string, string | number | boolean | null | undefined>,
    );
  }

  if (event.tags) {
    event.tags = sanitizeAnalyticsProps(
      event.tags as Record<string, string | number | boolean | null | undefined>,
    );
  }

  // O usuário vai apenas como ID — nunca nome/e-mail (regra da tarefa 013).
  if (event.user) {
    const id = event.user.id;
    event.user = id === undefined || id === null || id === "" ? {} : { id };
  }

  return event;
}

/** 100% em dev para poder ver o teste; 10% em produção (ajustar com o tráfego). */
export function sentryTracesSampleRate(): number {
  return process.env.NODE_ENV === "development" ? 1.0 : 0.1;
}

/**
 * Coleta automática mínima: o SDK não deve anexar IP, cookies, bodies de
 * request/response, query params, dados de banco nem variáveis locais.
 */
export const sentryDataCollection = {
  userInfo: false,
  cookies: false,
  httpBodies: [],
  urlQueryParams: false,
  databaseQueryData: false,
  stackFrameVariables: false,
};
