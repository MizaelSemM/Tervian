import { z } from "zod";

/**
 * Schema de plano de billing.
 * IDs estáveis: "starter" e "team".
 * priceMonthlyCents: null = "Sob consulta" (nunca inventa valor).
 */
const PlanSchema = z.object({
  id: z.enum(["starter", "team"]),
  name: z.string(),
  description: z.string(),
  priceMonthlyCents: z.number().int().nonnegative().nullable(),
  currency: z.string().default("BRL"),
  interval: z.string().default("month"),
  features: z.array(z.string()),
  limits: z.object({ maxSeats: z.number().int().nullable() }),
  highlighted: z.boolean().default(false),
  trialDays: z.number().int().default(0),
});

// $TSExportedAsConst
export type Plan = z.infer<typeof PlanSchema>;

export const PLANS: Plan[] = [
  {
    id: "starter",
    name: "Starter",
    description: "Plano inicial para equipes que estão começando",
    priceMonthlyCents: null,
    currency: "BRL",
    interval: "month",
    features: ["Até 3 usuários", "Fila do dia básica", "Integração WhatsApp"],
    limits: { maxSeats: 3 },
    highlighted: false,
    trialDays: 7,
  },
  {
    id: "team",
    name: "Team",
    description: "Plano para equipes que crescem",
    priceMonthlyCents: null,
    currency: "BRL",
    interval: "month",
    features: [
      "Usuários ilimitados",
      "Fila do dia avançada",
      "Integração WhatsApp + CSV",
      "Painel do gestor",
    ],
    limits: { maxSeats: null },
    highlighted: true,
    trialDays: 14,
  },
];

// Validação no carregamento: todos os IDs devem ser únicos
const planIds = PLANS.map((p) => p.id);
if (new Set(planIds).size !== planIds.length) {
  throw new Error("IDs de plano não são únicos");
}

// Helper: retorna o plano pelo id ou lança erro
export function getPlan(id: Plan["id"]): Plan {
  const plan = PLANS.find((p) => p.id === id);
  if (!plan) {
    throw new Error(`Plano "${id}" não encontrado`);
  }
  return plan;
}

// Formata preço em BRL com Intl.NumberFormat
export function formatPriceBRL(cents: Plan["priceMonthlyCents"]): string | null {
  if (cents === null || cents === undefined) {
    return null;
  }
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
    useGrouping: false,
  }).format(cents / 100);
}

// TODO(billing): Marcar placeholder como temporário
// Os preços estão null porque ainda não foram definidos.
// Quando os valores reais forem definidos, descomente a linha abaixo:
// priceMonthlyCents: 9900, // R$ 99,00/mês
