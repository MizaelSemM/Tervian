/**
 * Sanitiza o destino pós-login (`?redirect=`).
 *
 * Só aceita caminho interno: começando com `/`, sem `//` (protocol-relative) e
 * sem `/\` (variação que alguns navegadores tratam como `//`). Qualquer outra
 * coisa vira a tela Hoje — fecha a porta para open redirect via link de login.
 * A raiz é a landing pública desde a tarefa 023, então o destino seguro do app
 * é `/hoje` (evita um 307 extra no login sem `?redirect=`).
 */
export function sanitizeRedirectPath(value: string | null | undefined, fallback = "/hoje"): string {
  if (!value) return fallback;
  if (!value.startsWith("/")) return fallback;
  if (value.startsWith("//") || value.startsWith("/\\")) return fallback;
  return value;
}
