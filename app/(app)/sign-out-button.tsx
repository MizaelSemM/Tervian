"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import posthog from "posthog-js";

import { posthogIdentityProps } from "@/lib/analytics-identity";
import { Button } from "@/components/ui/button";
import { authClient } from "@/lib/auth-client";

/**
 * Usuário autenticado, reduzido ao que o PostHog pode receber.
 * Nome e e-mail ficam de fora de propósito (LGPD): o identify não passa pelo
 * `sanitizeAnalyticsProps`, então o tipo é a primeira barreira.
 */
export type AnalyticsUser = {
  id: string;
  role: string;
  accountId: string | null;
};

/**
 * Encerra a sessão (navegador → /api/auth/sign-out) e volta para o login.
 *
 * Também é o ponto do navegador que sabe quem está logado na área autenticada:
 * identifica a pessoa no PostHog (login, cadastro, convite e reload passam por
 * aqui) e faz `reset()` ao sair.
 */
export function SignOutButton({ user }: { user: AnalyticsUser }) {
  const router = useRouter();
  const [pending, setPending] = useState(false);

  const { id, role, accountId } = user;
  useEffect(() => {
    // Só identifica quando a pessoa ainda não é a atual (evita repetir a cada navegação).
    if (!posthog.__loaded || posthog.get_distinct_id() === id) return;
    posthog.identify(id, posthogIdentityProps({ role, accountId }));
  }, [id, role, accountId]);

  return (
    <Button
      variant="ghost"
      size="sm"
      disabled={pending}
      className="h-10 px-2.5 text-muted-foreground hover:text-foreground sm:px-3"
      onClick={async () => {
        setPending(true);
        await authClient.signOut();
        if (posthog.__loaded) posthog.reset();
        router.push("/login");
        router.refresh();
      }}
    >
      {pending ? "Saindo…" : "Sair"}
    </Button>
  );
}
