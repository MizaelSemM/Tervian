# ✅ TODO — CRM de Follow-up para Pequenas Equipes de Vendas (MVP)

**Fonte:** [PRD – CRM de Follow-up para Pequenas Equipes de Vendas (MVP)](<../PRD – CRM de Follow-up para Pequenas Equipes de Vendas (MVP).md>)
**Atualizado em:** 10/12/2026 · **Fase atual:** 3 — Qualidade e lançamento · **Prazo recalibrado: ~6–8 semanas** (ritmo ~20–25h/semana)

---

## 🧭 Norte do MVP (leia antes de qualquer tarefa)

- **Tese:** o vendedor ganha valor no primeiro dia — ele abre o app e sabe **quem chamar e por quê**.
- **Métrica norte:** negócios com **próxima ação agendada e executada no prazo**.
- **Escopo congelado:** só P0 entra no MVP. Item novo só entra trocando por outro item (risco nº 5 do PRD).
- **Prioridade:** P0 = obrigatório para lançar · P1 = MVP+ (`015`) · P2 = fase posterior.

### ✅ Decisões fechadas em 17/10/2026 (ver `000`)

Better Auth (scrypt) · Supabase Postgres **São Paulo** + Vercel **gru1** · multi-tenant desde o dia 1 · lead do formulário → responsável padrão configurável · segmento genérico até as entrevistas · jobs via Vercel Cron.

---

## ⏳ Em Progresso

- [ ] **023 · Landing pública e preparação para pagamento** → [023-landing-publica.md](023-landing-publica.md) — etapas 1 a 4 entregues; faltam a costura de billing e os eventos de analytics sem PII
- [ ] **016 · Lançamento e piloto** → [016-lancamento-piloto.md](016-lancamento-piloto.md) — checklist `021` concluído em 09/12; faltam as entrevistas, o baseline de 30 dias, 3 empresas e 3 semanas de piloto

> ⚠️ **Revisão de 13/11/2026:** o quadro marcava 008–011 como concluídas, mas 009 e 010 ainda tinham critérios de aceite abertos. 009 e 010 foram fechadas; 008 e 011 já estavam implementadas.
> Migration nova da 010 (`add_public_form_settings`) precisa ser aplicada no Supabase com `npm run db:migrate`.
> Migrations no Supabase: usar `npm run db:migrate` (create-only + deploy) — o pooler não suporta o shadow database do `migrate dev` (ver 002).

## ⏸️ Aguardando terceiros (não bloqueia código)

- [ ] **001 · Fundação: repositório, stack e infra mínima** → [001-fundacao-setup.md](001-fundacao-setup.md)
  - [x] Scaffold Next.js 16 + TypeScript + Tailwind + ESLint
  - [x] Git + README do projeto + marca (pt-BR)
  - [x] Prettier + ESLint integrados (scripts `format`/`format:check`)
  - [x] Validação de env com Zod (`lib/env.ts`) + `.env.example` + `.gitignore` ajustado
  - [x] Configs de teste criadas (`vitest.config.ts` + `playwright.config.ts`)
  - [x] Dependências instaladas (npm muito lento nesta máquina — ~40min no total)
  - [x] **Prisma 7.10.1** (CLI+client, exato) + `@prisma/adapter-pg` + `pg` + singleton em `lib/prisma.ts`
  - [x] `prisma init` + `prisma generate` validados (client gerado em `lib/generated/prisma`)
  - [x] shadcn/ui inicializado + 8 componentes base (button, input, label, card, skeleton, sonner, badge, separator)
  - [x] Build de produção, lint e typecheck passando
  - [x] CI (GitHub Actions) com Postgres efêmero, migrations, lint, typecheck, testes e build
  - [x] Vercel + Sentry + PostHog → conectados e publicados em 08/12
  - [ ] Resend → conta + domínio verificado para e-mails reais de convite/reset (em dev o link cai no console)
  - [x] Supabase: projeto recriado em **São Paulo** e strings `DATABASE_URL`/`DIRECT_URL` trocadas em 09/12 (ver `000` e checklist `021`, item 1.8)
- [ ] **picomatch (dev/build)** — aguardando versão corrigida para a ReDoS GHSA-fc5q-39xc-vjpf; o PR upstream #194 segue aberto e não há release corrigido. Auditoria de produção (`--omit=dev --omit=optional`) está em 0; detalhes no `018`.

---

## 📋 Backlog (Próximas Tarefas)

### Bloco 3 — CRM essencial *(semana 2–3)*

- [x] **005 · Contatos e captura rápida de lead** (RF-10, RF-13, RF-14) → [005-contatos-e-captura.md](005-contatos-e-captura.md)
- [x] **006 · Funil e negócios: kanban + lista** (RF-20..RF-23) → [006-funil-kanban-negocios.md](006-funil-kanban-negocios.md)

