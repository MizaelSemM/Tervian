# 022 · Sentry: SDK oficial Next.js

**Origem:** handoff do Sentry (`agent-handoff.md`) · **Prioridade:** manutenção/observabilidade
**Status:** mergeado na `master` em 08/12/2026 (PR #35 → `fa7f201`) e publicado; faltam sourcemaps (`SENTRY_AUTH_TOKEN`) e o alerta de erros novos.
**Depende de:** 013 (higiene LGPD de erros/analytics).

---

## O que entrou

- **Conta/projeto:** criado o projeto Sentry `tervian` (plataforma `javascript-nextjs`, time
  `tervian`, org `tervian-2n`) via `sentry project create`. O DSN foi lido com `sentry dsn list`.
- **Dependência:** `@sentry/nextjs` 11.24.0 (registry npm, versão atual na data).
- **Configuração manual** (o guia pede a página manual, não os wizards interativos):
  - `next.config.ts`: `withSentryConfig` com `org`/`project`, `authToken: process.env.SENTRY_AUTH_TOKEN`,
    `widenClientFileUpload: true` e `silent: !process.env.CI`.
  - `instrumentation-client.ts`: `Sentry.init` do browser, tracing, Session Replay com
    `maskAllText`/`blockAllMedia`, e `onRouterTransitionStart`.
  - `sentry.server.config.ts` e `sentry.edge.config.ts`: init dos runtimes Node e Edge.
  - `instrumentation.ts`: `register()` importa a config de cada runtime e exporta
    `onRequestError = Sentry.captureRequestError`.
  - `app/global-error.tsx`: captura erros de render do App Router.
  - `lib/observability.ts`: os `reportError()` existentes agora usam `Sentry.captureException`
    em vez do POST manual ao endpoint `store` — sem duplicar transporte e mantendo o
    scrub de e-mail/telefone e o usuário só por ID.
- **Privacidade (LGPD):** `lib/sentry.ts` centraliza o `beforeSend` que reaplica
  `scrubErrorText`/`sanitizeAnalyticsProps` a mensagens, exceções, `extra`, `tags` e `user`
  (somente `id`). `dataCollection` desliga Coleta automática de IP/usuário, cookies, bodies,
  query params, dados de banco e variáveis locais. Replay mascarado porque o CRM mostra
  nomes/telefones/notas.
- **Ambiente:** `.env.example` documenta `SENTRY_DSN`, `NEXT_PUBLIC_SENTRY_DSN` e
  `SENTRY_AUTH_TOKEN`. `.github/workflows/ci.yml` referencia `secrets.SENTRY_AUTH_TOKEN`
  nos dois jobs (sem secret, o build apenas avisa que não subiu sourcemaps).
- **Teste:** `tests/unit/sentry.test.ts` cobre o `beforeSend`.

## Decisões

- **SDK oficial em vez do POST artesanal:** o código da tarefa 013 funcionava, mas sem
  tracing, logs, replay nem sourcemaps; o usuário aprovou a troca e a criação do projeto.
- **Env direto nos arquivos de bootstrap:** `instrumentation-client.ts` precisa ler
  `process.env.NEXT_PUBLIC_SENTRY_DSN` para o Next substituir o valor no bundle; passar por
  `lib/env` traria validação de banco/segredos para o cliente. Nos configs de servidor/edge
  o mesmo padrão mantém os arquivos leves.
- **Amostragem:** `tracesSampleRate` 1.0 em desenvolvimento e 0.1 em produção; ajustar com
  o volume real. Replays: 10% das sessões e 100% das sessões com erro.
- **Release/environment:** detectados automaticamente pelo SDK na Vercel (commit SHA e
  ambiente). Não foram fixados no código.
- **Coexistência com PostHog** (conflito resolvido ao mesclar `master`/PR #34): `instrumentation.ts`
  registra o Sentry (Node/Edge) e o logger OTLP do PostHog (Node) no mesmo `register()`;
  `instrumentation-client.ts` inicializa os dois SDKs; `global-error.tsx` captura com ambos.
  `next.config.ts` mantém `withSentryConfig` **e** os rewrites `/ingest` do PostHog.
- **Deploy:** PR #35 mergeado em 08/12/2026 (`fa7f201`); o bundle de produção
  (`tervian.vercel.app`) já contém o SDK e o DSN. Falta o token de sourcemaps.

## Verificação

- `format:check`, `lint`, `typecheck`, `build` e `CI=1 npm run build` verdes.
- 3 testes novos do `beforeSend` verdes. `npm test`: 129 verdes/12 falhas — todas as falhas são
  testes de integração com banco, por credenciais inválidas no `.env` local (já era conhecido
  em `013`/`todo.md`); nenhuma vem desta mudança.
- Erro real disparado em `GET /api/sentry-test-error` com o app rodando (`npm run dev`):
  issue **TERVIAN-1** confirmada via `sentry issue list` / `sentry issue view`, com trace,
  stack trace legível em dev e SDK 11.24.0. O gatilho temporário foi removido.

## Pendências externas (para o dono)

- [x] Definir `SENTRY_DSN` e `NEXT_PUBLIC_SENTRY_DSN` na Vercel (Production e Preview confirmados
      em 09/12) e redeployar.
- [x] Criar auth token de upload de sourcemaps e configurar o secret `SENTRY_AUTH_TOKEN` no GitHub
      (e na Vercel, se o build de produção for feito lá). Nunca commitado — registrado em 09/12.
- [x] Issue TERVIAN-1 resolvida após a verificação (08/12/2026).
- [x] Revalidado em 09/12: stack trace em produção com sourcemaps e alerta de erros novos ativo
      (checklist `021`).
