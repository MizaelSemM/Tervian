import { describe, expect, test } from "vitest";
import { isBillingEnabled, env } from "@/lib/env";

describe("billing-flags", () => {
  test("isBillingEnabled retorna false quando BILLING_ENABLED é 'false'", () => {
    (env as Record<string, unknown>).BILLING_ENABLED = "false";
    expect(isBillingEnabled()).toBe(false);
  });

  test("isBillingEnabled retorna true quando BILLING_ENABLED é 'true'", () => {
    (env as Record<string, unknown>).BILLING_ENABLED = "true";
    expect(isBillingEnabled()).toBe(true);
  });

  test("isBillingEnabled no navegador retorna false", () => {
    // No Vitest (Node), typeof window é sempre "undefined".
    // Para testar o caminho "browser", simulamos window como objeto.
    (global as Record<string, unknown>).window = {} as Window;
    expect(isBillingEnabled()).toBe(false);
    // Restaurar para o ambiente Node
    (global as Record<string, unknown>).window = undefined;
  });
});
