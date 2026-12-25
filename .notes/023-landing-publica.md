# 023 · Landing pública e preparação para pagamento

**Requisitos:** pedido do dono do produto (landing com animações + costura de billing)
**Prioridade:** P0 · **Status:** etapas 1 a 4 entregues; etapas 5 (billing) e 6 (analytics/final) pendentes

---

## Etapas entregues

1. Leitura de `proxy.ts`, layouts, tokens, auth, env/analytics/privacy, `/f/[slug]` e E2E.
2. Rotas públicas `/` e `/precos`, layout `(marketing)`, header/footer, metadata pt-BR,
   sitemap, robots, OG image gerada e `NEXT_PUBLIC_CONTACT_EMAIL`.
3. Seções estáticas: hero com slot reservado, problema, 3 passos, recursos, vendedor/gestor,
   confiança, âncora de preços, FAQ e CTA final.
4. Reveal com estado final visível por padrão, nav ativo, demo "Hoje" em loop e
   `prefers-reduced-motion` no CSS e no JS.

## Decisões

- `/` é pública e estática (`○` no build). Com cookie de sessão, o proxy redireciona 307 para
  `/hoje` sem validar sessão; cookie forjado cai em `/hoje` e o `requireAuth()` da página manda
  ao login, sem loop.
- `Vary: Cookie` na resposta 200 é sobrescrito pelo Next 16; na Vercel o proxy roda antes do
  cache CDN, então a decisão não é servida de HTML cacheado. O redirect 307 sai com `Vary: Cookie`.
- Nenhuma seção de `components/landing/` importa `lib/env.ts`. O footer lê apenas
  `NEXT_PUBLIC_CONTACT_EMAIL` direto de `process.env`.
- `posthog-js` deixou de ser carregado no critical path das rotas de marketing (import dinâmico
  fora delas); eventos de marketing serão server-side via `trackEvent` na etapa 6.
- `motion` não foi instalado: animações são CSS + IntersectionObserver.

## Mudanças fora de marketing (revisão separada)

Feitas para preservar os fluxos existentes depois que `/` virou landing:

- `app/(auth)/cadastro/actions.ts` e `app/(auth)/convite/[token]/actions.ts`: `redirect("/")`
  virou `redirect("/hoje")`.
- `lib/session.ts`: `requireRole()` redireciona para `/hoje` em vez da raiz.
- `lib/safe-redirect.ts`: fallback pós-login passou de `/` para `/hoje` (teste unitário ajustado).
- `app/(app)/layout.tsx`: `Brand` do shell logado aponta para `/hoje`.
- `proxy.ts`: `/f/*` passou a ter `X-Robots-Tag: noindex, nofollow` no header HTTP (antes só no
  `<meta>` da página).
- `instrumentation-client.ts` e `app/global-error.tsx`: import de `posthog-js` sob demanda.

## Verificação (10/12/2026)

- `format:check`, `lint`, `typecheck`, `build` e `npm test` (217 testes) verdes.
- `/` continua `○ Static`; `/precos` também.
- E2E completo nos dois projetos: **26 passed, 4 skipped** (inclui `e2e/landing.spec.ts` com
  reduced motion).
- Lighthouse mobile: **performance 91**, **acessibilidade 100**, **CLS 0**, LCP 0,9 s.
- Screenshots em `docs/screenshots/landing-desktop.png` (1440×960) e
  `docs/screenshots/landing-mobile.png` (390×844).

## Animações de entrada e scroll (25/12/2026)

- Reveal no scroll via IntersectionObserver (`threshold: 0`, `rootMargin` inferior de 10%) e
  fallbacks para `prefers-reduced-motion` e `@media (scripting: none)`.
- Coreografias variadas por seção: cortina, blur, zoom, desfoque, queda, pop elástico, tilt
  lateral, entradas laterais, linha que se desenha e listas em cascata.
- Durações longas (1,15–1,95 s nos reveals; hero/header 1,15–1,75 s; stagger de até ~1 s),
  scroll suave com easing quártico (1,15–2,4 s) e microinterações em botões, linhas de
  recurso, nav, FAQ, menu mobile e footer.
- Arquivos: `app/(marketing)/landing.css` e `components/landing/lp-sections.tsx` (ajustes
  visuais pré-existentes da landing preservados).
- Verificação: `format:check`, `lint`, `typecheck` e `build` verdes; E2E de landing (8 testes,
  desktop/mobile) verde; `npm test` com 132 verdes, 73 skipped e 12 falhas ambientais de
  credenciais do banco local.

## Pendente

- Etapa 5: `lib/billing/plans.ts`, `provider.ts`, `flags.ts`, action stub e `docs/billing-plan.md`;
  `PricingSection` e `/precos` passam a consumir os planos.
- Etapa 6: eventos `landing_viewed`, `landing_cta_clicked` e `pricing_plan_selected` sem PII e
  revalidação final.
