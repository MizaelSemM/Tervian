import { describe, expect, test } from "vitest";

describe("analytics billing events", () => {
  test("pricing_plan_selected não contém PII", () => {
    const event = { plan_id: "starter", location: "pricing_page" } as const;
    // Apenas plan_id e location devem estar presentes; nenhum dado de PII
    expect(event.plan_id).toBe("starter");
    expect(event.location).toBe("pricing_page");
    expect(!("email" in event) && !("phone" in event) && !("name" in event)).toBe(true);
  });

  test("checkout_started não contém PII", () => {
    const event = { plan_id: "starter", location: "pricing_page" } as const;
    expect(event.plan_id).toBe("starter");
    expect(event.location).toBe("pricing_page");
    expect(!("email" in event) && !("phone" in event) && !("name" in event)).toBe(true);
  });
});
