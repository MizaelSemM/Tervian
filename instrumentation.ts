import * as Sentry from "@sentry/nextjs";

/**
 * Observabilidade de servidor (tarefas 013/022 + PostHog).
 *
 * Registra o SDK do Sentry nos runtimes Node e Edge e usa o `captureRequestError`
 * para erros de RSC, Route Handlers, Server Actions e proxy. No runtime Node,
 * também inicializa o logger OTLP do PostHog — apenas `logToPostHog()` emite,
 * `console.*` continua fora da exportação.
 */
export async function register() {
  if (process.env.NEXT_RUNTIME === "nodejs") {
    await import("./sentry.server.config");

    const { logToPostHog, registerPostHogLogShutdown } = await import("./lib/posthog-logger");
    registerPostHogLogShutdown();
    logToPostHog("info", "server_started", { node_env: process.env.NODE_ENV ?? "development" });
  }

  if (process.env.NEXT_RUNTIME === "edge") {
    await import("./sentry.edge.config");
  }
}

export const onRequestError: typeof Sentry.captureRequestError = Sentry.captureRequestError;