### Bloco 4 — Diferencial do produto ⭐ *(semana 3–5)*

- [x] **007 · Motor de follow-up + tela "Hoje"** (RF-30..RF-32, US-01, US-02) → [007-motor-followup-tela-hoje.md](007-motor-followup-tela-hoje.md)

### Bloco 5 — Contexto e entradas *(semana 5)*

- [x] **008 · Histórico, notas e busca global** (RF-40..RF-42) → [008-historico-notas-busca.md](008-historico-notas-busca.md)
- [x] **009 · Importação de CSV** (RF-11, US-06) → [009-importacao-csv.md](009-importacao-csv.md) — lotes de 100 linhas com progresso, decisão de duplicado e fixture de 5.000 linhas
- [x] **010 · Formulário público de captura** (RF-12) → [010-formulario-publico.md](010-formulario-publico.md) — slug/ativação/título/mensagem/responsável, embed + QR e prévia ao vivo

### Bloco 6 — Gestor *(semana 5–6)*

- [x] **011 · Painel do gestor** (RF-50..RF-52, US-04, US-05) → [011-painel-gestor.md](011-painel-gestor.md)

### Bloco 7 — Qualidade do MVP *(semana 6–7)*

- [x] **012 · PWA, mobile-first e UX de um clique** → [012-pwa-ux-mobile.md](012-pwa-ux-mobile.md) — ✅ 09/12: Lighthouse/4G e testes em Android/iPhone validados
- [x] **013 · Segurança, LGPD e observabilidade** → [013-seguranca-lgpd-observabilidade.md](013-seguranca-lgpd-observabilidade.md) — ✅ 09/12: eventos, alerta, restore, uptime e sourcemaps confirmados


### Bloco 8 — Lançamento *(semana 7–8)*

- [ ] **023 · Landing pública + costura de billing** → [023-landing-publica.md](023-landing-publica.md) — rotas, SEO e seções entregues em 10/12
- [ ] **016 · Lançamento e piloto** (critérios da seção 19, 3 empresas) → [016-lancamento-piloto.md](016-lancamento-piloto.md)

### Depois do MVP

- [ ] **015 · Backlog MVP+ (P1) e Fase 2** — cadências, alertas de parados, templates, exportação, Google login → [015-mvp-plus-p1.md](015-mvp-plus-p1.md) · 5 itens entregues (017 + 019 + 020): RF-24, RF-25, RF-53, RF-54 e RF-36

---

## ✅ Concluído

