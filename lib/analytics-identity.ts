/**
 * Identidade enviada ao PostHog no navegador (tarefa 013).
 *
 * O `identify` do SDK NÃO passa por `sanitizeAnalyticsProps`, então a única
 * forma segura é montar as propriedades aqui, a partir de um contrato que nem
 * aceita nome, e-mail ou telefone. O `distinctId` continua sendo o ID do
 * usuário; estas são só as propriedades não pessoais usadas nas métricas por
 * conta e por papel.
 */

export type AnalyticsIdentityInput = {
  role: string;
  accountId: string | null;
};

export type PostHogIdentityProps = {
  role: string;
  account_id: string | null;
};

export function posthogIdentityProps(user: AnalyticsIdentityInput): PostHogIdentityProps {
  return { role: user.role, account_id: user.accountId };
}
