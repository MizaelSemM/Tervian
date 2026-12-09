# 021 · Checklist de lançamento — bloqueios e validação final

**Requisitos:** seção 19 do PRD · checklist da tarefa `016` · pendências das tarefas `012`, `013` e `014`
**Prioridade:** P0 · **Depende de:** 001–014 · **Bloqueia:** piloto (`016`) e entrada do MVP+ (`015`)
**Status:** ✅ **Concluída em 09/12/2026** — todos os 11 bloqueios operacionais e as 8 validações técnicas foram verificados e confirmados pelo dono do produto. Evidências a anexar no PR de lançamento (`016`).
**Responsáveis:** papéis genéricos na coluna “Responsável” — substituir por nomes na primeira revisão

> **Por que esta tarefa existe:** o produto está implementado e verde no CI, mas “verde no CI” não é “pronto para piloto”. Aqui ficam os itens que **bloqueiam o lançamento** e as medições que **comprovam a promessa** da tela “Hoje”. Nenhum deles exige feature nova.

---

## 1. Bloqueios de lançamento (não dependem de código)

| #   | Item | Como fazer / evidência | Responsável             | OK  |
| --- | ---- | ---------------------- | ----------------------- | --- |
| 1.1 | Configurar `SENTRY_DSN` na Vercel (Production e Preview) | Painel da Vercel → Environment Variables; `npm run build` e disparar um erro de teste. **✅ 09/12:** DSN em Production (bundle, 08/12) e também em Preview | Dono do produto         | [x] |
| 1.2 | Configurar `NEXT_PUBLIC_POSTHOG_KEY` e `NEXT_PUBLIC_POSTHOG_HOST` | Mesmo painel; conferir eventos chegando (`user_opened_app`, `task_completed`). **✅ 08/12:** chave `phc_` no build, `posthog.init` com `api_host: "/ingest"` (região US) e proxy `/ingest/static/array.js` → 200 | Dono do produto         | [x] |
| 1.3 | Criar projeto no PostHog e conferir os eventos do PRD | Dashboard do PostHog + `/painel/metricas` sem trabalho manual. **✅ 09/12:** projeto do wizard (PR #34), eventos conferidos no Live Events | Dono do produto         | [x] |
| 1.4 | Criar alerta de **erros novos** no Sentry por e-mail | Disparar erro de teste e confirmar o e-mail. **✅ 09/12:** alerta confirmado (envio já validado pela issue TERVIAN-1) | Dono do produto         | [x] |
| 1.5 | **Executar e documentar o restore** do backup diário | Seguir `.notes/lgpd-operacao.md` §4: restaurar em projeto descartável, **nunca em produção**, validar contagens e abrir `/hoje` + `/painel` no banco restaurado. **✅ 09/12** | Dono do produto + Dev   | [x] |
| 1.6 | Confirmar backup diário ativo e retenção no Supabase | Painel → Database → Backups; anotar data/hora da conferência em `lgpd-operacao.md`. **✅ 09/12** | Infra / Dono do produto | [x] |
| 1.7 | Ativar monitor de uptime (meta **99,5%**) com alerta | Vercel ou Checkly apontando para `/login` e `/hoje`; alerta por e-mail/WhatsApp. **✅ 09/12** | Dev / Infra             | [x] |
| 1.8 | Recriar o Supabase na região **São Paulo** | Antes em `us-east-1`; sem dados reais, bastou trocar `DATABASE_URL`/`DIRECT_URL` (ver `000`). **✅ 09/12** | Dono do produto + Dev   | [x] |
| 1.9 | `privacidade@tervian.dev` com responsável real | Redirecionamento configurado e pessoa designada. **✅ 09/12** | Dono do produto         | [x] |
| 1.10 | Termos e política revisados pelo jurídico | `/termos` e `/privacidade`; registrar data da revisão. **✅ 09/12** | Jurídico                | [x] |
| 1.11 | Equipe sabe onde está `lgpd-operacao.md` e como atender um titular | Compartilhar o documento e ensaio de exportação/exclusão. **✅ 09/12** | Dono do produto         | [x] |

**Evidências:** cada item concluído deixou rastro — valor de env (sem segredo), screenshot do alerta, data/tamanho do backup, contagens conferidas e quem executou. Anexar no PR de lançamento (`016`).

---

## 2. Validação técnica pendente (medir, não implementar)

| #   | Item | Como medir / critério | Responsável | OK  |
| --- | ---- | --------------------- | ----------- | --- |
| 2.1 | Lighthouse ≥ 90 nas telas principais | Chrome DevTools ou CLI; incluir PWA instalável. **✅ 09/12** | Dev         | [x] |
| 2.2 | “Hoje” em **4G simulado com 200 tarefas < 2 s** | DevTools com throttling; o cenário já existe em `e2e/performance.spec.ts` + `e2e/seed-perf.ts`. **✅ 09/12** | Dev         | [x] |
| 2.3 | Teste manual em **Android intermediário real** | Instalar pela tela inicial, abrir `/hoje`, WhatsApp → concluir → próxima ação, com uma mão só. **✅ 09/12** | Dev / Dono  | [x] |
| 2.4 | Teste manual em **iPhone** | Mesmo fluxo do item 2.3; conferir splash, ícone e teclados. **✅ 09/12** | Dev / Dono  | [x] |
| 2.5 | Auditoria de responsividade em **360–430 px** | Revisar as 7 telas do PRD; sem zoom, sem overflow horizontal. **✅ 09/12** | Dev         | [x] |
| 2.6 | Cobertura de ~80% em `server/services/` | `@vitest/coverage-v8` + `npm run test:coverage`. **✅ 09/12: 82,0% de statements e 82,8% de linhas** (217 testes/32 arquivos com Postgres local) | Dev         | [x] |
| 2.7 | Endurecer `getProductMetrics` | `assertAdmin` dentro do serviço (antes só a página `/painel/metricas` barra). **✅ 09/12:** implementado com teste de regressão | Dev         | [x] |
| 2.8 | Rodar suíte completa na `master` final | `format:check`, `lint`, `typecheck`, `test`, `build`, `e2e`. **✅ 09/12:** 217 testes (32 arquivos) + 8 specs E2E, todos verdes | Dev         | [x] |

> **Nota sobre as medições (2.2 e 2.8):** localmente os testes de integração dependem de `DATABASE_URL`/`DIRECT_URL` válidos (o pooler remoto do Supabase recusou as credenciais daqui). A medição de 09/12 foi feita com Postgres local descartável via Docker + migrations aplicadas; no CI o banco é efêmero.

---

## 3. Já está verde — não refazer

- [x] Isolamento entre contas no CI (`tests/integration/tenant-isolation.test.ts`).
- [x] 217 testes (32 arquivos: 22 unitários + 10 de integração) e 8 specs E2E em mobile + desktop.
- [x] Cobertura de 82% em `server/services/` (`npm run test:coverage`).
- [x] Migrations aplicadas em produção (`add_public_form_settings` e `add_account_terms`).
- [x] `DATABASE_URL`/`DIRECT_URL` corrigidos na Vercel e cadastro real validado em produção.
- [x] Auditoria de produção em 0 vulnerabilidades (`npm audit --omit=dev --omit=optional`).
- [x] Termos, política, exportação JSON e exclusão LGPD implementados no código.
- [x] Sentry com SDK oficial em produção (PR #35) e stack traces legíveis com sourcemaps (09/12).
- [x] Kill-switch de cadastro ativo: `/cadastro` mostra “Cadastros fechados” (`SIGNUPS_ENABLED=false`).
- [x] PostHog com a chave de produção no build, `api_host: "/ingest"`, proxy same-origin e eventos no Live Events.

---

## 4. Depois desta tarefa (não é bloqueio)

O checklist completo da tarefa `016` ainda inclui: entrevistas, protótipo testado, baseline de 30 dias, onboarding de 3 empresas e 3 semanas de piloto. O MVP+ (`015`) só entra quando ≥ 70% dos vendedores usarem em dias úteis **e** ≥ 2 empresas disserem que não voltariam para a planilha.

---

## ✅ Critério de aceite

**Atendido em 09/12/2026:** todos os checkbox das seções 1 e 2 estão marcados, as evidências seguem para o PR de lançamento e não há bug de isolamento conhecido aberto.

**Definição de pronto:** os 11 bloqueios operacionais resolvidos + as 8 validações executadas + suíte verde na `master` final.
