/**
 * Constantes públicas do site (tarefa 023).
 *
 * Módulo puro: não importa `lib/env.ts`, não toca banco e não lê request.
 * Assim a landing continua estática mesmo com `cacheComponents: true`.
 * Se o domínio mudar, atualize aqui (e o sitemap/robots usam a mesma base).
 */
export const SITE_NAME = "Tervian";

export const SITE_URL = "https://tervian.vercel.app";

export const SITE_DESCRIPTION =
  "CRM de follow-up para pequenas equipes de vendas brasileiras. Saiba quem chamar hoje, sem adivinhar.";

export const OG_IMAGE_ALT =
  "Tervian: quem chamar hoje, sem adivinhar. CRM de follow-up para equipes de vendas.";

/**
 * Ano do rodapé. `new Date()` direto no componente bloqueia a pré-renderização
 * com Cache Components; `use cache` fixa o valor no build sem trazer request
 * para a landing (guia "blocking-prerender-current-time" do Next 16).
 */
export async function copyrightYear(): Promise<number> {
  "use cache";
  return new Date().getFullYear();
}
