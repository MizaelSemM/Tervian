import * as Sentry from "@sentry/nextjs";

import { trackEvent } from "@/lib/analytics";
import { sanitizeAnalyticsProps, scrubErrorText } from "@/lib/privacy";
import { getTenantContext } from "@/lib/tenant-context";

/**
 * Reporte de erros (tarefas 013 e 022).
 *
 * Erros capturados explicitamente passam por aqui: a mensagem é mascarada no
 * console/PostHog e o evento vai ao Sentry pelo SDK oficial, que cuida de
 * traces e sourcemaps. Erros não tratados são capturados direto pelo SDK via
 * `instrumentation.ts`; o `beforeSend` compartilhado aplica as mesmas regras.
 *
 * Regras de privacidade:
 * - e-mail e telefone são mascarados na mensagem;
 * - `extra` passa pelo mesmo filtro do analytics (sem nome/telefone/e-mail);
 * - o usuário vai apenas como ID, nunca com nome ou e-mail.
 */

export type ErrorContext = {
  route?: string;
  extra?: Record<string, string | number | boolean | null | undefined>;
};

export async function reportError(error: unknown, context: ErrorContext = {}): Promise<void> {
  try {
    const err = error instanceof Error ? error : new Error(String(error));
    const message = scrubErrorText(err.message || "Erro desconhecido");
    const tenant = getTenantContext();
    // `extra` nunca leva PII: as chaves sensíveis são removidas aqui.
    const extra = sanitizeAnalyticsProps(context.extra ?? {});

    console.error("[error]", message, context.route ?? "", extra);

    // Tarefa 022: o SDK oficial faz o transporte (incluindo traces e sourcemaps).
    // A mensagem e o `extra` já passaram pela higienização da tarefa 013.
    const tags: Record<string, string> = {};
    if (tenant?.accountId) tags.account_id = tenant.accountId;
    if (tenant?.role) tags.role = tenant.role;
    if (context.route) tags.route = context.route;

    Sentry.captureException(err, {
      tags,
      extra,
      ...(tenant?.userId ? { user: { id: tenant.userId } } : {}),
    });

    // Fallback/observabilidade de produto: o erro também aparece no PostHog
    // (quando configurado), já sem PII.
    trackEvent("$exception", { message, route: context.route, ...extra });
  } catch (reportingError) {
    console.error("[error] Falha ao reportar erro:", reportingError);
  }
}
