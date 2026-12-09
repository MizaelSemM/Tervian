# 021 · Checklist de lançamento — bloqueios e validação final

**Requisitos:** seção 19 do PRD · checklist da tarefa `016` · pendências das tarefas `012`, `013` e `014`
**Prioridade:** P0 · **Depende de:** 001–014 · **Bloqueia:** piloto (`016`) e entrada do MVP+ (`015`)
**Status:** 🚧 Aberta em 23/11/2026; revisada em 08/12/2026 — todo o código está na `master`; faltam itens operacionais e medições
**Responsáveis:** papéis genéricos na coluna “Responsável” — substituir por nomes na primeira revisão

> **Por que esta tarefa existe:** o produto está implementado e verde no CI, mas “verde no CI” não é “pronto para piloto”. Aqui ficam os itens que **bloqueiam o lançamento** e as medições que **comprovam a promessa** da tela “Hoje”. Nenhum deles exige feature nova.

---

## 1. Bloqueios de lançamento (não dependem de código)

| #   | Item | Como fazer / evidência | Responsável             | OK  |
| --- | ---- | ---------------------- | ----------------------- | --- |
| 1.1 | Configurar `SENTRY_DSN` na Vercel (Production e Preview) | Painel da Vercel → Environment Variables; `npm run build` e disparar um erro de teste. **Produção ✅ 08/12** (DSN e `NEXT_PUBLIC_SENTRY_DSN` presentes no bundle); Preview ainda a confirmar | Dono do produto         | [ ] |
| 1.2 | Configurar `NEXT_PUBLIC_POSTHOG_KEY` e `NEXT_PUBLIC_POSTHOG_HOST` | Mesmo painel; conferir eventos chegando (`user_opened_app`, `task_completed`). **✅ 08/12:** chave `phc_` presente no build de produção, `posthog.init` com `api_host: "/ingest"` (região US) e proxy `/ingest/static/array.js` respondendo 200. Falta só conferir os eventos no Live Events | Dono do produto         | [x] |
| 1.3 | Criar projeto no PostHog e conferir os eventos do PRD | Dashboard do PostHog + `/painel/metricas` sem trabalho manual. **Projeto criado pelo wizard (PR #34)** e a chave do item 1.2 já está ativa; falta conferir os nomes dos eventos no dashboard | Dono do produto         | [ ] |
| 1.4 | Criar alerta de **erros novos** no Sentry por e-mail | Disparar erro de teste e confirmar o e-mail. O envio já foi validado pela issue **TERVIAN-1**; o alerta por e-mail ainda não foi confirmado | Dono do produto         | [ ] |
| 1.5 | **Executar e documentar o restore** do backup diário | Seguir `.notes/lgpd-operacao.md` §4: restaurar em projeto descartável, **nunca em produção**, validar contagens e abrir `/hoje` + `/painel` no banco restaurado | Dono do produto + Dev   | [ ] |
| 1.6 | Confirmar backup diário ativo e retenção no Supabase | Painel → Database → Backups; anotar data/hora da conferência em `lgpd-operacao.md` | Infra / Dono do produto | [ ] |
| 1.7 | Ativar monitor de uptime (meta **99,5%**) com alerta | Vercel ou Checkly apontando para `/login` e `/hoje`; alerta por e-mail/WhatsApp | Dev / Infra             | [ ] |
| 1.8 | Recriar o Supabase na região **São Paulo** | Hoje está em `us-east-1`; sem dados reais, basta trocar `DATABASE_URL`/`DIRECT_URL` (ver `000`) | Dono do produto + Dev   | [ ] |
| 1.9 | `privacidade@tervian.dev` com responsável real | Redirecionamento configurado e pessoa designada | Dono do produto         | [ ] |
| 1.10 | Termos e política revisados pelo jurídico | `/termos` e `/privacidade`; registrar data da revisão | Jurídico                | [ ] |
| 1.11 | Equipe sabe onde está `lgpd-operacao.md` e como atender um titular | Compartilhar o documento e ensaio de exportação/exclusão | Dono do produto         | [ ] |

**Evidências:** cada item concluído deve deixar rastro — valor de env (sem segredo), screenshot do alerta, data/tamanho do backup, contagens conferidas e quem executou. Anexar no PR de lançamento.

---

## 2. Validação técnica pendente (medir, não implementar)

| #   | Item | Como medir / critério | Responsável | OK  |
| --- | ---- | --------------------- | ----------- | --- |
| 2.1 | Lighthouse ≥ 90 nas telas principais | Chrome DevTools ou CLI; incluir PWA instalável | Dev         | [ ] |
| 2.2 | “Hoje” em **4G simulado com 200 tarefas < 2 s** | DevTools com throttling; o cenário já existe em `e2e/performance.spec.ts` + `e2e/seed-perf.ts` | Dev         | [ ] |
| 2.3 | Teste manual em **Android intermediário real** | Instalar pela tela inicial, abrir `/hoje`, WhatsApp → concluir → próxima ação, com uma mão só | Dev / Dono  | [ ] |
| 2.4 | Teste manual em **iPhone** | Mesmo fluxo do item 2.3; conferir splash, ícone e teclados | Dev / Dono  | [ ] |
| 2.5 | Auditoria de responsividade em **360–430 px** | Revisar as 7 telas do PRD; sem zoom, sem overflow horizontal (o snippet de embed já foi corrigido na 019) | Dev         | [ ] |
| 2.6 | Cobertura de ~80% em `server/services/` | Instalar `@vitest/coverage-v8`, adicionar script e medir; hoje o Vitest não gera relatório | Dev         | [ ] |
| 2.7 | Endurecer `getProductMetrics` | Adicionar `assertAdmin` dentro do serviço — hoje a barreira é só a página `/painel/metricas` | Dev         | [ ] |
| 2.8 | Rodar suíte completa na `master` final | `format:check`, `lint`, `typecheck`, `test`, `build`, `e2e` — todos verdes (os números atuais estão em `explicacao.md` §18) | Dev         | [ ] |

> **Atenção às medições e à suíte (2.2 e 2.8):** localmente o teste de importação de 5.000 linhas e os testes de integração falham por credenciais do pooler remoto. Rodar com `DATABASE_URL` local (Postgres) antes de chamar qualquer resultado de regressão.

---

## 3. Já está verde — não refazer

- [x] Isolamento entre contas no CI (`tests/integration/tenant-isolation.test.ts`).
- [x] 207 testes (29 arquivos: 21 unitários + 8 de integração) e 8 specs E2E em mobile + desktop.
- [x] Migrations aplicadas em produção (`add_public_form_settings` e `add_account_terms`).
- [x] `DATABASE_URL`/`DIRECT_URL` corrigidos na Vercel e cadastro real validado em produção.
- [x] Auditoria de produção em 0 vulnerabilidades (`npm audit --omit=dev --omit=optional`).
- [x] Termos, política, exportação JSON e exclusão LGPD implementados no código.
- [x] Sentry com SDK oficial em produção (PR #35, 08/12) — falta só sourcemaps (`SENTRY_AUTH_TOKEN`).
- [x] Kill-switch de cadastro ativo: `/cadastro` mostra “Cadastros fechados” (`SIGNUPS_ENABLED=false`).
- [x] PostHog com a chave de produção no build, `api_host: "/ingest"` e proxy same-origin respondendo (08/12).

---

## 4. Depois desta tarefa (não é bloqueio)

O checklist completo da tarefa `016` ainda inclui: entrevistas, protótipo testado, baseline de 30 dias, onboarding de 3 empresas e 3 semanas de piloto. O MVP+ (`015`) só entra quando ≥ 70% dos vendedores usarem em dias úteis **e** ≥ 2 empresas disserem que não voltariam para a planilha.

---

## ✅ Critério de aceite

Todos os checkbox das seções 1 e 2 marcados, com evidência anexada ao PR de lançamento e nenhum bug de isolamento conhecido aberto.

**Definição de pronto:** os 11 bloqueios operacionais resolvidos + as 8 validações executadas + suíte verde na `master` final.