- [x] 17/10/2026 — Análise do PRD e mapeamento P0 / P1 / P2
- [x] 17/10/2026 — Estrutura de gerenciamento de tarefas criada em `.notes/` (este arquivo + 17 arquivos de detalhe)
- [x] 17/10/2026 — **000 · Decisões técnicas bloqueantes fechadas** (Better Auth, Supabase SP, multi-tenant, atribuição de lead, segmento, jobs)
- [x] 17/10/2026 — Scaffold do app (Next.js 16 + TS + Tailwind + ESLint) + marca e README
- [x] 17/10/2026 — **Fundação de código completa**: Prisma 7.10.1 + adapter pg + singleton, shadcn/ui (8 componentes), env com Zod, Vitest/Playwright configurados, Prettier — build/lint/typecheck verdes (commit de checkpoint)
- [x] 17/10/2026 — **002 · Modelo de dados concluída**: schema com 12 tabelas + enums + índices, migration inicial aplicada no Supabase, seed idempotente (conta demo: 12 contatos/negócios + 13 tarefas), telefone E.164 com 13 testes verdes
- [x] 17/10/2026 — **004 · Isolamento multi-tenant concluída**: client de tenant (`$extends`) com `account_id` automático, contexto por request (AsyncLocalStorage), SQL cru bloqueado no lint, regressão estrutural do schema — 15 testes novos (28 verdes no total)
- [x] 17/10/2026 — **003 · Auth, contas, papéis e convites concluída**: Better Auth 1.7.10 (sessão em cookie, scrypt, rate limit), cadastro cria conta + Admin, convites com link copiável e uso único, reset de senha ponta a ponta, `/equipe` com desativar/reativar, proxy otimista + `requireAuth`/`requireRole` — 25 testes novos (53 verdes no total), build Cache Components ✓
- [x] 23/10/2026 — **005 · Contatos e captura rápida concluída**: `createLead()` transacional (contato + negócio “Novo” + tarefa “Primeiro contato” para hoje + timeline), funil padrão criado no cadastro e garantido para contas antigas, `/contatos` com busca/paginação, edição, exclusão lógica com limpeza de negócios abertos e WhatsApp/ligar em lista e detalhe — 21 testes novos (74 verdes no total), build/lint/typecheck ✓
- [x] 24/10/2026 — **006 · Funil e negócios concluída**: kanban com dnd-kit + Server Action otimista, lista mobile/paginada e alternador de visão, cards com valor/contato/responsável/previsão/dias sem atividade/próxima ação, mover etapa com timeline e próxima ação obrigatória, fechamento ganho (valor final) e perdido (motivo obrigatório), detalhe com timeline/tarefas/notas e “Adiar 1 dia” com desfazer, isolamento de vendedor na query — 31 testes novos (105 verdes no total), typecheck/lint/build e verificação manual em produção ✓
- [x] 30/10/2026 — **007 · Motor de follow-up + tela “Hoje” concluída**: raiz do app vira a fila do dia, fuso da conta (com horário de verão), atrasadas/hoje/concluídas, WhatsApp/ligar/concluir com alvos grandes, resultado + próxima ação em 2 toques, conclusão otimista, filtro por vendedor para admin, follow-up transacional e fechamento ganho/perdido preservando a tarefa concluída — 27 testes novos (132 verdes no total), “Hoje” com 200 tarefas em < 2s, typecheck/lint/build ✓
- [x] 07/11/2026 — **008 · Histórico, notas e busca global concluída**: timeline imutável com `logEvent()`, notas rápidas com edição/exclusão, busca global por nome/telefone com Ctrl/Cmd+K, resultados com negócios abertos e WhatsApp, atalho para criar lead — implementação no `master`; checkboxes do arquivo de detalhe serão fechados na revisão de aceite
- [x] 08/11/2026 — **011 · Painel do gestor concluída**: KPIs de funil, previsão ponderada, negócios parados, sem próxima ação, atividade por vendedor, filtros de período/parados e reatribuição em lote na carteira — implementação no `master`; checkboxes do arquivo fechados na revisão de aceite
- [x] 13/11/2026 — **010 · Formulário público concluída**: slug configurável (`/f/<slug>` com fallback para o id), ativar/desativar, título/mensagem de agradecimento, responsável padrão, WhatsApp pós-envio, snippet de embed, QR local e prévia ao vivo em `/configuracoes`; lead cai na tela “Hoje” via `createLead()` — 10 testes unitários novos (90 verdes)
- [x] 13/11/2026 — **009 · Importação de CSV concluída**: lotes de 100 linhas via Server Action com barra de progresso e cancelamento, mapeamento automático de colunas, Latin-1/Windows-1252, separador `;`/`,`/tab, decisão de duplicado (ignorar/atualizar/criar negócio), opção “só contatos”, relatório com CSV de erros e fixture de 5.000 linhas no CI — 6 testes novos (80 unitários verdes)
- [x] 13/11/2026 — **012 · PWA/mobile/UX — base implementada**: navegação inferior (Hoje/Funil/Contatos/Painel) com alvos de 56px, manifest + service worker (network-first e fallback `/offline`) + aviso de atualização, desfazer em concluir tarefa/adiar/mudar etapa, atalhos de data no negócio e skeletons nas listas/detalhes — faltam Lighthouse, medição em 4G e teste em aparelho real
- [x] 14/11/2026 — **013 · Segurança, LGPD e observabilidade — código implementado**: headers/CSP + noindex no proxy, termos e política em `/termos` e `/privacidade` com aceite versionado no cadastro, exportação JSON e exclusão definitiva por contato, documento de operação LGPD, Sentry/PostHog com PII higienizada (o SDK oficial do Sentry veio na 022), eventos do PRD padronizados, dashboard das 6 métricas em `/painel/metricas`, Dependabot + `npm audit` no CI — 97 testes unitários verdes; faltam credenciais, migrations, restore de backup e monitor de uptime
- [x] 14/11/2026 — **Dependabot em dia**: PRs #14–#17 mergeados (Actions e grupo minor/patch), majors de TypeScript e `@types/node` ignorados no `.github/dependabot.yml`; PRs #18, #19 e #7 fechados
- [x] 14/11/2026 — **014 · Testes e QA concluída**: 165 testes de unidade/integração e 18 E2E (14 verdes, 4 skip mobile) verdes no CI; correções de preservação do formulário, seletor `role=alert`, destino `/hoje` e `dealsCreated` da importação — cobertura mínima de `server/services/` fica como melhoria da 016
- [x] 14/11/2026 — **Cadastro em produção validado**: o `P1000` sumiu após o deploy do `master` com a env correta; um signup real criou a conta e caiu em `/hoje`, e a conta de teste foi removida em seguida
- [x] 17/11/2026 — **018 · Auditoria de dependências**: `fast-uri` 3.1.9, `typescript-eslint` 8.73.0 e auditoria de produção no CI com `--omit=optional` — produção em 0 vulnerabilidades; restam 22 avisos dev (20 do `picomatch`, sem patch publicado, e 2 do `minimatch`/`ts-morph`)
- [x] 17/11/2026 — **017 · Quick wins do MVP+ concluída**: reabrir negócio fechado com nova próxima ação e evento `deal.reopened` (RF-25), exportação CSV de contatos/negócios com proteção contra injeção e download ADMIN (RF-54), taxa de ganho e ranking de motivos de perda no painel (RF-53) — sem migration; 172 testes verdes (unidade + integração), format/lint/typecheck/build ✓
- [x] 19/11/2026 — **019 · Modelos de mensagem concluída**: cinco modelos padrão por conta (seed no cadastro + lazy para contas antigas), CRUD ADMIN em Configurações com etapa sugerida, composer com prévia editável, cópia e link `wa.me?text=` na tela “Hoje” e nos detalhes de contato/negócio (RF-36) — sem migration; 189 testes verdes + 4 E2E (mobile/desktop), format/lint/typecheck/build ✓
- [x] 20/11/2026 — **020 · Editar etapas do funil concluída**: ADMIN renomeia, reordena e ajusta a probabilidade das etapas em Configurações; primeira etapa passa a ser a entrada de novos leads (renomear “Novo” não quebra a captura); reordenação transacional 1..N com proteção contra formulário velho/etapa de outra conta (RF-24) — sem migration; 197 testes verdes + 2 E2E (mobile/desktop), format/lint/typecheck/build ✓
- [x] 20/11/2026 — **Chore · Identidade visual “Pauta de campo”**: tokens, Archivo, shell, Hoje, login/cadastro e Funil; telas herdadas com ajustes pontuais (PR #29 → `84c71d2`)
- [x] 21/11/2026 — **Chore · Bloqueio de novos cadastros**: flag `SIGNUPS_ENABLED` (padrão `true`) fecha só a criação de empresa em três camadas; login/reset/convites intactos (PR #30 → `c26f0b4`)
- [x] 08/12/2026 — **PostHog**: SDK no browser, proxy `/ingest`, logs OTLP no servidor e `identify` sem PII (PR #34 → `a19b122`); chave de produção configurada e redeploy validado
- [x] 08/12/2026 — **PostHog em produção**: `NEXT_PUBLIC_POSTHOG_KEY` no build, `posthog.init` com `api_host: "/ingest"` e proxy same-origin respondendo 200; eventos conferidos no Live Events em 09/12
- [x] 08/12/2026 — **022 · Sentry com SDK oficial**: projeto `tervian` criado, `@sentry/nextjs` 11.24.0 configurado (client/server/edge, tracing, replay mascarado, sourcemaps no build), `beforeSend` aplica a LGPD da 013; erro real chegou à issue TERVIAN-1; mergeado e publicado (PR #35 → `fa7f201`); `SENTRY_AUTH_TOKEN` e alerta de erros novos confirmados em 09/12
- [x] 09/12/2026 — **021 · Checklist de lançamento concluído**: 11 bloqueios operacionais + 8 validações técnicas confirmados; Preview do Sentry, alerta de erros, restore de backup, uptime, Supabase em São Paulo, `privacidade@tervian.dev`, jurídico e treinamento OK
- [x] 09/12/2026 — **012/013 fechadas**: Lighthouse/4G e testes em aparelho real; eventos no PostHog, sourcemaps com stack legível e pendências externas da 013 resolvidas
- [x] 09/12/2026 — **Cobertura e endurecimento (021, 2.6/2.7)**: `@vitest/coverage-v8` + `npm run test:coverage` (82,0% de statements / 82,8% de linhas em `server/services/`); `assertAdmin` dentro de `getProductMetrics` com teste de regressão; suíte em 217 testes (32 arquivos)
- [x] 25/12/2026 — **023 · Landing: animações de entrada e scroll** — reveal no scroll com coreografias variadas (cortina, blur, zoom, queda, pop, tilt e cascata), durações mais longas, scroll suave, microinterações e fallbacks de reduced motion/sem JS; E2E `landing-v4`, overflow e reduced motion ✓

---

## 📌 Regras deste quadro

1. Uma tarefa em "Em Progresso" por vez (ou o mínimo possível) — o foco é o diferencial do produto.
2. Tarefa só vai para "Concluído" quando o critério de aceite do arquivo de detalhe for atendido.
3. P1 nunca entra no MVP sem trocar por um item P0.
4. Toda decisão técnica relevante é registrada no `000`.
