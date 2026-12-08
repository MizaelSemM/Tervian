import type { Instrumentation } from "next";

/**
 * Logs para o PostHog: só o logger dedicado (`lib/posthog-logger.ts`) é exportado.
 * Não espera entrega; o flush acontece apenas no desligamento do processo.
 */
export async function register() {
  if (process.env.NEXT_RUNTIME !== "nodejs") return;

  const { logToPostHog, registerPostHogLogShutdown } = await import("./lib/posthog-logger");
  registerPostHogLogShutdown();
  logToPostHog("info", "server_started", { node_env: process.env.NODE_ENV ?? "development" });
}

/**
 * Observabilidade de erros de servidor (tarefa 013).
 *
 * O hook `onRequestError` do Next captura erros de RSC, Route Handlers,
 * Server Actions e proxy. Reportamos para o Sentry (quando `SENTRY_DSN` está
 * configurado) via `reportError()`, que mascara e-mail/telefone e remove PII
 * do contexto antes de sair da aplicação.
 */
export const onRequestError: Instrumentation.onRequestError = async (error, request, context) => {
  // O AsyncLocalStorage do tenant e o fetch de saída são do runtime Node.
  if (process.env.NEXT_RUNTIME !== "nodejs") return;

  const { reportError } = await import("./lib/observability");

  await reportError(error, {
    route: request.path,
    extra: {
      method: request.method,
      route_type: context.routeType,
      route_path: context.routePath,
    },
  });
};
