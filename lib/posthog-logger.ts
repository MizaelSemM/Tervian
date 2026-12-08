import { SeverityNumber, type AnyValueMap, type Logger } from "@opentelemetry/api-logs";
import { OTLPLogExporter } from "@opentelemetry/exporter-logs-otlp-http";
import { resourceFromAttributes } from "@opentelemetry/resources";
import { BatchLogRecordProcessor, LoggerProvider } from "@opentelemetry/sdk-logs";

/**
 * Logs do servidor para o PostHog (OpenTelemetry/OTLP).
 *
 * Logger DEDICADO: só sai daqui o que for emitido por `logToPostHog()`. Os
 * `console.*` e demais logs do app NÃO são exportados. Para enviar também os
 * logs existentes, basta chamar `logToPostHog()` neles (ou ligar o
 * `LoggerProvider` abaixo ao logger que o app já usa).
 *
 * REGRAS: nunca logar segredos, corpo de requisição, PII (nome, e-mail,
 * telefone) nem conteúdo de contatos — só nomes de ação, tipos e contagens.
 *
 * Sem `NEXT_PUBLIC_POSTHOG_KEY`/`NEXT_PUBLIC_POSTHOG_HOST` vira no-op (com aviso
 * fora de produção) e nunca derruba o app. A entrega é em segundo plano
 * (batch); só há flush no desligamento do processo.
 */

type LogState = { provider: LoggerProvider; logger: Logger } | null;

// Cache em `globalThis`: o bundle do instrumentation e o das rotas podem carregar
// este módulo separadamente, e não queremos dois exportadores no mesmo processo.
const globalForLogs = globalThis as typeof globalThis & {
  __posthogLogState?: LogState;
  __posthogLogInitialized?: boolean;
};

function getState(): LogState {
  if (globalForLogs.__posthogLogInitialized) return globalForLogs.__posthogLogState ?? null;
  globalForLogs.__posthogLogInitialized = true;

  const token = process.env.NEXT_PUBLIC_POSTHOG_KEY;
  const host = process.env.NEXT_PUBLIC_POSTHOG_HOST;
  const missing = [!token && "NEXT_PUBLIC_POSTHOG_KEY", !host && "NEXT_PUBLIC_POSTHOG_HOST"].filter(
    Boolean,
  ) as string[];

  if (missing.length > 0) {
    if (process.env.NODE_ENV !== "production") {
      for (const name of missing) {
        console.warn(
          `${name} variable required by PostHog is missing or un-configured, this causes events to be silently missed. This error stops appearing once ${name} is configured`,
        );
      }
    }
    globalForLogs.__posthogLogState = null;
    return null;
  }

  try {
    const provider = new LoggerProvider({
      resource: resourceFromAttributes({
        "service.name": "tervian",
        "deployment.environment": process.env.NODE_ENV ?? "development",
      }),
      processors: [
        new BatchLogRecordProcessor({
          exporter: new OTLPLogExporter({
            url: `${host!.replace(/\/$/, "")}/i/v1/logs`,
            headers: {
              Authorization: `Bearer ${token}`,
              "Content-Type": "application/json",
            },
          }),
        }),
      ],
    });
    // Logger tirado do provider que construímos (não do `logs` global, que pode
    // ficar no-op se as versões do OpenTelemetry divergirem).
    globalForLogs.__posthogLogState = { provider, logger: provider.getLogger("tervian-server") };
  } catch (error) {
    console.error("[posthog-logs] Falha ao iniciar exportação de logs:", error);
    globalForLogs.__posthogLogState = null;
  }
  return globalForLogs.__posthogLogState ?? null;
}

type Level = "info" | "warn" | "error";

const SEVERITY: Record<Level, SeverityNumber> = {
  info: SeverityNumber.INFO,
  warn: SeverityNumber.WARN,
  error: SeverityNumber.ERROR,
};

/** Emite uma linha de log para o PostHog. Não espera entrega e nunca lança. */
export function logToPostHog(level: Level, body: string, attributes: AnyValueMap = {}): void {
  try {
    getState()?.logger.emit({
      body,
      severityNumber: SEVERITY[level],
      severityText: level.toUpperCase(),
      attributes,
    });
  } catch {
    // Log nunca pode afetar o fluxo de negócio.
  }
}

/** Envia o que ainda está em buffer antes do processo encerrar (com limite de tempo). */
export async function flushPostHogLogs(timeoutMs = 2000): Promise<void> {
  const state = globalForLogs.__posthogLogState;
  if (!state) return;
  try {
    await Promise.race([
      state.provider.shutdown(),
      new Promise<void>((resolve) => setTimeout(resolve, timeoutMs)),
    ]);
  } catch {
    // Melhor esforço.
  }
}

/** Registra o flush no desligamento do processo (SIGTERM/SIGINT). Idempotente. */
export function registerPostHogLogShutdown(): void {
  const flag = globalForLogs as { __posthogLogShutdownRegistered?: boolean };
  if (flag.__posthogLogShutdownRegistered || !getState()) return;
  flag.__posthogLogShutdownRegistered = true;

  for (const signal of ["SIGTERM", "SIGINT"] as const) {
    process.once(signal, () => {
      void flushPostHogLogs().finally(() => {
        // Se mais ninguém trata o sinal, encerramos nós mesmos.
        if (process.listenerCount(signal) === 0) process.exit(0);
      });
    });
  }
}
