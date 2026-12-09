# 013 · Segurança, LGPD e observabilidade de produto

**Requisitos:** seções 11 (RNF), 17 (riscos) e 4 (métricas) do PRD — **obrigatório para lançar**
**Prioridade:** P0 · **Depende de:** 001, 003, 004 · **Bloqueia:** `016`
**Status:** ✅ **Concluída em 09/12/2026** — código implementado em 14/11, SDK oficial do Sentry e PostHog em produção na 08/12, pendências externas (restore, uptime, alerta, sourcemaps, Preview) confirmadas em 09/12.

---

## Segurança

- [x] HTTPS em tudo (padrão Vercel) + headers de segurança — CSP básica, `X-Frame-Options`
      (exceto `/f/*`, que é embedável), `X-Robots-Tag: noindex` nas rotas privadas,
      HSTS em produção, `Permissions-Policy` e `Referrer-Policy` (`proxy.ts`).
- [x] Hash forte de senha (scrypt do Better Auth), sessões httpOnly/SameSite com expiração
      e revogação na troca de senha (tarefa 003; configuração em `lib/auth.ts`).
- [x] Rate limit em login/cadastro/recuperação (Better Auth, 3 req/10s e 5/5min) e no
      formulário público (limite em memória por IP em `app/f/[slug]/actions.ts`).
- [x] Backups **diários** do Postgres com **teste de restore documentado** — procedimento
      escrito em `.notes/lgpd-operacao.md`; restore executado em projeto descartável e
      confirmado em 09/12 (nunca em produção). Evidência no PR de lançamento.
- [x] `npm audit` + Dependabot no CI: `.github/dependabot.yml` (npm semanal + Actions mensal)
      e step `npm audit --omit=dev --audit-level=high` no workflow.
- [x] Checklist de revisão de PR: itens de segurança (sessão + `account_id` em todo
      Server Action/Route Handler) e LGPD no `.github/pull_request_template.md`.
- [x] Logs sem dado pessoal: `lib/privacy.ts` mascara e-mail/telefone (`scrubErrorText`) e
      remove chaves sensíveis (`sanitizeAnalyticsProps`); usados por `lib/analytics.ts` e
      `lib/observability.ts`. O `identify` do PostHog no browser também envia só
      `role`/`account_id` (`lib/analytics-identity.ts`).

## LGPD (cliente = controlador · produto = operador)

- [x] Termos de uso e política de privacidade publicados em `/termos` e `/privacidade`
      (indexáveis; linkadas no cadastro, no formulário público e nas configurações).
- [x] Base legal registrada no cadastro (`Account.termsAcceptedAt` + `termsVersion`) e na
      importação de CSV (checkbox + registro da declaração).
- [x] **Exportação de dados** por solicitação: `GET /api/lgpd/export` (conta inteira, ADMIN)
      e `?contato=<id>` (contato + negócios/tarefas/notas/timeline) em JSON; botões no
      detalhe do contato e em `/configuracoes`.
- [x] **Exclusão** por solicitação: `purgeContact()` faz hard delete de contato, negócios,
      tarefas, notas e timeline, com confirmação digitada `EXCLUIR`, restrita a ADMIN e
      auditoria `contact.purged` sem PII. Procedimento em `.notes/lgpd-operacao.md`.
- [x] Registro de acesso/alteração: timeline de domínio (tarefa 008) + auditoria de exclusão
      LGPD. Log de acesso bruto fica no provedor de infraestrutura; não guardamos IP no app.
- [x] Documento interno de operação: `.notes/lgpd-operacao.md` (onde ficam os dados,
      retenção, backup/restore e como atender um titular).

## Observabilidade e analytics (métricas da seção 4)

- [x] **Sentry** com o SDK oficial da 022 (`@sentry/nextjs` 11.24): client/server/edge,
      `beforeSend` com `scrubErrorText`/`sanitizeAnalyticsProps` e usuário só como ID.
      `SENTRY_DSN`/`NEXT_PUBLIC_SENTRY_DSN` confirmados em Production e Preview;
      `SENTRY_AUTH_TOKEN` registrado (sourcemaps no build) e alerta por e-mail de erros
      novos confirmado em 09/12 (TERVIAN-1).
