import * as Sentry from "@sentry/nextjs";

/**
 * Observabilidade de servidor (tarefas 013 e 022).
 *
 * Registra o SDK oficial nos runtimes Node e Edge e usa o `captureRequestError`
 * do próprio SDK para erros de RSC, Route Handlers, Server Actions e proxy.
 * Os pontos que já chamavam `reportError()` continuam usando a higienização da
 * tarefa 013, agora com o SDK como transporte.
 */
export async function register() {
  if (process.env.NEXT_RUNTIME === "nodejs") {
    await import("./sentry.server.config");
  }

  if (process.env.NEXT_RUNTIME === "edge") {
    await import("./sentry.edge.config");
  }
}

export const onRequestError: typeof Sentry.captureRequestError = Sentry.captureRequestError;
