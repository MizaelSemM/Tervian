import { describe, expect, it } from "vitest";

import { posthogIdentityProps } from "@/lib/analytics-identity";

/**
 * Regressão de LGPD (tarefa 013): o `identify` do PostHog no browser não passa
 * pelo `sanitizeAnalyticsProps`, então o contrato tem que barrar PII na origem.
 */

describe("identidade do PostHog (sem PII)", () => {
  it("envia só papel e conta", () => {
    const props = posthogIdentityProps({ role: "SELLER", accountId: "conta-1" });

    expect(props).toEqual({ role: "SELLER", account_id: "conta-1" });
  });

  it("ignora nome, e-mail e telefone mesmo que alguém tente passá-los", () => {
    // Objeto vindo de fora do contrato: o TypeScript aceita propriedades extras
    // em variáveis, mas a função só devolve os dois campos permitidos.
    const userWithPII = {
      role: "ADMIN",
      accountId: null,
      name: "Ana Souza",
      email: "ana@loja.com",
      phone: "11999990000",
    };

    const props = posthogIdentityProps(userWithPII);

    expect(props).toEqual({ role: "ADMIN", account_id: null });
    expect(Object.keys(props)).not.toContain("name");
    expect(Object.keys(props)).not.toContain("email");
    expect(Object.keys(props)).not.toContain("phone");
  });
});