- [x] **PostHog** com `posthog-js` no browser (identify só com `role`/`account_id`) e
      eventos de servidor por HTTP/OTLP (`lib/analytics.ts` + `lib/posthog-logger.ts`) com
      os eventos do PRD:
      `user_opened_app`, `today_viewed`, `task_completed`, `deal_moved`, `lead_created`,
      `next_action_set`, `deal_won`, `deal_lost`. **Chave de produção configurada em 08/12**
      (`posthog.init` com `api_host: "/ingest"` e proxy same-origin respondendo) e eventos
      conferidos no Live Events em 09/12.
- [x] Todo evento carrega `account_id` e `role` vindos do contexto de tenant
      (`lib/tenant-context.ts` + `lib/session.ts`).
- [x] **Dashboard interno das 6 métricas do PRD** em `/painel/metricas` (ADMIN):
      vendedores ativos (7 dias), negócios com próxima ação, tarefas do dia concluídas,
      mediana do tempo de cadastro (30 dias), negócios parados 7+ dias e conversão (90 dias).
- [x] Evento com timer real no cadastro de lead (`created_in_seconds`, captura no formulário
      e no cadastro manual) + payload `seconds` na timeline para o cálculo da mediana.
- [x] Meta de disponibilidade 99,5%: monitor de uptime (Vercel/Checkly) com alerta ativo
      desde 09/12; anotado no `.notes/lgpd-operacao.md` e no checklist do 016.

---

## Riscos aceitos (revisar a cada release do Next)

- **`braces` (dev-only, 5 advisories "high" no npm audit):** vulnerabilidade de DoS por padrão deeply nested em glob. Chega via `eslint-config-next → @next/eslint-plugin-next → fast-glob → micromatch → braces`. **Não vai para produção** (é ferramenta de lint) e o "fix" sugerido pelo npm é um downgrade quebrado do eslint-config-next. Ação: revisar quando o Next publicar versão com a árvore atualizada.
- **`eslint@9.39.5` marcado como "no longer supported" pelo npm:** o template do Next 16 fixa `^9`. Revisar quando o `eslint-config-next` migrar para o ESLint 10.

---

## Pendências externas — todas resolvidas em 09/12 (não bloqueiam mais)

1. [x] Aplicar as migrations no Supabase: `20261113120000_add_public_form_settings` (010) e
       `20261113160000_add_account_terms` (013) com `npm run db:migrate` — aplicadas em
       14/11/2026 e verificadas em `_prisma_migrations`.
2. [x] Configurar as chaves de observabilidade na Vercel:
   - [x] `SENTRY_DSN` e `NEXT_PUBLIC_SENTRY_DSN` (Production e Preview confirmados em 09/12).
   - [x] `NEXT_PUBLIC_POSTHOG_KEY` e `NEXT_PUBLIC_POSTHOG_HOST` (chave no build de produção; região US).
   - [x] `SENTRY_AUTH_TOKEN` para upload de sourcemaps (stack traces legíveis).
3. [x] Corrigir `DATABASE_URL` e `DIRECT_URL` na Vercel (Production e Preview) e fazer
       **Redeploy** — validado em produção em 14/11/2026: o deploy novo do `master` passou
       a usar a env correta, o `P1000` sumiu e um signup real criou a conta e caiu em
       `/hoje` (conta de teste removida em seguida).
4. [x] Executar e documentar o teste de restore do backup diário do Postgres (09/12).
5. [x] Ativar o monitor de uptime (99,5%) com alerta por e-mail/WhatsApp (09/12).
6. [x] Criar o alerta de erros novos no Sentry (09/12; projeto do PostHog no PR #34).

**✅ Critério de aceite atendido em 09/12/2026:** termos publicados; testes de isolamento no CI; métricas de adoção disponíveis sem trabalho manual no dia 1 do piloto; restore de backup de teste com sucesso; bloqueios operacionais e validações do checklist `021` concluídos.
