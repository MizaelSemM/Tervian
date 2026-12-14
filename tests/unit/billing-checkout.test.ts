import { describe, expect, test } from "vitest";
import { startCheckoutAction } from "@/app/(marketing)/precos/actions";

describe("billing-checkout", () => {
  test("rejeita planId fora da lista", () => {
    const formData = new FormData();
    formData.set("planId", "invalid-plan");
    const result = startCheckoutAction(formData);
    expect(result.ok).toBe(false);
    expect(result.error).toBe("Plano inválido.");
  });

  test("ignora preço e accountId extras, mas billing desligado retorna erro", () => {
    const formData = new FormData();
    formData.set("planId", "starter");
    formData.set("price", "99.99");
    formData.set("accountId", "acc_12345");
    const result = startCheckoutAction(formData);
    // Billing desligado por padrão: retorna erro
    expect(result.ok).toBe(false);
    expect(result.error).toBe("Pagamento ainda não disponível.");
  });

  test("usa o planId válido da lista PLANS, mas billing desligado", () => {
    const formData = new FormData();
    formData.set("planId", "team");
    const result = startCheckoutAction(formData);
    // Billing desligado por padrão: retorna erro
    expect(result.ok).toBe(false);
    expect(result.error).toBe("Pagamento ainda não disponível.");
  });
});
