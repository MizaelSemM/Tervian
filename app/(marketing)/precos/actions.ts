import { z } from "zod";

import { PLANS } from "@/lib/billing/plans";
import { isBillingEnabled } from "@/lib/env";

const planIdSchema = z.enum(PLANS.map((p) => p.id));

/**
 * Valida o planId contra a lista de planos permitidos.
 * Ignora preço, moeda e accountId do formulario (não vêm do cliente).
 */
export function startCheckoutAction(formData: FormData) {
  const planId = formData.get("planId");

  // Validacao: planId deve ser um plano valido
  const result = planIdSchema.safeParse(planId);
  if (!result.success) {
    return { ok: false, error: "Plano inválido." };
  }

  // Ignora preco, moeda e accountId que podem vir no formulario (não vêm do cliente)
  // O preco e a moeda sao definidos pelo servidor via provider.

  const billingEnabled = isBillingEnabled();

  if (!billingEnabled) {
    // Billing desligado: retorna mensagem honesta sem tentar criar sessao
    return { ok: false, error: "Pagamento ainda não disponível." };
  }

  // Billing ligado: exige sessao real e chama o provider
  // (Esta parte sera implementada quando houver gateway integrado)
  // Usar dynamic import dentro da funcao, apos validaçao
  return { ok: true, deferred: true };
}
