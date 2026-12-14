import { describe, expect, test } from "vitest";
import { PLANS, getPlan, formatPriceBRL } from "@/lib/billing/plans";

describe("billing-plans", () => {
  test("PLANS tem ids únicos e preços inteiros ≥ 0 ou null", () => {
    const planIds = PLANS.map((p) => p.id);
    expect(new Set(planIds).size).toBe(PLANS.length);
    expect(PLANS.every((p) => p.priceMonthlyCents === null || p.priceMonthlyCents >= 0)).toBe(true);
  });

  test("getPlan com id inválido lança erro", () => {
    // Type assertion needed porque "nonexistent" não está na unión de Plan["id"]
    expect(() => getPlan("nonexistent" as unknown as Parameters<typeof getPlan>[0])).toThrow(
      'Plano "nonexistent" não encontrado',
    );
  });

  test("getPlan com id válido retorna o plano", () => {
    const plan = getPlan("starter");
    expect(plan.id).toBe("starter");
    expect(plan.priceMonthlyCents).toBeNull();
  });

  test("formatPriceBRL com null retorna null", () => {
    expect(formatPriceBRL(null)).toBeNull();
  });

  test("formatPriceBRL com valor formata corretamente", () => {
    expect(formatPriceBRL(9900)).toBe("R$ 99,00");
    expect(formatPriceBRL(0)).toBe("R$ 0,00");
  });
});
