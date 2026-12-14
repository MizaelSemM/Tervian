import { AppError } from "@/server/errors";

export interface BillingProvider {
  createCheckoutSession({
    accountId,
    planId,
    successUrl,
    cancelUrl,
  }: {
    accountId: string;
    planId: string;
    successUrl: string;
    cancelUrl: string;
  }): Promise<{ sessionId: string; url: string }>;

  createPortalSession({
    accountId,
    returnUrl,
  }: {
    accountId: string;
    returnUrl: string;
  }): Promise<{ url: string }>;

  handleWebhook({
    rawBody,
    signature,
  }: {
    rawBody: string;
    signature: string;
  }): Promise<{ verified: true; event: unknown }>;

  getProviderName(): string;
}

/**
 * Provider que lança erro quando billing está desabilitado.
 * Mantém a regra de camadas: lib/ não importa server/.
 * A implementação real fica em server/billing/; este módulo apenas expõe o tipo
 * e o Noop (fallback seguro).
 */
export class NoopBillingProvider {
  async createCheckoutSession(_: {
    accountId: string;
    planId: string;
    successUrl: string;
    cancelUrl: string;
  }): Promise<{ sessionId: string; url: string }> {
    throw new AppError("BILLING_DISABLED", "Pagamento ainda não disponível.");
  }

  async createPortalSession(_: { accountId: string; returnUrl: string }): Promise<{ url: string }> {
    throw new AppError("BILLING_DISABLED", "Pagamento ainda não disponível.");
  }

  async handleWebhook(_: {
    rawBody: string;
    signature: string;
  }): Promise<{ verified: true; event: unknown }> {
    throw new AppError("BILLING_DISABLED", "Pagamento ainda não disponível.");
  }

  getProviderName(): string {
    return "NoopBillingProvider";
  }
}

/**
 * Interface de types para o provider.
 * A implementação concreta (com gateway de pagamento) fica em server/billing/.
 * Este módulo exporta apenas types e o Noop.
 */
export interface BillingProviderInterface {
  createCheckoutSession: typeof NoopBillingProvider.prototype.createCheckoutSession;
  createPortalSession: typeof NoopBillingProvider.prototype.createPortalSession;
  handleWebhook: typeof NoopBillingProvider.prototype.handleWebhook;
  getProviderName: typeof NoopBillingProvider.prototype.getProviderName;
}

/** Tipo de retorno do webhook, quando verificado. */
export type WebhookResult = {
  verified: true;
  event: unknown;
};

/** Erros do módulo de billing. */
export enum BillingErrorCode {
  BILLING_DISABLED = "BILLING_DISABLED",
  INVALID_PLAN = "INVALID_PLAN",
  WEBHOOK_SIGNATURE_INVALID = "WEBHOOK_SIGNATURE_INVALID",
}

/** Mensagem amigável para cada código de erro. */
export const BillingErrorMessages: Record<BillingErrorCode, string> = {
  [BillingErrorCode.BILLING_DISABLED]: "Pagamento ainda não disponível.",
  [BillingErrorCode.INVALID_PLAN]: "Plano inválido.",
  [BillingErrorCode.WEBHOOK_SIGNATURE_INVALID]: "Assinatura do webhook inválida.",
};

/**
 * Returns the billing provider instance.
 * Em produção, retornaria um provider real (stripe, pgsale, etc.).
 * Neste setup, sempre retorna o Noop para manter a landing ○ Static.
 */
export function getBillingProvider(): NoopBillingProvider {
  return new NoopBillingProvider();
}
