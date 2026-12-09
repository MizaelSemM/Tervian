import { describe, expect, it } from "vitest";

import { AppError } from "@/server/errors";
import { getProductMetrics } from "@/server/services/metrics";

/**
 * Checklist de lançamento 021, item 2.7: a barreira de ADMIN precisa viver no
 * serviço, não só na página `/painel/metricas`. Um vendedor que chamar o
 * serviço diretamente não pode ler as métricas da conta.
 */

describe("getProductMetrics — acesso restrito a ADMIN", () => {
  it("rejeita um SELLER antes de consultar o banco", async () => {
    const promise = getProductMetrics({ id: "vendedor-1", role: "SELLER" });

    await expect(promise).rejects.toBeInstanceOf(AppError);
    await expect(promise).rejects.toMatchObject({ code: "METRICS_FORBIDDEN" });
  });
});
