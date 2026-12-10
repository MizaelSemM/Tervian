"use server";

import { redirect } from "next/navigation";

import { trackEvent } from "@/lib/analytics";
import { logToPostHog } from "@/lib/posthog-logger";
import { firstIssueMessage, signUpCompanySchema } from "@/lib/schemas/auth";
import { AppError } from "@/server/errors";
import { signUpCompany } from "@/server/signup";
import { SIGNUPS_CLOSED_MESSAGE, areSignupsOpen } from "@/server/signup-gate";

/** Campos devolvidos ao formulário para não perder o que a pessoa digitou. */
export type SignUpFormValues = { companyName: string; name: string; email: string };

/** Estado do formulário de cadastro (erro em pt-BR; `null` = inicial). */
export type SignUpFormState = { error: string; values?: SignUpFormValues } | null;

function submittedValues(formData: FormData): SignUpFormValues {
  return {
    companyName: String(formData.get("companyName") ?? ""),
    name: String(formData.get("name") ?? ""),
    email: String(formData.get("email") ?? ""),
  };
}

export async function signUpCompanyAction(
  _previous: SignUpFormState,
  formData: FormData,
): Promise<SignUpFormState> {
  // A página esconde o formulário quando a flag está fechada, mas a action é um
  // endpoint público: bloqueia também quem POSTar direto ou com form antigo.
  if (!areSignupsOpen()) {
    return { error: SIGNUPS_CLOSED_MESSAGE, values: submittedValues(formData) };
  }

  const parsed = signUpCompanySchema.safeParse({
    companyName: formData.get("companyName"),
    name: formData.get("name"),
    email: formData.get("email"),
    password: formData.get("password"),
    acceptTerms: formData.get("acceptTerms") === "on",
  });
  if (!parsed.success) {
    return { error: firstIssueMessage(parsed.error), values: submittedValues(formData) };
  }

  try {
    const { accountId, userId } = await signUpCompany(parsed.data);
    trackEvent(
      "company_signed_up",
      { account_id: accountId, role: "ADMIN" },
      { distinctId: userId },
    );
    logToPostHog("info", "company_signup_completed", { account_id: accountId });
  } catch (error) {
    if (error instanceof AppError) {
      return { error: error.message, values: submittedValues(formData) };
    }
    console.error("[cadastro] Erro inesperado:", error);
    logToPostHog("error", "company_signup_failed");
    return {
      error: "Não foi possível criar a conta agora. Tente novamente em instantes.",
      values: submittedValues(formData),
    };
  }

  // Sucesso: a sessão já foi criada (cookie via nextCookies) — entra direto.
  // Destino explícito: a raiz agora é a landing pública, então não dependemos
  // do redirect otimista do proxy para levar quem acabou de criar conta ao app.
  redirect("/hoje");
}
