// Cobertura dos serviços de painel/métricas (checklist 021, itens 2.6 e 2.7).
// Roda contra o banco real como os demais testes de integração. Cria uma conta
// descartável com negócios/tarefas em estados diferentes e limpa no final.
import { afterAll, beforeAll, describe, expect, it } from "vitest";

import { prismaBase } from "@/lib/prisma";
import { runWithTenant } from "@/lib/tenant-context";
import { AppError } from "@/server/errors";
import { getDashboard } from "@/server/services/dashboard";
import { ensureDefaultPipeline } from "@/server/services/pipeline";
import { getProductMetrics } from "@/server/services/metrics";

const run = Math.random().toString(36).slice(2, 8);
const digits = String(Math.floor(Math.random() * 100_000_000)).padStart(8, "0");
let accountId = "";
let adminId = "";
let sellerId = "";
let stageId = "";

const admin = () => ({ id: adminId, role: "ADMIN" as const });
const seller = () => ({ id: sellerId, role: "SELLER" as const });
const asAdmin = <T>(fn: () => Promise<T>): Promise<T> =>
  runWithTenant({ accountId, userId: adminId, role: "ADMIN" }, fn);

beforeAll(async () => {
  const account = await prismaBase.account.create({
    data: { name: `[teste 021 cobertura] ${run}` },
  });
  accountId = account.id;

  const adminUser = await prismaBase.user.create({
    data: {
      accountId,
      name: "Admin 021",
      email: `dashboard-admin-${run}@teste.tervian.dev`,
      role: "ADMIN",
    },
  });
  const sellerUser = await prismaBase.user.create({
    data: {
      accountId,
      name: "Vendedor 021",
      email: `dashboard-seller-${run}@teste.tervian.dev`,
      role: "SELLER",
    },
  });
  adminId = adminUser.id;
  sellerId = sellerUser.id;

  await asAdmin(() => ensureDefaultPipeline());
  const stage = await prismaBase.stage.findFirstOrThrow({ where: { accountId } });
  stageId = stage.id;

  const contact = await prismaBase.contact.create({
    data: {
      accountId,
      name: "Contato 021",
      phone: `+55119${digits}`,
      ownerId: sellerId,
    },
  });

  const now = Date.now();
  const open = await prismaBase.deal.create({
    data: {
      accountId,
      title: "Negócio aberto com próxima ação",
      value: 100,
      stageId,
      contactId: contact.id,
      ownerId: sellerId,
      status: "OPEN",
      nextActionAt: new Date(now + 2 * 86_400_000),
      lastActivityAt: new Date(now),
    },
  });
  const stalled = await prismaBase.deal.create({
    data: {
      accountId,
      title: "Negócio parado",
      value: 200,
      stageId,
      contactId: contact.id,
      ownerId: sellerId,
      status: "OPEN",
      lastActivityAt: new Date(now - 30 * 86_400_000),
    },
  });
  await prismaBase.deal.create({
    data: {
      accountId,
      title: "Negócio ganho",
      value: 300,
      stageId,
      contactId: contact.id,
      ownerId: sellerId,
      status: "WON",
      closedAt: new Date(now - 3 * 86_400_000),
    },
  });
  await prismaBase.deal.create({
    data: {
      accountId,
      title: "Negócio perdido",
      value: 400,
      stageId,
      contactId: contact.id,
      ownerId: sellerId,
      status: "LOST",
      closedAt: new Date(now - 3 * 86_400_000),
    },
  });

  await prismaBase.task.createMany({
    data: [
      {
        accountId,
        dealId: open.id,
        ownerId: sellerId,
        title: "Tarefa concluída",
        dueAt: new Date(now),
        completedAt: new Date(now),
      },
      {
        accountId,
        dealId: stalled.id,
        ownerId: sellerId,
        title: "Tarefa vencida",
        dueAt: new Date(now - 2 * 86_400_000),
      },
    ],
  });

  await prismaBase.timelineEvent.createMany({
    data: [
      { accountId, type: "user_opened_app", actorId: adminId },
      { accountId, type: "user_opened_app", actorId: sellerId },
    ],
  });
});

afterAll(async () => {
  if (!accountId) return;
  await prismaBase.timelineEvent.deleteMany({ where: { accountId } });
  await prismaBase.task.deleteMany({ where: { accountId } });
  await prismaBase.note.deleteMany({ where: { accountId } });
  await prismaBase.deal.deleteMany({ where: { accountId } });
  await prismaBase.contact.deleteMany({ where: { accountId } });
  await prismaBase.stage.deleteMany({ where: { accountId } });
  await prismaBase.pipeline.deleteMany({ where: { accountId } });
  await prismaBase.lostReason.deleteMany({ where: { accountId } });
  await prismaBase.messageTemplate.deleteMany({ where: { accountId } });
  await prismaBase.user.deleteMany({ where: { accountId } });
  await prismaBase.account.delete({ where: { id: accountId } });
});

describe("painel e métricas de produto (integração)", () => {
  it("agrega o painel para ADMIN em diferentes períodos e filtros", async () => {
    const full = await asAdmin(() =>
      getDashboard({ actingUser: admin(), period: "30", stalledDays: "7" }),
    );

    expect(full.stages.length).toBeGreaterThan(0);
    expect(full.totals.openDeals).toBe(2);
    expect(full.stalledDeals.length).toBe(1);
    expect(full.withoutNextActionDeals.length).toBe(1);
    expect(full.sellers.length).toBeGreaterThan(0);

    const filtered = await asAdmin(() =>
      getDashboard({ actingUser: admin(), period: "7", stalledDays: 30, sellerId }),
    );
    expect(filtered.selectedSeller?.id).toBe(sellerId);
    expect(filtered.stalledDays).toBe(30);
  });

  it("barra um SELLER no painel e nas métricas, na própria camada de serviço", async () => {
    await expect(asAdmin(() => getDashboard({ actingUser: seller() }))).rejects.toBeInstanceOf(
      AppError,
    );
    await expect(asAdmin(() => getProductMetrics(seller()))).rejects.toMatchObject({
      code: "METRICS_FORBIDDEN",
    });
  });

  it("calcula as 6 métricas do PRD sem depender do PostHog", async () => {
    const metrics = await asAdmin(() => getProductMetrics(admin()));

    expect(metrics.activeSellers.total).toBe(2);
    expect(metrics.dealsWithNextAction.open).toBe(2);
    expect(metrics.todayTasks.due).toBeGreaterThan(0);
    expect(metrics.stalledDeals).toBeGreaterThan(0);
    expect(metrics.conversion.closed).toBe(2);
    expect(metrics.leadMedianSeconds).toBeNull();
  });
});
