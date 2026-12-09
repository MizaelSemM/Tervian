// Cobertura dos serviços de domínio ainda sem testes (checklist 021, item 2.6):
// busca, exportação CSV, formulário público, notas e exclusão LGPD.
// Conta descartável, isolada e removida no final — igual aos demais testes de integração.
import { afterAll, beforeAll, describe, expect, it } from "vitest";

import { prismaBase } from "@/lib/prisma";
import { runWithTenant } from "@/lib/tenant-context";
import { AppError } from "@/server/errors";
import { exportContactsCsv, exportDealsCsv } from "@/server/services/export";
import { purgeContact } from "@/server/services/lgpd";
import { createNote, deleteNote, updateNote } from "@/server/services/notes";
import { ensureDefaultPipeline } from "@/server/services/pipeline";
import {
  getPublicFormSettings,
  listPublicFormOwners,
  loadPublicFormAccount,
  resolvePublicFormOwner,
  updatePublicFormSettings,
} from "@/server/services/public-form";
import { searchContacts } from "@/server/services/search";

const run = Math.random().toString(36).slice(2, 8);
const digits = String(Math.floor(Math.random() * 100_000_000)).padStart(8, "0");
let accountId = "";
let adminId = "";
let sellerId = "";
let contactId = "";
let dealId = "";
let slug = "";

const admin = () => ({ id: adminId, role: "ADMIN" as const });
const seller = () => ({ id: sellerId, role: "SELLER" as const });
const inTenant = <T>(fn: () => Promise<T>): Promise<T> =>
  runWithTenant({ accountId, userId: adminId, role: "ADMIN" }, fn);

beforeAll(async () => {
  const account = await prismaBase.account.create({
    data: { name: `[teste 021 serviços] ${run}` },
  });
  accountId = account.id;

  const adminUser = await prismaBase.user.create({
    data: {
      accountId,
      name: "Admin serviços",
      email: `services-admin-${run}@teste.tervian.dev`,
      role: "ADMIN",
    },
  });
  const sellerUser = await prismaBase.user.create({
    data: {
      accountId,
      name: "Vendedor serviços",
      email: `services-seller-${run}@teste.tervian.dev`,
      role: "SELLER",
    },
  });
  adminId = adminUser.id;
  sellerId = sellerUser.id;

  await inTenant(() => ensureDefaultPipeline());
  const stage = await prismaBase.stage.findFirstOrThrow({ where: { accountId } });

  const contact = await prismaBase.contact.create({
    data: {
      accountId,
      name: `Contato buscável ${run}`,
      phone: `+55119${digits}`,
      email: `busca-${run}@teste.tervian.dev`,
      companyText: "Loja de teste",
      tags: ["vip"],
      ownerId: sellerId,
    },
  });
  contactId = contact.id;

  const deal = await prismaBase.deal.create({
    data: {
      accountId,
      title: "Negócio da busca",
      value: 150,
      stageId: stage.id,
      contactId: contact.id,
      ownerId: sellerId,
      status: "OPEN",
    },
  });
  dealId = deal.id;
});

afterAll(async () => {
  if (!accountId) return;
  await prismaBase.timelineEvent.deleteMany({ where: { accountId } });
  await prismaBase.note.deleteMany({ where: { accountId } });
  await prismaBase.task.deleteMany({ where: { accountId } });
  await prismaBase.deal.deleteMany({ where: { accountId } });
  await prismaBase.contact.deleteMany({ where: { accountId } });
  await prismaBase.stage.deleteMany({ where: { accountId } });
  await prismaBase.pipeline.deleteMany({ where: { accountId } });
  await prismaBase.lostReason.deleteMany({ where: { accountId } });
  await prismaBase.messageTemplate.deleteMany({ where: { accountId } });
  await prismaBase.user.deleteMany({ where: { accountId } });
  await prismaBase.account.delete({ where: { id: accountId } });
});

describe("serviços de domínio (integração)", () => {
  it("busca contatos por nome/telefone e devolve o link de WhatsApp", async () => {
    expect(await inTenant(() => searchContacts({ actingUser: admin(), query: "a" }))).toEqual([]);

    const byName = await inTenant(() =>
      searchContacts({ actingUser: admin(), query: `Contato buscável ${run}` }),
    );
    expect(byName).toHaveLength(1);
    expect(byName[0]!.contact.id).toBe(contactId);
    expect(byName[0]!.deals.map((d) => d.id)).toContain(dealId);
    expect(byName[0]!.whatsappUrl).toContain("wa.me");

    const byEmail = await inTenant(() =>
      searchContacts({ actingUser: admin(), query: `busca-${run}@teste.tervian.dev` }),
    );
    expect(byEmail).toHaveLength(1);
  });

  it("exporta contatos e negócios em CSV com cabeçalho", async () => {
    const contactsCsv = await inTenant(() => exportContactsCsv());
    const dealsCsv = await inTenant(() => exportDealsCsv());

    expect(contactsCsv).toContain("Telefone");
    expect(contactsCsv).toContain(`Contato buscável ${run}`);
    expect(dealsCsv).toContain("Valor (R$)");
    expect(dealsCsv).toContain("Negócio da busca");
  });

  it("configura e lê o formulário público", async () => {
    const before = await inTenant(() => getPublicFormSettings());
    expect(before.slug).toBe(accountId);
    expect((await inTenant(() => listPublicFormOwners())).length).toBe(2);
    expect(await resolvePublicFormOwner(accountId, null)).toMatchObject({ role: "ADMIN" });

    slug = `form-${run}`;
    const updated = await inTenant(() =>
      updatePublicFormSettings({
        enabled: true,
        slug,
        title: "Receba novos leads",
        message: "Obrigado! Retornaremos em breve.",
        whatsapp: "(11) 98765-4321",
        ownerId: sellerId,
      }),
    );
    expect(updated.slug).toBe(slug);
    expect(updated.ownerId).toBe(sellerId);

    expect(await loadPublicFormAccount(slug)).toMatchObject({
      id: accountId,
      slug,
      title: "Receba novos leads",
    });
    expect(await loadPublicFormAccount("slug-que-nao-existe")).toBeNull();
  });

  it("cria, edita e exclui notas com auditoria", async () => {
    const created = await inTenant(() =>
      createNote({ actingUser: admin(), text: "Nota de teste", dealId, contactId }),
    );
    expect(created.text).toBe("Nota de teste");

    const updated = await inTenant(() =>
      updateNote({ id: created.id, actingUser: admin(), text: "Nota editada" }),
    );
    expect(updated.text).toBe("Nota editada");

    await inTenant(() => deleteNote({ id: created.id, actingUser: admin() }));
    expect(await prismaBase.note.findFirst({ where: { id: created.id } })).toBeNull();
  });

  it("valida os dados antes de criar notas", async () => {
    await expect(
      inTenant(() => createNote({ actingUser: admin(), text: "   ", contactId })),
    ).rejects.toBeInstanceOf(AppError);
    await expect(
      inTenant(() => createNote({ actingUser: admin(), text: "Sem alvo" })),
    ).rejects.toBeInstanceOf(AppError);
  });

  it("exclui um contato definitivamente só como ADMIN", async () => {
    await expect(
      inTenant(() => purgeContact({ contactId, actingUser: seller() })),
    ).rejects.toBeInstanceOf(AppError);

    const result = await inTenant(() => purgeContact({ contactId, actingUser: admin() }));
    expect(result.deals).toBe(1);
    expect(await prismaBase.contact.findFirst({ where: { id: contactId } })).toBeNull();
  });
});
