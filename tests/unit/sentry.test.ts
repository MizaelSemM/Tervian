import type { ErrorEvent } from "@sentry/nextjs";
import { describe, expect, it } from "vitest";

import { sanitizeSentryEvent } from "@/lib/sentry";

/** O beforeSend do SDK aplica as mesmas regras de PII da tarefa 013. */
function makeEvent(overrides: Partial<ErrorEvent> = {}): ErrorEvent {
  return {
    exception: { values: [{ type: "Error", value: "Falha para ana@loja.com" }] },
    extra: { email: "ana@loja.com", telefone: "11 99999-0000", source: "form" },
    tags: { route: "/contatos", nome: "Ana" },
    user: { id: "user-1", email: "ana@loja.com" },
    ...overrides,
  } as ErrorEvent;
}

describe("sanitizeSentryEvent (022)", () => {
  it("mascara e-mail/telefone na mensagem e na exceção", () => {
    const event = makeEvent({ message: "Erro em ana@loja.com / +55 (11) 99999-0000" });

    const clean = sanitizeSentryEvent(event);

    expect(clean.message).toContain("[email]");
    expect(clean.message).toContain("[telefone]");
    expect(clean.exception?.values?.[0]?.value).toBe("Falha para [email]");
  });

  it("remove PII de extra e tags", () => {
    const clean = sanitizeSentryEvent(makeEvent());

    expect(clean.extra).toEqual({ source: "form" });
    expect(clean.tags).toEqual({ route: "/contatos" });
  });

  it("envia o usuário apenas como id", () => {
    expect(sanitizeSentryEvent(makeEvent()).user).toEqual({ id: "user-1" });
    expect(sanitizeSentryEvent(makeEvent({ user: { email: "ana@loja.com" } })).user).toEqual({});
  });
});
