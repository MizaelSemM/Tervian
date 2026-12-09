# Tervian — Guia didático do CRM de follow-up

> **Este arquivo é um mapa, não um contrato.** Ele explica o que o código faz **hoje**, por que foi feito assim e onde mexer. Se o texto e o código divergirem, **o código vence** — e a divergência é um bug desta documentação.
>
> **Frase que resume o produto:** todo negócio aberto tem **uma próxima ação com data e dono**, e o sistema não deixa isso se perder.

|                     |                                                        |
| ------------------- | ------------------------------------------------------ |
| **Data da análise** | 09/12/2026                                             |
| **Base**            | `master` @ `bbd0dc2` (PRs #28–#37)                     |
| **Idioma**          | produto em português do Brasil; código em inglês       |
| **Para quem**       | quem vai manter, revisar, testar ou conhecer o projeto |

**Como ler:** as seções 1–4 dão o mapa; 5–7 são os alicerces (dados, isolamento e login); 8–16 percorrem o produto; 17 é a identidade visual; 18–22 fecham com qualidade, decisões, status e apêndices. Se tiver 5 minutos, leia o mapa abaixo e o [Fechamento](#fechamento).

---

## Mapa em uma página

```text
 ③ COMO O VENDEDOR TRABALHA                     ④ COMO O SISTEMA PROTEGE
 ┌────────────────────────────────┐             ┌──────────────────────────────┐
 │ HOJE — "quem eu chamo agora?"  │             │ 1. cookie?        → proxy.ts │
 │  atrasadas primeiro            │             │ 2. sessão real?   → requireAuth│
 │  WhatsApp / Ligar / Mensagem   │             │ 3. qual conta?    → withSession│
 │  Concluir em 2 toques          │             │ 4. filtro account → tenantDb │
 └───────────────┬────────────────┘             └──────────────────────────────┘
                 │ resultado + próxima data
                 ▼
 ┌──────────────────────────────────────────────────────────────────────────┐
 │  ganhou → WON     perdeu → LOST (com motivo)     segue → nova tarefa      │
 └───────────────────────────────┬──────────────────────────────────────────┘
                                 ▼
                    timeline: o passado fica registrado
```

```text
 ① ONDE O LEAD ENTRA          ② O QUE ACONTECE SEMPRE (createLead)
 ┌───────────────────┐        ┌──────────────────────────────────────────┐
 │ /contatos/novo    │        │ 1 contato   (telefone é a chave)         │
 │ importação CSV    │───────►│ 2 negócio   (na 1ª etapa do funil)       │
 │ /f/[slug] público │        │ 3 tarefa    (primeiro contato, para já)  │
 └───────────────────┘        │ 4 evento    (deal.created)               │
                              └──────────────────────────────────────────┘
                                        │ tudo em UMA transação
                                        ▼
                          o lead já aparece em "Hoje"
```

**Regra de ouro:** o navegador manda _intenção_ (“concluí esta tarefa”), nunca _verdade_ (“esta conta é a minha, este é o dono, este é o status”). Quem decide é o servidor.

---

## Sumário

1. [O produto](#1-o-produto)
2. [A stack e por que ela foi escolhida](#2-a-stack-e-por-que-ela-foi-escolhida)
3. [Mapa do repositório](#3-mapa-do-repositório)
4. [Arquitetura e ciclo de uma requisição](#4-arquitetura-e-ciclo-de-uma-requisição)
5. [Modelo de dados](#5-modelo-de-dados)
6. [Isolamento multi-tenant](#6-isolamento-multi-tenant)
7. [Autenticação, contas, papéis e convites](#7-autenticação-contas-papéis-e-convites)
8. [Captura de lead](#8-captura-de-lead)
9. [Funil, kanban e negócios](#9-funil-kanban-e-negócios)
10. [Motor de follow-up e a tela “Hoje”](#10-motor-de-follow-up-e-a-tela-hoje)
11. [Timeline, notas e busca global](#11-timeline-notas-e-busca-global)
12. [Importação de CSV](#12-importação-de-csv)
13. [Formulário público de captura](#13-formulário-público-de-captura)
14. [Painel do gestor e métricas](#14-painel-do-gestor-e-métricas)
15. [LGPD, segurança e observabilidade](#15-lgpd-segurança-e-observabilidade)
16. [PWA, mobile-first e fuso horário](#16-pwa-mobile-first-e-fuso-horário)
17. [Identidade visual “Pauta de campo”](#17-identidade-visual-pauta-de-campo)
18. [Testes, qualidade e CI](#18-testes-qualidade-e-ci)
19. [Decisões transversais e o porquê](#19-decisões-transversais-e-o-porquê)
20. [O que está pronto, o que é P1 e o que falta](#20-o-que-está-pronto-o-que-é-p1-e-o-que-falta)
21. [Glossário](#21-glossário)
22. [Apêndices](#22-apêndices)

---

## 1. O produto

### 1.1 O problema, em três linhas

Pequenas equipes de vendas brasileiras guardam leads em planilha, caderno, WhatsApp e memória. O lead esfria **porque ninguém lembrou de chamar de novo**. O PRD chama isso de “buraco do follow-up”.

> Não falta contato. Falta **próxima ação com data e dono**.

O Tervian não quer ser um CRM completo. Ele faz uma coisa muito bem: **dizer ao vendedor quem chamar agora, por qual canal e por quê** — e mostrar ao gestor que isso está acontecendo.

### 1.2 A tese

> O vendedor ganha valor no primeiro dia: abre o app e já sabe **quem chamar e por quê**.

Tudo converge para a tela **“Hoje”**:

- lead novo → negócio + tarefa de primeiro contato **para agora**;
- negócio aberto → sempre com **uma próxima ação** (data + tarefa);
- concluir → exige **resultado + próxima ação**, ou um desfecho (ganho/perdido);
- a fila abre com atrasadas primeiro, WhatsApp e ligação a um toque;
- o gestor vê o que está parado sem pedir relatório.

A métrica norte não é “número de leads”: é **negócios com próxima ação agendada e executada no prazo**.

### 1.3 Quem usa o quê

| Persona          | Papel    | Enxerga                                     | Pode fazer                                                                             |
| ---------------- | -------- | ------------------------------------------- | -------------------------------------------------------------------------------------- |
| Vendedor(a)      | `SELLER` | Só os próprios contatos, negócios e tarefas | Capturar, mover, concluir, anotar, importar, usar mensagens prontas                    |
| Administrador(a) | `ADMIN`  | Toda a equipe                               | Tudo acima + convites, papéis, funil, mensagens, formulário público, LGPD, CSV, painel |

O recorte do vendedor acontece no **`where` de cada consulta** (`ownerScope` em `lib/access.ts`), não escondendo botão na tela. **Esconder botão não é autorização.**

### 1.4 As jornadas que o código implementa

```text
 1. criar empresa → funil + motivos + mensagens + primeiro ADMIN
 2. capturar lead em < 20 s → contato + negócio + tarefa + evento
 3. trabalhar a fila do dia → atrasadas, hoje, concluir, desfazer, mensagem pronta
 4. gerenciar o funil → kanban/lista, mover etapa, ganho/perdido, REABRIR (P1 ✓)
 5. importar CSV → prévia, lotes de 100, relatório, base legal
 6. link público → /f/[slug] configurável e responsável padrão
 7. ver o todo → painel, carteira, métricas, conversão e motivos (P1 ✓)
 8. cumprir LGPD → termos, JSON, CSV (P1 ✓), exclusão com auditoria
 9. configurar → editar etapas (P1 ✓) e modelos de mensagem (P1 ✓)
```

Itens marcados com ✓ saíram do P1 e já estão na `master` (tarefas 017, 019 e 020).

### 1.5 O que o produto deliberadamente **não** faz

- Não integra WhatsApp Business API: os botões abrem `wa.me`.
- Não envia mensagens sozinho nem roda cadências automáticas; `CadenceRule` existe no schema, sem executor.
- Não tem múltiplos funis, propostas, comissões ou previsão contábil.
- Não tem push real; o PWA cuida só de assets e de uma página de fallback.
- Não faz “desfazer” de fechamento — reabrir hoje é uma ação explícita com data nova (tarefa 017).

Essas são fronteiras de escopo, não esquecimentos. O que sobrou do P1 está na [seção 20](#20-o-que-está-pronto-o-que-é-p1-e-o-que-falta).

---

## 2. A stack e por que ela foi escolhida

### 2.1 As peças

| Camada          | Tecnologia                                | Por que entrou                                                             |
| --------------- | ----------------------------------------- | -------------------------------------------------------------------------- |
| Framework       | **Next.js 16.4.6** (App Router)           | RSC + Server Actions sem API manual; deploy na Vercel                      |
| UI              | **React 19.3**                            | `useOptimistic`, `useActionState`, `useTransition` para ações de um clique |
| Linguagem       | **TypeScript 5.x**                        | contrato entre UI, actions e serviços                                      |
| Estilo          | **Tailwind 4**, shadcn, Base UI, lucide   | mobile-first; componentes acessíveis prontos                               |
| Tipografia      | **Archivo** variável                      | identidade “Pauta de campo” (antes era Geist Sans)                         |
| ORM             | **Prisma 7.10.1** + `@prisma/adapter-pg`  | schema, migrations, tipos gerados em `lib/generated/prisma`                |
| Banco           | **PostgreSQL** (Supabase)                 | transações, `groupBy`, índices                                             |
| Auth            | **Better Auth** 1.7.22                    | scrypt, cookies, reset, hooks de criação                                   |
| Validação       | **Zod 4.6**                               | mesmo schema no client (feedback) e no servidor (verdade)                  |
| Kanban          | **@dnd-kit/core**                         | arrastar acessível sem biblioteca de kanban                                |
| Gráficos        | **Recharts**                              | barras do painel e ranking de motivos de perda                             |
| E-mail          | **Resend** via HTTP                       | convite e reset; sem SDK                                                   |
| Observabilidade | **Sentry** (SDK) + **PostHog** (SDK/HTTP) | erros com tracing/replay e eventos de produto com PII higienizada          |
| Testes          | **Vitest 5.1** + **Playwright 1.65**      | unit/integração e E2E mobile + desktop                                     |
| CI/CD           | **GitHub Actions** + Vercel               | Postgres efêmero, migrations, testes, build, deploy                        |

### 2.2 Next 16: o que mudou na prática

- **`proxy.ts` substitui `middleware.ts`.** Exporta `proxy(request)`. Roda em tudo menos `/api/*`, assets do Next e arquivos com ponto no caminho.
- **`cacheComponents: true` + `partialPrefetching: true`.** Área autenticada declara `export const instant = false` para bloquear no servidor e não piscar dados velhos.
- **Server Actions** são o transporte padrão de mutação. Não existe `fetch("/api/...")` para criar lead ou concluir tarefa.
- **`next typegen`** faz parte do `typecheck`: os tipos de rota são gerados, não versionados.
- **Turbopack** é o bundler de `dev` e `build`, com a regra de CSS da Tailwind 4 em `next.config.ts`.

### 2.3 Prisma 7, driver adapter e o limite de conexões

O Prisma 7 exige um **driver adapter**. Aqui existem dois clients:

```text
prismaBase  → client de SISTEMA (auth, signup, seed, slug público, LGPD)
tenantDb()  → client de DOMÍNIO (injeta accountId em toda consulta)
```

Em `lib/prisma.ts` o adapter foi ajustado na tarefa de pool (commit `9b612bf`):

```ts
const adapter = new PrismaPg({
  connectionString: env.DATABASE_URL,
  max: 3, // no máximo 3 conexões por instância
  idleTimeoutMillis: 10_000, // fecha conexão ociosa em 10 s
  connectionTimeoutMillis: 5_000,
});
```

**Por que isso importa?** O banco é um pooler remoto. Sem limite, cada reload do dev e cada worker de teste abria conexões novas até esgotar o pool. O singleton em `globalThis` já evitava repetir o client no hot reload; o `max: 3` completa a proteção.

### 2.4 Por que Supabase + Vercel

- Usuários brasileiros: functions em `gru1` e banco em `sa-east-1` (São Paulo) desde 09/12 — ver checklist `021`, item 1.8.
- Pouco time: backups, painel SQL e pooler gerenciados.
- **Tradeoff:** o pooler não suporta o _shadow database_ do `prisma migrate dev`. O comando oficial é:

```bash
npm run db:migrate   # = migrate dev --create-only && migrate deploy
```

### 2.5 Por que Better Auth

- Credenciais com hash **scrypt**, cookies, reset e rate limit prontos.
- Hooks (`user.create.before`, `session.create.before`) injetam `accountId` e `role` no cadastro e barram usuário desativado.
- A tabela de credenciais se chama `AuthAccount` (`auth_accounts`) para não colidir com a nossa `Account` (tenant). Atenção: `AuthAccount.accountId` é o id do **provedor**, não da conta Tervian.

### 2.6 Por que Sentry/PostHog mudaram de abordagem (tarefa 022)

Na 013, telemetria era só `fetch` (fire-and-forget). A 022 trocou os **erros** pelo **SDK oficial do Sentry** (`@sentry/nextjs` 11.24): breadcrumbs, tracing, Session Replay com texto/mídia mascarados e sourcemaps. No browser, o **PostHog** usa `posthog-js` para `identify` e `capture_exception`; no servidor, os eventos de produto continuam saindo por HTTP e os logs por OTLP (`lib/posthog-logger.ts`). O `lib/privacy.ts` segue como barreira: o `identify` só recebe `role` e `account_id` (nome/e-mail nunca entram) e o `beforeSend` do Sentry aplica o mesmo scrub.

**Tradeoff:** o SDK do Sentry pesa no bundle e a telemetria pode falhar, mas nunca derruba o fluxo de negócio (o envio é best-effort). As métricas do painel **não dependem** do PostHog.

### 2.7 Por que não há Redis, fila ou worker

Volume de piloto. O rate limit do formulário é um `Map` em memória e a importação é fatiada no cliente. Troca futura: Redis/Upstash + Vercel Cron (seção 20).

---

## 3. Mapa do repositório

### 3.1 Árvore resumida (com o que entrou recentemente)

```text
Tervian/
├── app/
│   ├── (app)/
│   │   ├── hoje/             # fila do dia + composer de mensagens
│   │   ├── negocios/         # kanban, lista, detalhe (inclui deal-reopen.tsx)
│   │   ├── contatos/         # lista, captura, detalhe, importação
│   │   ├── painel/           # dashboard, carteira, métricas + lost-reasons-chart.tsx
│   │   ├── configuracoes/    # form público, LGPD, CSV
│   │   │                     # + pipeline-stages-settings.tsx (020)
│   │   │                     # + message-templates-settings.tsx (019)
│   │   │                     # + pipeline-actions.ts / template-actions.ts
│   │   ├── layout.tsx        # header 64px, AppNav, GlobalSearch, analytics
│   │   └── global-search.tsx
│   ├── (auth)/               # login, cadastro, reset, convite (split cobalto)
│   ├── f/[slug]/             # formulário público
│   ├── api/export/csv/       # RF-54: exportação CSV (ADMIN)
│   ├── api/lgpd/export/      # exportação JSON
│   ├── globals.css           # tokens “Pauta de campo” (claro/escuro)
│   ├── global-error.tsx      # Sentry + PostHog no erro do layout raiz
│   ├── layout.tsx            # Archivo, PWA, toaster
│   └── manifest.ts
├── components/
│   ├── brand.tsx             # NOVO: palavra-marca Tervian
│   ├── app-nav.tsx           # NOVO: navegação desktop com item ativo
│   ├── message-composer.tsx  # NOVO: “Mensagem pronta” (dialog nativo)
│   ├── mobile-nav.tsx        # alvos de 64px + indicador cobalto
│   └── ui/
├── lib/
│   ├── prisma.ts             # prismaBase + limite de pool
│   ├── tenant-*.ts, session.ts, access.ts
│   ├── csv.ts                # NOVO: gerador de CSV (RF-54)
│   ├── message-template.ts   # NOVO: {nome}/{empresa}/{vendedor}
│   ├── pipeline.ts           # NOVO: limites de etapas (020)
│   ├── import.ts, dashboard.ts, timezone.ts, privacy.ts, analytics.ts ...
│   ├── sentry.ts             # beforeSend: scrub de PII nos eventos
│   ├── posthog-logger.ts     # logs do servidor via OTLP
│   ├── analytics-identity.ts # identify do browser só com role/account_id
│   └── schemas/              # Zod: + message-template.ts e pipeline.ts
├── server/
│   ├── services/             # followup, deals, leads, import, export (NOVO),
│   │                         # message-templates (NOVO), pipeline, dashboard, metrics ...
│   ├── signup.ts, signup-gate.ts, invites.ts, team.ts, errors.ts
├── instrumentation.ts         # Sentry Node/Edge + log OTLP do PostHog
├── instrumentation-client.ts  # Sentry browser + SDK do PostHog
├── sentry.server.config.ts / sentry.edge.config.ts
├── prisma/schema.prisma       # 16 models + 5 enums (sem migration nova desde 010)
├── tests/unit/                # 21 arquivos
├── tests/integration/         # 8 arquivos
├── e2e/                       # 8 specs (novos: message-templates, pipeline-stages)
└── .github/workflows/ci.yml
```

### 3.2 A regra das camadas

```mermaid
flowchart TD
    UI["app/ + components/<br/>rotas, actions, tela"] -->|chama| SVC["server/services/<br/>regras de negócio"]
    SVC -->|usa| LIB["lib/<br/>regras puras, Zod, infra"]
    SVC -->|consulta| DB["tenantDb() / prismaBase"]
    DB --> PG[("PostgreSQL")]
    LIB -. "não importa server/" .-> SVC
```

Em palavras:

- **`app/`** valida a forma (Zod), abre sessão e chama um serviço. **Não contém regra de negócio.**
- **`server/`** decide e retorna dados tipados. **Não conhece JSX.**
- **`lib/`** são funções puras: rodam em teste, client ou servidor.
- **`components/`** é UI: recebe dados prontos e chama Server Actions.
- **`lib/generated/prisma`** é artefato: só o `prisma generate` escreve ali.

### 3.3 Onde cada assunto mora

| Assunto                 | Ponto de entrada                                  | Regra central                                               |
| ----------------------- | ------------------------------------------------- | ----------------------------------------------------------- |
| Sessão                  | `lib/session.ts`                                  | `requireAuth` consulta o banco; `withSession` abre o tenant |
| Isolamento              | `lib/tenant-prisma.ts`                            | Toda query de domínio passa por `tenantDb()`                |
| Captura de lead         | `server/services/leads.ts`                        | `createLead()` é o único caminho                            |
| Follow-up               | `server/services/followup.ts`                     | `completeTask()` é transacional                             |
| Fechamento / reabertura | `server/services/deals.ts`                        | `applyDealCloseInTransaction` e `reopenDeal`                |
| Etapas do funil         | `server/services/pipeline.ts`                     | `updatePipelineStages()` (020)                              |
| Mensagens prontas       | `server/services/message-templates.ts`            | 5 padrões por conta (019)                                   |
| CSV de saída            | `lib/csv.ts` + `server/services/export.ts`        | ADMIN, `;`, BOM, escape (017)                               |
| Histórico               | `server/services/timeline.ts`                     | `logEvent()` só insere                                      |
| CSV de entrada          | `lib/import.ts` + `server/services/import.ts`     | parse no servidor, lote de 100                              |
| Painel                  | `server/services/dashboard.ts`                    | agregação no banco + resumo                                 |
| LGPD                    | `app/api/lgpd/export` + `server/services/lgpd.ts` | JSON do titular; `purgeContact` apaga de verdade            |

---

## 4. Arquitetura e ciclo de uma requisição

### 4.1 As quatro barreiras

Toda requisição autenticada passa por quatro portões, nesta ordem:

```mermaid
flowchart TD
    A["Navegador<br/>cookie de sessão"] --> B["1. proxy.ts<br/>o cookie existe?"]
    B -->|não| B1["redirect /login"]
    B -->|sim| C["2. requireAuth()<br/>sessão REAL no banco"]
    C -->|inválida| C1["redirect /login"]
    C -->|ok| D["3. withSession()<br/>accountId + userId + role no ALS"]
    D --> E["4. tenantDb()<br/>inja accountId em toda query"]
    E --> F[("PostgreSQL")]
```

**Por que quatro?**

1. **Proxy** é barato e melhora a UX. Cookie pode ser forjado ou expirado, então ele **não decide nada**.
2. **`requireAuth`** é a validação real. É memoizada por request com `React.cache`: layout, página e actions compartilham uma leitura.
3. **`withSession`** garante que o domínio nunca receba `accountId` vindo do cliente.
4. **`tenantDb`** é a rede de segurança final: esqueceu um filtro? A extensão injeta.

### 4.2 Exemplo: abrir `/hoje`

```text
GET /hoje
 ├─ proxy.ts .......................... sem cookie? → /login?redirect=/hoje
 │                                      com cookie? → next() + headers de segurança
 ├─ (app)/layout.tsx (instant = false)
 │   └─ requireAuth() → getSession() no banco → user ativo + conta + papel
 │      └─ trackEvent("user_opened_app")   ( só analytics )
 ├─ (app)/hoje/page.tsx
 │   └─ withSession(session =>
 │        getToday({ actingUser, ownerId })
 │          ├─ fuso da conta
 │          ├─ vendedores disponíveis
 │          ├─ tarefas: não concluídas, dueAt < amanhã, negócio OPEN
 │          ├─ contagem de concluídas hoje
 │          └─ motivos de perda + mensagens prontas
 │        → <TodayView data={...} /> )
 └─ RSC → HTML + hidratação no client
```

A página **não busca tudo e filtra no navegador**. `getToday` já devolve a fila pronta. Não existe endpoint `/api/tasks`: **a página é a API**.

### 4.3 Exemplo: concluir uma tarefa

```mermaid
sequenceDiagram
    participant U as Usuário (TodayView)
    participant A as action /hoje
    participant S as completeTask()
    participant DB as Postgres
    U->>U: useOptimistic remove a linha na hora
    U->>A: taskId + resultado + próxima data
    A->>A: withSession + Zod revalida
    A->>S: completeTask(...)
    S->>DB: busca tarefa com dono/status
    S->>DB: transação: conclui, agenda próxima, grava eventos
    DB-->>S: ok
    S-->>A: { ok, canUndo }
    A-->>U: revalidatePath + toast com "Desfazer"
```

O cliente manda só a **intenção**. Ele não envia `accountId`, `ownerId`, `status` nem `lastActivityAt`: o servidor resolve tudo a partir da sessão, da tarefa e do negócio no banco.

### 4.4 Erros: mensagem útil, detalhe escondido

```ts
try {
  await service(...);
  return { ok: true };
} catch (error) {
  if (error instanceof AppError) return { ok: false, error: error.message };
  console.error("[contexto]", error);
  reportError(error, { route });
  return { ok: false, error: "Não foi possível ... Tente novamente." };
}
```

- Erro de **negócio** → mensagem em pt-BR, útil (“Escolha o motivo da perda.”).
- Erro de **infra** → log + mensagem genérica. Nunca vaza Prisma, rede ou variável ausente.
- O `code` do `AppError` é estável: testes e UI decidem por ele, não por texto.

### 4.5 Por que Server Actions e não uma API REST interna

Menos superfície para autenticar e versionar, tipos compartilhados, `revalidatePath` integrado e progressive enhancement com `useActionState`. As duas exceções são Route Handlers:

1. `/api/auth/[...all]` — exigido pelo Better Auth;
2. `/api/lgpd/export` e `/api/export/csv` — precisam devolver arquivo com `Content-Disposition`.

### 4.6 Cache e revalidação

Com `cacheComponents`, o Next tenta pré-renderizar o máximo. A área logada e o formulário público usam `instant = false` para renderizar com sessão/dados já resolvidos. Depois de cada mutação, as actions chamam `revalidatePath` nos caminhos afetados (`/hoje`, `/negocios`, `/configuracoes`, `/painel`...). Resumo: **mutação revalida, optimistic UI dá a sensação de instantâneo, o servidor confirma ou desfaz.**

---

## 5. Modelo de dados

### 5.1 O desenho em uma figura

```text
                      ┌───────────────────────────────┐
                      │ Account (o tenant)            │
                      │ timezone, publicForm*, termos │
                      └───────────────┬───────────────┘
                                      │ 1:N
      ┌──────────┬──────────┬─────────┼─────────┬──────────────┐
      ▼          ▼          ▼         ▼         ▼              ▼
  ┌───────┐  ┌────────┐ ┌────────┐ ┌──────┐ ┌──────────┐  ┌──────────┐
  │ User  │  │Contact │ │Pipeline│ │ Deal │ │Timeline  │  │Message   │
  └───┬───┘  └───┬────┘ └───┬────┘ └──┬───┘ │  Event   │  │Template ✓│
      │          │          │         │      └──────────┘  └──────────┘
      │          │          ▼         │
      │          │      ┌───────┐     ├──► Task / Note
      ▼          ▼      │ Stage │     └──► LostReason (opcional)
    Task        Note    └───┬───┘
                            ▼
                      CadenceRule (P1, sem executor)
```

**16 models**: `Account` + 12 de domínio (com `accountId`) + 3 de autenticação (`Session`, `AuthAccount`, `Verification`). O `accountId` de `AuthAccount` é do provedor, não o tenant.

### 5.2 Para que serve cada um

| Modelo                                     | Papel                                      | Campos que importam                                                      |
| ------------------------------------------ | ------------------------------------------ | ------------------------------------------------------------------------ |
| `Account`                                  | A empresa. O `id` é o `accountId` de tudo  | `timezone`, `publicFormSlug`, `termsAcceptedAt`                          |
| `User`                                     | Pessoa da equipe; não existe sem conta     | `email` único global, `role`, `active`                                   |
| `Contact`                                  | Pessoa/prospect; telefone é a chave        | `phone` E.164, `ownerId`, `deletedAt`, `@@unique([accountId, phone])`    |
| `Pipeline`                                 | Um funil por conta                         | `name`                                                                   |
| `Stage`                                    | Etapa editável pelo ADMIN (020)            | `position`, `probability`, `cadenceDays`                                 |
| `Deal`                                     | Oportunidade                               | `value` Decimal, `status`, `nextActionAt`, `lastActivityAt`, `deletedAt` |
| `Task`                                     | Próxima ação (ou ação concluída)           | `type`, `dueAt`, `completedAt`, `result`, `ownerId`                      |
| `Note`                                     | Anotação livre                             | `text`, `authorId`, `dealId`, `contactId`                                |
| `TimelineEvent`                            | Histórico imutável em JSON                 | `type`, `payload`, **sem `updatedAt`**                                   |
| `LostReason`                               | Motivo obrigatório na perda                | `name`, `active`                                                         |
| `Invite`                                   | Convite de uso único                       | `token`, `expiresAt`, `acceptedAt`, `revokedAt`                          |
| `MessageTemplate`                          | **Agora usado** (019): 5 padrões por conta | `name`, `body`, `suggestedStageId`                                       |
| `CadenceRule`                              | Regra por etapa (P1, sem job)              | `stageId`, `daysAfterEntry`, `templateId`                                |
| `Session` / `AuthAccount` / `Verification` | Globais do Better Auth                     | —                                                                        |

**Enums:** `Role` (`ADMIN`, `SELLER`), `DealStatus` (`OPEN`, `WON`, `LOST`), `TaskType` (`WHATSAPP`, `CALL`, `MEETING`, `OTHER`), `TaskResult` (`ANSWERED`, `NO_ANSWER`, `CALLBACK`, `WON`, `LOST`), `LeadOrigin` (`INSTAGRAM`, `REFERRAL`, `SITE`, `STORE`, `FORM`, `IMPORT`, `OTHER`).

### 5.3 Decisões de modelagem (e o motivo)

| Decisão                                               | Por quê                                                                                                                                           |
| ----------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Ganho/perdido são `status`, não etapas**            | Evita duas fontes de verdade. O kanban só mostra `OPEN`; fechar é um evento de negócio, não um arrastar.                                          |
| **`nextActionAt` e `lastActivityAt` desnormalizados** | A fila e o painel ordenam por índice. O preço: sincronizar **sempre** na mesma transação.                                                         |
| **`lastActivityAt` vem do evento mais recente**       | Uma operação com vários eventos não infla a atividade. Exceção: reatribuir carteira **não** atualiza — não pode “rejuvenescer” um negócio parado. |
| **Soft delete só em contato e negócio**               | A fila não mostra fantasma, mas o histórico fechado permanece. LGPD é a exceção que apaga tudo.                                                   |
| **Timeline append-only**                              | Auditoria e desfazer confiáveis. Corrigir = inserir outro evento; `payload` Json evita uma tabela por tipo.                                       |
| **`Decimal(12,2)` para dinheiro**                     | Float erra em somas. Converte para `number` só na borda.                                                                                          |
| **IDs `cuid()` + índices que seguem consultas reais** | Não adivinháveis em URL; `@@unique([accountId, phone])` é a deduplicação do CSV.                                                                  |

### 5.4 A primeira etapa mudou de significado (020)

Antes, `ensureDefaultPipeline()` procurava uma etapa chamada **“Novo”**. Agora ele devolve **a primeira etapa da ordem**. Assim, se o ADMIN renomear ou reordenar no `/configuracoes`, novos leads (manual, CSV e formulário) continuam entrando na etapa certa. Textos que diziam “etapa Novo” passaram a dizer “primeira etapa do funil”.

### 5.5 Exemplo: nasce um lead

```text
nome + telefone
      ▼
normalizePhoneBR → +55...
      ├─ telefone já existe? → status "duplicate" (não cria nada)
      ▼  UMA transação
┌───────────────────────────────────────────────────────┐
│ 1. Contact   (accountId, nome, telefone, origem, dono)│
│ 2. Deal      (1ª etapa, nextActionAt = agora)         │
│ 3. Task      ("Primeiro contato", WHATSAPP, para já)  │
│ 4. TimelineEvent "deal.created" (só seconds, sem PII) │
└───────────────────────────────────────────────────────┘
      ▼
"Hoje" já mostra a tarefa; o funil já mostra o card.
```

### 5.6 Seed

`prisma/seed.ts` cria a conta demo de forma idempotente: Empresa Demo, Ana (ADMIN), Bruno (SELLER), funil com 4 etapas, 5 motivos de perda, **5 modelos de mensagem**, 12 contatos, 12 negócios e 13 tarefas em vários estados. Ids fixos e `upsert` com `update: {}` para não sobrescrever edições manuais. É o que alimenta os E2E.

---

## 6. Isolamento multi-tenant

### 6.1 O risco

Um SaaS guarda dados de empresas concorrentes no mesmo banco. **Um `where` esquecido vaza cliente.** A decisão foi isolar desde o dia 1, em código, com três camadas:

```text
 ① AsyncLocalStorage  →  o accountId viaja com a execução
 ② tenantDb()         →  extensão Prisma injeta accountId em toda operação
 ③ guardas            →  lista fechada de models + ESLint sem SQL cru + testes cruzados
```

### 6.2 O contexto viaja com a requisição

```ts
const storage = new AsyncLocalStorage<TenantContext>();

runWithTenant({ accountId, userId, role }, () => {
  // qualquer serviço aqui dentro consegue requireTenantContext()
});
```

**Por que não passar `accountId` em cada função?** Seria fácil esquecer. Serviços profundos (`logEvent`, `resolveOwnerId`, `getAccountTimeZone`) teriam que receber o parâmetro em todas as assinaturas. O ALS é imutável por execução e não vaza entre requests concorrentes.

### 6.3 O que a extensão faz

| Operação                                 | Efeito automático                                                      |
| ---------------------------------------- | ---------------------------------------------------------------------- |
| `find*`, `count`, `aggregate`, `groupBy` | Injeta `where.accountId`                                               |
| `create`, `createMany`                   | Carimba `data.accountId`, ignorando valor forjado                      |
| `update*`, `delete*`                     | Injeta `where.accountId`; registro de outra conta “não existe”         |
| `upsert`                                 | Injeta em `where`, `create` e `update`; se retornar `null`, lança erro |
| `Account`                                | Só ler/atualizar a própria conta                                       |
| Models globais                           | Erro: use `prismaBase`                                                 |
| Model desconhecido                       | **Fail-closed**: erro até ser classificado                             |

As listas `TENANT_MODELS` e `GLOBAL_MODELS` são a fonte única. Um `WeakMap` evita recriar o client a cada chamada no mesmo request.

### 6.4 O que a extensão **não** cobre

- **Escritas aninhadas:** `deal.update({ data: { tasks: { create: ... } } })` não é reescrito. O padrão correto é criar o filho em operação separada dentro da transação.
- **SQL cru:** `$queryRaw*`/`$executeRaw*` estão bloqueados no ESLint.
- **`prismaBase`:** pode tudo. Uso legítimo: auth, signup, aceite de convite, slug público, verificação global de e-mail, seed, LGPD e apagar sessões. Fora isso, **code review recusa**.

### 6.5 Por que não RLS ainda

Row Level Security seria uma camada extra boa, mas exigiria roles, políticas e `SET LOCAL` por transação — complicado com pooler e driver adapter. A extensão já cobre o caminho de código e os testes cruzados. Reavaliar depois do MVP.

### 6.6 Checklist para model novo

1. `accountId` + relação com `Account`.
2. Classificar em `TENANT_MODELS` ou `GLOBAL_MODELS`.
3. Índice começando por `accountId`.
4. Usar `tenantDb()` no serviço.
5. Atualizar `tests/unit/tenant-schema.test.ts` (falha se esquecer).
6. Teste de integração cruzando duas contas (leitura, update, delete).

> O teste estrutural é o mais importante: transforma “lembrar de classificar” em **falha de CI**.

---

## 7. Autenticação, contas, papéis e convites

### 7.1 As regras do jogo

- **Um e-mail = uma conta.** `User.email` é único global.
- **Todo usuário pertence a uma conta.** `User.accountId` é obrigatório.
- **Papel é do usuário na conta:** `ADMIN` ou `SELLER`.
- **Desativar não apaga:** `active = false` preserva histórico, negócios e timeline.
- Tabelas de auth são de sistema: `Session`, `AuthAccount`, `Verification` não passam por `tenantDb()`.

### 7.2 Cadastro de empresa

```text
signUpCompanyAction(formData)
 ├─ Zod: empresa, nome, e-mail, senha + aceite dos termos
 └─ signUpCompany()
     ├─ e-mail já existe? → EMAIL_TAKEN
     ├─ cria Account (slug público, termos aceitos, versão dos termos)
     ├─ cria funil padrão (4 etapas)
     ├─ cria 5 motivos de perda
     ├─ cria 5 modelos de mensagem (019) e cadências padrão
     ├─ runWithSignupContext({ accountId, role: "ADMIN" })
     │    └─ auth.api.signUpEmail() → hook injeta accountId + role
     └─ retorna { accountId, userId } → redirect("/hoje")
```

Se algo falhar depois da criação da conta, `rollbackAccount` apaga tudo (etapas, motivos, mensagens, cadências, usuários e a conta). É um rollback **compensatório**: Better Auth e Prisma não compartilham transação.

**Por que a configuração vem antes do usuário?** O hook de criação só injeta `accountId`. Criar funil, motivos e mensagens antes deixa a conta pronta no primeiro login, sem circularidade.

**Kill-switch de cadastro (chore de 21/11, PR #30).** `SIGNUPS_ENABLED=false` fecha `/cadastro` em **três camadas**: a página renderiza `SignUpClosed`, a Server Action devolve mensagem amigável e `signUpCompany()` lança `SIGNUPS_CLOSED` antes de qualquer escrita no banco. Login, reset de senha e aceite de convite **não** passam pelo gate — quem já tem conta continua entrando e convidando. O padrão é `true`, para que a ausência da variável não mude o comportamento.

### 7.3 O endpoint público de cadastro é fechado

O Better Auth expõe `/api/auth/sign-up/email`. Se fosse aberto, alguém criaria um `User` sem conta ou com papel forjado. A proteção tem quatro travas:

1. `accountId`, `role` e `active` declarados com `input: false` — o client não consegue enviar.
2. O hook `user.create.before` exige um **contexto de cadastro**.
3. Sem contexto → `FORBIDDEN`.
4. Só dois fluxos abrem o contexto: `signUpCompany` (ADMIN) e `acceptInvite` (papel do convite).

### 7.4 Convites

```text
ADMIN em /equipe
 └─ createInvite → token de 32 chars, expira em 7 dias
     ├─ já é membro? MEMBER_EXISTS
     ├─ e-mail em outra conta? EMAIL_TAKEN
     ├─ revoga convite pendente anterior
     └─ e-mail (Resend) + link para copiar

Convidado abre /convite/<token>
 └─ acceptInvite
     ├─ valida token, prazo, uso e revogação
     ├─ claim atômico: UPDATE ... WHERE accepted_at IS NULL ...
     │    → count 0 = outro clique ganhou
     └─ runWithSignupContext({ accountId, role do convite }) → cria usuário
```

O **claim atômico** existe porque dois cliques no mesmo link poderiam criar dois usuários. Só um request altera a linha; o outro recebe “convite já utilizado”.

O aceite usa `prismaBase` porque o convidado ainda não tem sessão. O `accountId` vem do convite no banco, nunca do formulário. O token em texto plano é risco aceito (7 dias, uso único); hash está pendente.

### 7.5 Login, logout e recuperação

- **Login:** `authClient.signIn.email` e, no sucesso, `window.location.assign(redirectTo)`. Não é `router.push`: o Next 16 poderia reaproveitar um RSC pré-carregado sem sessão e devolver o usuário ao login.
- **Redirect seguro:** `sanitizeRedirectPath` aceita só caminhos internos começando com `/` e não com `//`.
- **Logout:** limpa sessão/cookie e vai para `/login`.
- **Reset:** link por e-mail (console em dev), válido por 1 hora; derruba todas as sessões antigas; limite de 5 pedidos a cada 5 minutos por IP.
- **Usuário desativado:** barra a criação de sessão no hook e também o `requireAuth` de uma sessão já existente.

### 7.6 Papéis na prática

| Ação                                    | Vendedor       | Admin                 |
| --------------------------------------- | -------------- | --------------------- |
| Ver/editar contatos, negócios e tarefas | Só os próprios | Todos                 |
| Atribuir responsável                    | Só a si mesmo  | Qualquer membro ativo |
| Convites, desativação, funil, mensagens | Não            | Sim                   |
| Formulário público, LGPD, CSV, painel   | Não            | Sim                   |
| Reatribuir carteira em lote             | Não            | Sim (até 200)         |

A barreira aparece em **três lugares**: `withAdmin` na página/action, `assertAdmin` dentro do serviço e `ownerScope` no `where`. Nenhum papel vem do cliente.

### 7.7 Desativar e reativar

`server/team.ts` não permite desativar a si mesmo nem o último ADMIN ativo, marca `active = false` e apaga as sessões abertas. Reativar só volta `active = true`. O histórico permanece — por isso desativar é preferível a excluir.

---

## 8. Captura de lead

### 8.1 Três entradas, um único caminho

| Entrada          | `source` | Quem chama           |
| ---------------- | -------- | -------------------- |
| `/contatos/novo` | `manual` | Vendedor/Admin       |
| Importação CSV   | `csv`    | Vendedor/Admin       |
| `/f/[slug]`      | `form`   | Visitante sem sessão |

As três passam por **`createLead()`**. Se amanhã chegar um webhook, ele também passa. A regra “nome + telefone = contato + negócio + tarefa + evento” não pode divergir entre canais.

### 8.2 A cadeia

```text
createContactAction(formData)
 ├─ withSession
 ├─ createLeadSchema.safeParse
 ├─ captureSeconds = tempo desde o render do formulário
 └─ createLead({ source: "manual", captureSeconds })
     ├─ nome ≥ 2?       senão LEAD_NAME_INVALID
     ├─ normalizePhoneBR → E.164, senão LEAD_PHONE_INVALID
     ├─ telefone duplicado? → { status: "duplicate", contact }
     ├─ resolveOwnerId  (vendedor só a si; admin qualquer ativo)
     ├─ ensureDefaultPipeline → PRIMEIRA etapa (020)
     └─ transação: Contact → Deal → Task → logEvent("deal.created")
```

### 8.3 Por que cada escolha

- **Tudo em uma transação.** Contato sem negócio seria exatamente o buraco que o produto combate. Ou os quatro registros existem, ou nenhum.
- **A tarefa vence “agora”.** O lead acabou de chegar. A próxima ação padrão, sim, é às 9h — mas o primeiro contato é imediato.
- **Duplicado é resultado, não erro.** A UI precisa do contato existente para oferecer “abrir”. A corrida entre duas capturas é resolvida pelo índice único: o perdedor recebe `P2002`, busca o vencedor e devolve `duplicate`.
- **O telefone é normalizado no servidor.** A máscara do input é conveniência; o servidor valida DDD e 8/9 dígitos.
- **`captureSeconds` mede a promessa dos 20 s.** Vai só o número no payload — sem nome, telefone ou e-mail.

### 8.4 A tela de captura

`/contatos/novo` abre `withSession`, lista responsáveis, passa `startedAt` para o client e usa `useActionState(createContactAction)`. Nome e telefone ficam em primeiro plano; e-mail, empresa, origem e responsável ficam em “Mais detalhes”. Em sucesso, abre o contato com o aviso de que a tarefa ficou para hoje.

### 8.5 Lista, detalhe, edição e exclusão

- **Lista:** `deletedAt: null` + `ownerScope` + busca por nome ou dígitos do telefone; conta antes de paginar para clampar a página (“Página X de Y”); 20 por página.
- **Detalhe:** carrega contato, negócios não excluídos, notas e últimos eventos. Vendedor sem acesso recebe `null` → `notFound()` (404 sem confirmar que o id existe).
- **Edição:** normaliza de novo, checa duplicidade em outro contato, valida dono, calcula campos alterados (se nada mudou, não escreve) e grava `contact.updated` na transação.
- **Exclusão lógica:** apaga tarefas abertas dos negócios `OPEN`, marca negócios e contato com `deletedAt`, registra eventos. Negócios fechados e tarefas concluídas ficam.

### 8.6 Como a lista aparece agora (identidade visual)

```text
 Contatos                                  [Novo contato] [Importar CSV]
 [ Buscar por nome ou telefone...................... ] [Buscar]
 ────────────────────────────────────────────────────────────────
 Carla Mendes          (11) 98765-4321      Instagram, 2 negócios
 João Souza            (21) 3333-4444       Indicação, 1 negócio
 ────────────────────────────────────────────────────────────────
```

Linhas em vez de cartões, metadados separados por vírgula (sem “·”), ações compactas e o mesmo foco cobalto do resto do app.

---

## 9. Funil, kanban e negócios

### 9.1 O funil padrão — e agora editável

| Posição | Etapa            | Probabilidade |
| ------- | ---------------- | ------------- |
| 1       | Novo             | 10%           |
| 2       | Contatado        | 25%           |
| 3       | Proposta enviada | 50%           |
| 4       | Negociação       | 75%           |

O ADMIN agora pode **renomear, reordenar e mudar a probabilidade** em `/configuracoes` (tarefa 020). `updatePipelineStages()`:

- recebe as etapas **na ordem final** e reatribui `position = 1..N` em uma transação;
- exige que o conjunto de IDs seja **exatamente** o funil atual → `PIPELINE_STAGES_CHANGED` (formulário velho ou etapa de outra conta não salva nada);
- nomes únicos sem diferenciar caixa → `PIPELINE_STAGE_NAME_TAKEN`;
- nome de 2–60 caracteres e probabilidade inteira de 0–100 → `PIPELINE_STAGE_INVALID`.

Setas para subir/descer em vez de arrastar: funciona no celular e no teclado, sem dependência nova. **Criar/excluir etapas ficou fora de escopo.**

### 9.2 Como o board é montado

```text
listDealBoard({ actingUser, ownerId })
 ├─ etapas ordenadas por position
 ├─ where = { status: OPEN, deletedAt: null, ownerScope, filtro }
 ├─ groupBy(stageId) → contagem e soma de TODOS os cards
 └─ Promise.all por etapa:
      findMany(orderBy [nextActionAt, lastActivityAt, createdAt], take 51)
      → 50 cards exibidos + o 51º só para ligar "Ver todos"
```

A contagem e a soma vêm de `groupBy` separado: o board não pode mentir sobre o total por causa do limite de 50 cards.

### 9.3 Kanban e lista

- `listDeals` faz a visão em lista: filtros de status, etapa e responsável; busca por título, contato ou dígitos do telefone; 20 por página.
- `/negocios` decide o modo **no servidor** pelo `user-agent`: celular → lista, desktop → kanban; `?view=kanban|lista` força.
- Abas Kanban/Lista com sublinhado cobalto.

```text
 Negócios                              [Novo negócio]
 10 abertos, R$ 68.400,00             [Kanban | Lista]
 ┌──────────────┐ ┌──────────────┐ ┌──────────────┐
 │ Novo      3  │ │ Contatado 3  │ │ Proposta  2  │
 │ R$ 12.700    │ │ R$ 15.000    │ │ R$ 13.700    │
 │ ▓▓▓░░ 30%    │ │ ▓▓▓▓░ 50%    │ │ ▓▓▓▓▓ 70%    │  ← probabilidade da etapa
 │ [card]       │ │ [card]       │ │              │
 └──────────────┘ └──────────────┘ └──────────────┘
    arrastar → moveDealAction → moveDeal → evento na timeline
```

A barra usa a probabilidade **real** configurada pelo ADMIN e alimenta a previsão ponderada do painel.

### 9.4 Detalhe, criar, editar e mover

- **Detalhe:** card, contato, valor, responsável, tarefas (abertas primeiro), últimos 25 eventos e 10 notas. Sem acesso → `notFound()`.
- **Criar:** `nextActionAt` é obrigatório **no tipo**. Não existe caminho para criar negócio aberto sem tarefa.
- **Editar:** só `OPEN` e no escopo; título, valor, dono e data. Se o dono muda, **todas as tarefas abertas** vão com ele. O payload do evento guarda só os nomes dos campos, sem valores (PII).
- **Mover:** etapa de destino precisa ser do mesmo pipeline; sem `nextActionAt` → `DEAL_NEXT_ACTION_REQUIRED`. O card se move otimisticamente e volta com toast em erro.

### 9.5 Fechar e reabrir

Fechamento é compartilhado entre o detalhe e a conclusão de tarefa. O núcleo `applyDealCloseInTransaction`:

```text
 WON  → valor final obrigatório, closedAt, nextActionAt = null
 LOST → motivo obrigatório, ativo e da conta, closedAt, nextActionAt = null
 apaga tarefas abertas (menos a recém-concluída, via keepTaskId)
 logEvent("deal.closed", { status, value } | { status, reason, note })
```

Apagar as tarefas abertas evita cobrança inútil na tela “Hoje”. A tarefa concluída que disparou o fechamento sobrevive para o histórico mostrar “ligação → ganho”.

**Reabrir (RF-25, tarefa 017):** `reopenDeal()` limpa `status`, `closedAt`, motivo e observação, **exige uma nova próxima ação**, recria/reaproveita a tarefa e grava `deal.reopened` com o estado anterior. Mantém o valor de um negócio ganho, respeita `ownerScope` e emite `deal_reopened` no analytics. A UI é o botão “Reabrir negócio” no detalhe, com formulário de data e feedback `?reaberto=1`.

### 9.6 Motivos de perda

Criados no cadastro e garantidos em contas antigas por `ensureDefaultLostReasons()`. O motivo é validado **no serviço**, não só no `<select>`: um POST forjado sem motivo recebe `DEAL_LOST_REASON_REQUIRED`.

---

## 10. Motor de follow-up e a tela “Hoje”

> Esta é a parte que justifica o produto. Se ela falhar, o resto é acessório. Código em `server/services/followup.ts`, tela em `app/(app)/hoje/`.

### 10.1 As cinco invariantes

```text
 1. negócio aberto SEMPRE tem uma próxima ação (data + tarefa)
 2. concluir exige resultado + próxima ação — salvo ganho/perdido
 3. ganho/perdido preservam a tarefa concluída e cancelam as outras
 4. nextActionAt e lastActivityAt são sempre atualizados
 5. vendedor só vê/conclui as próprias tarefas (recorte no where)
```

Antes de mexer aqui, pergunte: **qual invariante essa mudança pode quebrar?**

### 10.2 `getToday`: uma consulta, várias respostas

```text
getToday({ actingUser, ownerId?, now? })
 ├─ fuso da conta (Account.timezone, padrão America/Sao_Paulo)
 ├─ chave de hoje e intervalo local [start, end)
 ├─ vendedores para o filtro do ADMIN
 ├─ tarefas: completedAt = null, dueAt < amanhã,
 │           deal OPEN, não excluído, contato não excluído
 │           orderBy dueAt asc → atrasadas primeiro
 ├─ contagem de concluídas hoje
 ├─ motivos de perda
 └─ retorna { atrasadas, hoje, counts, sellers, lostReasons, ... }
```

A separação entre atrasadas e hoje é feita em memória, com `overdueDays` de calendário. O filtro de vendedor do ADMIN só aceita um id que existe na lista — um id forjado é ignorado, não vira lista vazia.

### 10.3 A tela com a nova identidade

```text
 Sexta-feira, 20 de novembro
 Olá, Ana
 Estas são as conversas que pedem ação hoje.
 ┌─────────────┬─────────────┬───────────────────┐
 │ Atrasadas 1 │ Hoje 6      │ Concluídas hoje 0 │  ← uma barra, não 3 cards
 └─────────────┴─────────────┴───────────────────┘

 ATRASADAS  1
 ┃ Carla Mendes                        Atrasada há 1 dia   ← trilha vermelha
 ┃ Compra de 20 unidades, Novo
 ┃ (11) 99101-0001     R$ 1.200,00
 ┃ [WhatsApp] [Ligar] [Mensagem] [Concluir]

 HOJE  6
 ┃ Otávio Ramos                        Hoje, 09:30         ← trilha cobalto
 ┃ ...
```

`TodayView` é client: `useOptimistic` remove a linha no clique, abre o painel de conclusão (resultado, observação, próxima data, ganho/perdido), oferece atalhos (amanhã, +3, +7 dias), faz rollback com toast em erro e mostra “Desfazer” quando `canUndo`.

**Mensagem pronta (RF-36, tarefa 019):** o botão “Mensagem” abre um `<dialog>` nativo com os modelos da conta. Os modelos sugeridos para a etapa atual vêm primeiro; a prévia já traz `{nome}`, `{empresa}` e `{vendedor}` preenchidos. Dali sai um “Copiar” ou “Abrir no WhatsApp” (`wa.me?text=`). Vendedores leem e usam; só ADMIN cria/edita/exclui.

### 10.4 `completeTask`: a transação que faz o produto funcionar

```mermaid
flowchart TD
    A["busca tarefa (dono, negócio aberto)"] --> B{"resultado é WON/LOST?"}
    B -->|sim| C["fecha deal: valor/motivo obrigatórios<br/>apaga outras tarefas abertas<br/>evento deal.closed"]
    B -->|não| D["exige próxima data<br/>título padrão por resultado<br/>reaproveita tarefa aberta mais próxima"]
    C --> E["eventos: task.completed + deal.closed"]
    D --> F["eventos: task.completed (com snapshot)<br/>+ deal.next_action_changed"]
    E --> G["recomputeDealActivity()"]
    F --> G
    G --> H["COMMIT → só depois: trackEvent"]
```

Pontos que valem lembrar:

- **Reaproveitar a tarefa aberta** evita duas próximas ações quando sobraram dados antigos.
- **O evento guarda o estado anterior** (`previousNextActionAt`, `previousTask`) antes da atualização: é o “save state” do desfazer.
- **`lastActivityAt` é recalculado** a partir do evento mais recente, não simplesmente “agora”.
- **Telemetria fica fora da transação.** Se o PostHog cair, o lead/tarefa ainda é salvo; se o banco falhar, não sai evento mentiroso.
- **Ganho sem valor ou perda sem motivo → rollback inteiro.** A tarefa nunca fica “concluída pela metade”.

### 10.5 Desfazer não é rollback genérico

`undoCompleteTask` lê o último evento `task.completed` do negócio e reconstrói o estado anterior: reabre a tarefa, apaga ou restaura a próxima tarefa conforme o snapshot, devolve `nextActionAt` e grava `task.reopened`. Se o negócio foi **fechado**, recusa com `UNDO_UNAVAILABLE` — reabrir é decisão comercial, não clique acidental.

### 10.6 Reagendar e adiar

- `scheduleNextAction`: atualiza ou cria a tarefa aberta, muda `nextActionAt`, grava `deal.next_action_changed` e emite `next_action_set`.
- `deferDealNextAction`: agenda para **18h do dia seguinte** no fuso da conta e devolve `{ oldDate, newDate }` para o toast “Adiado para amanhã, desfazer”.

### 10.7 Quando dá errado

| Situação                         | Código                                   | Efeito                |
| -------------------------------- | ---------------------------------------- | --------------------- |
| Tarefa de outro vendedor         | `TASK_NOT_FOUND`                         | Nada muda             |
| Tarefa já concluída              | `TASK_ALREADY_COMPLETED`                 | Nada muda             |
| Negócio fechado                  | `DEAL_CLOSED`                            | Nada muda             |
| Sem próxima data / data inválida | `TASK_NEXT_ACTION_REQUIRED` / `_INVALID` | Nada muda             |
| Ganho sem valor                  | `DEAL_VALUE_REQUIRED`                    | Rollback da transação |
| Perdido sem motivo válido        | `DEAL_LOST_REASON_REQUIRED` / `_INVALID` | Rollback              |
| Desfazer sem evento              | `UNDO_UNAVAILABLE`                       | Nada muda             |

### 10.8 Desempenho e limites

Uma leitura principal + um count + listas pequenas. Com 200 tarefas, o teste de integração exige menos de 2 s. Índices `[accountId, ownerId, dueAt]` e `[accountId, completedAt]` cobrem a fila. O motor **não** envia mensagem, não cria cadência, não manda push e não lida com dados antigos com mais de uma tarefa aberta (só reaproveita a mais próxima).

---

## 11. Timeline, notas e busca global

### 11.1 A timeline é um log, não uma tabela de estado

```ts
export async function logEvent(input: TimelineEventInput) {
  const db = input.client ?? tenantDb(); // tx quando já estamos em transação
  const accountId = requireTenantContext().accountId;
  return db.timelineEvent.create({
    data: {
      accountId,
      type: input.type,
      payload: input.payload ?? {},
      dealId: input.dealId ?? null,
      contactId: input.contactId ?? null,
      actorId: input.actorId ?? null,
    },
  });
}
```

Três detalhes de contrato:

- **`client` opcional:** passando a `tx`, o evento entra ou sai junto com a mudança de negócio.
- **`accountId` vem do contexto**, nunca do payload.
- **Não existe `updateEvent`/`deleteEvent`.** Corrigir = inserir outro evento. Única exceção: LGPD.

Catálogo real de eventos:

| `type`                                                   | Quem emite                           | Payload                                           |
| -------------------------------------------------------- | ------------------------------------ | ------------------------------------------------- |
| `contact.created`                                        | `createLead` (só sem negócio)        | `{ origin, source }`                              |
| `deal.created`                                           | `createLead`, `createDeal`           | `{ title, stage, source?, seconds? }`             |
| `deal.stage_changed`                                     | `moveDeal`                           | `{ from, to }`                                    |
| `deal.owner_changed`                                     | `updateDeal`, `reassignDeals`        | `{ fromId, fromName, toId, toName }`              |
| `deal.updated`                                           | `updateDeal`                         | `{ fields: [] }` (nomes, sem valores)             |
| `deal.next_action_changed`                               | `completeTask`, `scheduleNextAction` | `{ from, to }`                                    |
| `deal.closed`                                            | fechamento                           | `{ status, value }` ou `{ status, reason, note }` |
| `deal.reopened`                                          | `reopenDeal` (017)                   | estado anterior: status, data, motivo, observação |
| `deal.deleted`                                           | `softDeleteContact`                  | `{ reason: "contact.deleted" }`                   |
| `task.completed`                                         | `completeTask`                       | resultado + snapshot para desfazer                |
| `task.reopened`                                          | `undoCompleteTask`                   | `{ taskId }`                                      |
| `note.added` / `note.updated` / `note.deleted`           | CRUD de notas                        | `{ noteId, preview? }`                            |
| `contact.updated` / `contact.deleted` / `contact.purged` | contatos e LGPD                      | campos, nome, ou só contagem                      |
| `import.completed`                                       | fim da importação                    | contadores + `legalBasis: "declared"`             |
| `lead.captured_form`                                     | formulário público                   | UTMs + `duplicate`                                |

> **Regra de payload:** guardar o mínimo. `deal.updated` guarda nomes de campos, não valores; previews de nota são cortados em 120 caracteres; `contact.purged` não guarda nome, telefone nem e-mail. Ao criar evento novo, pergunte se ele precisa mesmo daquele dado.

### 11.2 O dado vira texto na tela

`describeTimelineEvent(type, payload)` traduz o fato: “Etapa alterada de ‘Contatado’ para ‘Proposta enviada’.”, “Marcado como ganho por R$ 4.500,00.”, “Conclusão desfeita: tarefa reaberta.”. Tipo desconhecido cai em “Evento: `<type>`” — nunca quebra a tela.

Guardar **dados** e traduzir na UI significa que mudar um rótulo atualiza o histórico inteiro sem migration. A timeline aparece no detalhe do negócio (25 eventos) e do contato (50), sempre como contexto recente, não auditoria completa.

### 11.3 Notas: permissão antes do texto

1. Precisa de alvo: `dealId` ou `contactId` → `NOTE_TARGET_REQUIRED`.
2. O alvo precisa ser acessível (`deletedAt: null` + `ownerScope`).
3. Texto de 1 a 2000 caracteres, com trim.

Criar/editar/excluir exigem que o autor seja o usuário **ou** ADMIN — e, para vendedor, o negócio/contato precisa ser dele. Editar grava `note.updated`; excluir grava `note.deleted` **antes** de apagar. As operações são sequenciais, sem transação: a timeline registra o fato, não reconstrói a nota.

### 11.4 Busca global: uma consulta, três sinais

`Ctrl/Cmd+K` abre o painel. A partir de 2 caracteres, com debounce, `searchContactsAction` consulta:

```text
where = {
  deletedAt: null, ownerScope,
  OR: [ nome contém, telefone SÓ COM DÍGITOS contém, e-mail contém (só se tiver @) ]
}
findMany(orderBy name asc, take 8) + até 3 negócios por contato + whatsappUrl pronto
```

Comparar só dígitos faz “(11) 98765” encontrar `+551198765...`. O limite é 8 (máx. 10): atalho, não relatório. A lista completa fica em `/contatos`.

---

## 12. Importação de CSV

### 12.1 O problema e a solução

Cliente chega com 500, 5.000 ou 10.000 contatos. Uma Server Action que processa tudo de uma vez estoura o timeout da Vercel, perde o progresso e não dá feedback. Solução: **fatiar no cliente e revalidar no servidor**.

```text
 lib/import.ts (sem Prisma, vai para o bundle)     server/services/import.ts (parse + banco)
 ├─ IMPORT_MAX_BYTES = 5 MB                       ├─ detectEncoding: BOM, UTF-8, windows-1252
 ├─ IMPORT_MAX_ROWS = 10.000                      ├─ detectSeparator: ; , ou tab
 ├─ IMPORT_CHUNK_SIZE = 100                       ├─ parseDelimited: aspas e quebras internas
 ├─ dedupeRows()                                  ├─ HEADER_ALIASES: nome/name/cliente...
 └─ tipos + mergeImportResults()                  └─ suggestMapping() + parseImportCsv()
```

O parse roda no **servidor** (o arquivo pode ter 5 MB), mas o resultado volta para o cliente na prévia. Só as linhas confirmadas voltam como lotes.

### 12.2 As duas fases

```text
 FASE 1 — prévia
   <input type="file"> → previewImportAction
     ├─ tamanho ≤ 5 MB
     ├─ parseImportCsv(buffer)
     └─ devolve headers, mapping, rows, contadores, separador e encoding

   usuário revisa mapeamento, escolhe:
     duplicados → ignorar | atualizar | criar novo negócio
     "só contatos" → não cria negócio
     base legal → checkbox obrigatório

 FASE 2 — lotes de 100
   handleImport() no client
     ├─ dedupeRows → linhas para enviar
     ├─ para cada 100: importContactsChunkAction
     │    └─ revalida Zod + createLead(source: "csv") + política de duplicado
     ├─ atualiza "300 de 5.000 linhas, 6%"
     └─ finishImportAction → logEvent("import.completed") + revalidatePath
```

**Por que 100 por lote?** Cada chamada fica bem abaixo do timeout, o progresso é real, o botão “Cancelar” para de enviar novos lotes (o que já entrou fica) e o payload é pequeno.

### 12.3 Política de duplicados

| Política                 | O que faz                                                 |
| ------------------------ | --------------------------------------------------------- |
| `skip` (padrão)          | Conta como duplicado e mostra erro com o nome da linha    |
| `update`                 | Atualiza o contato existente com os dados da planilha     |
| `create`                 | Mantém o contato e cria outro negócio para a mesma pessoa |
| “só contatos” + `create` | Só registra que o contato já existe                       |

O relatório separa importados, atualizados, negócios criados, duplicados, ignorados e erros com **número da linha e dado bruto** (`raw`) para o usuário corrigir a planilha. A base legal é obrigatória e vai como `legalBasis: "declared"` no evento — a planilha **não** é copiada para a timeline.

> **Nota de ambiente:** o teste E2E de 5.000 linhas passa no CI, que usa Postgres local (~minutos). No ambiente local, com pooler remoto, cada lote de 100 leva ~100 s; o import estourou o timeout de 5 min após processar 300 linhas, em dev e em build de produção. Não é regressão de código: um smoke de 200 linhas validou prévia e relatório. O pool foi limitado na seção 2.3 para conter esse cenário.

---

## 13. Formulário público de captura

### 13.1 Duas leituras, dois clients

| Operação                | Client                         | Motivo                                                |
| ----------------------- | ------------------------------ | ----------------------------------------------------- |
| Achar a conta pelo slug | `prismaBase`                   | Não existe sessão nem tenant ainda                    |
| Submeter o lead         | `runWithTenant` + `tenantDb()` | Depois de resolver a conta, entra o isolamento normal |
| Configurar              | `tenantDb()`                   | Rota de ADMIN, contexto aberto por `withAdmin`        |

`loadPublicFormAccount(slugOrId)` busca pelo `publicFormSlug` **ou** pelo id antigo (links já compartilhados) e só retorna conta com `publicFormEnabled`. Link desativado responde **404** — não confirma que a conta existe.

### 13.2 A página e o envio

```text
 GET /f/<slug>?utm_source=instagram
  ├─ pública no proxy; instant = false; robots noindex/nofollow
  ├─ carrega conta, título, mensagem, WhatsApp e UTMs
  └─ ?enviado=1 → tela de obrigado; senão → formulário mobile-first

 submitPublicLeadAction
  ├─ honeypot "website" preenchido? → finge sucesso
  ├─ enviado em < 1,5 s? → finge sucesso (bot)
  ├─ rate limit por IP: 5 envios / 10 min por instância
  ├─ nome e telefone revalidados
  ├─ conta resolvida DE NOVO (pode ter sido desativada)
  ├─ responsável: configurado e ativo, senão primeiro ativo
  └─ runWithTenant({ accountId do banco }) → createLead(source: "form")
      + logEvent("lead.captured_form") + trackEvent + redirect ?enviado=1
```

| Proteção                           | O que evita                             | Limitação                                  |
| ---------------------------------- | --------------------------------------- | ------------------------------------------ |
| Honeypot `website`                 | Bot que preenche tudo                   | Bot que só preenche o visível passa        |
| Mínimo de 1,5 s                    | Envio instantâneo de script             | Humano muito rápido pode ser barrado       |
| Rate limit por IP                  | Rajada de spam                          | `Map` por instância; trocar por Redis é P1 |
| Revalidar conta no submit          | Link desativado depois da página aberta | —                                          |
| Responsável vindo do banco         | Dono inativo recebendo lead             | —                                          |
| `runWithTenant` com conta do banco | `accountId` forjado no FormData         | —                                          |

**Ponto mais importante:** o visitante não escolhe a conta. O `slug` é resolvido no banco; mesmo chamando a action com outro slug, o lead vai para a conta daquele slug.

### 13.3 O que o ADMIN configura

Em `/configuracoes`: slug (3–40, `[a-z0-9-]`, único global), ativo/inativo, título (80), mensagem (400), WhatsApp, responsável padrão, link completo, QR code e snippet de iframe. O QR é gerado no cliente (`qrcode-generator`), sem serviço externo. O snippet usa `max-width: 480px` e altura 620 para caber no celular.

**Correção de mobile (019):** o `<pre>` do snippet estourava a largura de Configurações no celular (viewport ia a 1310 px). O grid passou a usar `grid-cols-1` com trilha `minmax(0, 1fr)` e o `<pre>` quebra linha.

Limitações: sem CAPTCHA, rate limit não distribuído, sem verificação de e-mail do visitante, sem domínio próprio, UTMs gravadas no evento (não em colunas).

---

## 14. Painel do gestor e métricas

### 14.1 Três telas, três perguntas

| Tela               | Pergunta                                      | Serviço                           |
| ------------------ | --------------------------------------------- | --------------------------------- |
| `/painel`          | “Como está o funil e o que está travado?”     | `getDashboard`                    |
| `/painel/carteira` | “Quem é dono de cada negócio?”                | `listPortfolio` + `reassignDeals` |
| `/painel/metricas` | “O produto está sendo usado como prometemos?” | `getProductMetrics`               |

Todas usam `withAdmin`. `getDashboard`, `listPortfolio` e `reassignDeals` repetem `assertAdmin` dentro do serviço. `getProductMetrics` não recebe `actingUser`: a barreira é a página — ponto a endurecer se ganhar outro chamador.

### 14.2 `getDashboard`: agregações no banco

```text
Promise.all([
  etapas, vendedores,
  deal.groupBy(stageId) { count, sum(value) },   funil aberto
  deal.count(parados), deal.count(sem próxima ação),
  deal.findMany(parados, take 10), deal.findMany(sem ação, take 10),
  task.groupBy(ownerId) concluídas na semana / atrasadas / abertas,
  deal.count(novos no período), deal.aggregate(WON) { count, sum },
  task.count(concluídas no período),
  perdas no período + groupBy(lostReasonId)   ← NOVO (017)
])
```

- **Previsão ponderada** = `Σ valor × probabilidade da etapa`. A soma bruta continua como `pipelineValue`.
- Listas de parados e sem ação têm `take: 10`: o painel é um **radar**, não relatório.
- “Parado” tem dois ramos no `where`: `lastActivityAt < cutoff` **ou** (`lastActivityAt: null` e `createdAt < cutoff`). Negócio antigo sem atividade não fica invisível.

### 14.3 Conversão e motivos de perda (RF-53, 017)

`conversionRate()` em `lib/dashboard.ts` = ganhos ÷ (ganhos + perdidos), uma casa decimal, `null` quando não houve fechamento. O painel agora mostra um card com a taxa, ganhos/perdidos e um **ranking horizontal de motivos** (`LostReasonsChart`, Recharts). É taxa de ganho no período, não conversão etapa a etapa.

### 14.4 Carteira e reatribuição

`reassignDeals` aceita até 200 ids, valida o novo dono e, em uma transação, muda `ownerId` dos negócios **e das tarefas abertas** (o follow-up não pode ficar com o vendedor antigo). Grava `deal.owner_changed` por negócio. **`lastActivityAt` não muda**: reatribuir é decisão de gestão, não interação com cliente — não pode esconder um negócio parado há 30 dias.

### 14.5 Exportação CSV (RF-54, 017)

- `lib/csv.ts`: gerador puro com `;`, BOM UTF-8, CRLF, escape de aspas/quebras e proteção contra CSV injection (`=`, `@`, `+`/`-` seguidos de texto) sem estragar telefone E.164.
- `server/services/export.ts`: `exportContactsCsv()` e `exportDealsCsv()`, incluindo registros com exclusão lógica e coluna “Excluído em”.
- `GET /api/export/csv?tipo=contatos|negocios`: **somente ADMIN**, sem cache, como anexo. Botões em `/configuracoes`.
- Diferença do JSON da LGPD: o JSON atende o titular; o CSV é para Excel/Sheets e troca de ferramenta.

### 14.6 As seis métricas de produto

| Métrica                   | Cálculo                                      | Meta              |
| ------------------------- | -------------------------------------------- | ----------------- |
| Vendedores ativos         | ≥ 1 evento na timeline / ativos, 7 dias      | ≥ 70%             |
| Negócios com próxima ação | `nextActionAt != null` / `OPEN`              | ≥ 90%             |
| Tarefas do dia concluídas | concluídas hoje / (abertas + concluídas)     | ≥ 60%             |
| Tempo de cadastro de lead | mediana de `payload.seconds`                 | < 20 s            |
| Negócios parados          | `OPEN` sem atividade há 7 dias               | reduzir 50%       |
| Conversão                 | `WON / (WON + LOST)` por `closedAt`, 90 dias | comparar baseline |

Mediana, não média (um lead esquecido por 3 h distorce). “Vendedores ativos” usa eventos de domínio — abrir a tela não conta. Tudo é por conta, via `tenantDb()`. O painel não é BI, não é tempo real e não substitui o PostHog.

---

## 15. LGPD, segurança e observabilidade

### 15.1 Camadas de segurança

```text
 transporte → HSTS e Vercel
 cabeçalhos → proxy.ts: nosniff, Referrer-Policy, Permissions-Policy, COOP
 CSP        → script/style da origem; connect só PostHog/Sentry; frame só /f/*
 autenticação → Better Auth + requireAuth
 autorização → requireRole / withAdmin / assertAdmin / ownerScope
 isolamento → tenantDb()
 validação → Zod em lib/schemas + serviços
 auditoria → TimelineEvent append-only
 segredos → lib/env.ts valida no boot (Zod)
 dependências → npm audit + Dependabot
```

`unsafe-inline` na CSP é concessão consciente: o Next injeta estilos/scripts inline sem nonce. O risco maior já é mitigado por React e pelo `connect-src`; evoluir para nonce está registrado.

### 15.2 Auditoria de dependências (018)

O `npm audit` acusava 23 vulnerabilidades (8 moderadas, 15 altas), quase todas em ferramentas de desenvolvimento. Ações tomadas:

- `fast-uri` 3.1.8 → 3.1.9 e `typescript-eslint` 8.71.2 → 8.73.0;
- `shadcn` **mantido** (removê-lo quebrava o build: `globals.css` importa `shadcn/tailwind.css`);
- CI passou a rodar `npm audit --omit=dev --omit=optional --audit-level=high` (o `better-auth` declara `vitest` como peer opcional; sem `--omit=optional`, a árvore de testes era tratada como produção);
- instalação limpa resolveu o aviso do Next 16.4.2 → 16.4.6.

**Risco residual:** `picomatch` (GHSA-fc5q-39xc-vjpf) não tem versão corrigida publicada. O `npm audit` completo ainda mostra 22 avisos, todos em dev/build, com glob controlado por quem desenvolve. **Auditoria de produção: 0 vulnerabilidades.** Atualizar quando sair o patch.

### 15.3 LGPD: controlador é o cliente

A empresa contratante é a **controladora**; a Tervian é **operadora**. O cliente decide base legal e finalidade; a Tervian trata os dados só para prestar o serviço.

| Obrigação                | Implementação                                                   |
| ------------------------ | --------------------------------------------------------------- |
| Aceite dos termos        | Checkbox no cadastro + `termsAcceptedAt` + `TERMS_VERSION`      |
| Base legal na importação | Checkbox + `legalBasis: "declared"` no evento                   |
| Transparência            | `/termos` e `/privacidade` linkados                             |
| Acesso/portabilidade     | `GET /api/lgpd/export` (conta inteira, ADMIN) e `?contato=<id>` |
| Eliminação               | `purgeContact()` com hard delete e auditoria sem PII            |

**Exportação JSON:** valida sessão real, abre `runWithTenant`, devolve anexo `no-store`/`noindex`, nunca inclui hash de senha, tokens ou sessões.

**Exclusão:** `purgeContact` exige ADMIN, apaga tarefas, notas, eventos, negócios e o contato, e grava `contact.purged` com só `{ contactId, deals, actorId }`. A UI pede para digitar `EXCLUIR` — confirmação de intenção; a proteção real é o papel no serviço. O direito ao esquecimento é a única exceção à timeline append-only.

**Operação concluída em 09/12/2026:** restore do backup testado, `SENTRY_AUTH_TOKEN` registrado (sourcemaps), alerta de erros, uptime 99,5% e Supabase em São Paulo — detalhes no checklist `021`.

### 15.4 Observabilidade (013 + 022)

- **Sentry (SDK oficial):** `instrumentation.ts` registra os runtimes Node e Edge, `instrumentation-client.ts` registra o browser com Replay mascarado e `app/global-error.tsx` cobre o layout raiz. `lib/sentry.ts` aplica o `beforeSend`: `scrubErrorText` (e-mail/telefone → `[email]`/`[telefone]`) e `sanitizeAnalyticsProps` em `extra`/`tags`; o usuário vai só como ID. `reportError()` continua sendo o ponto explícito para erros tratados.
- **PostHog:** no servidor, `trackEvent` adiciona conta e papel, filtra PII e envia por HTTP (proxy same-origin `/ingest`); logs saem por OTLP em `lib/posthog-logger.ts`. No browser, `posthog-js` faz o `identify` com **apenas** `role` e `account_id` (`lib/analytics-identity.ts`) e `capture_exception` no erro global. Sem `NEXT_PUBLIC_POSTHOG_KEY`, vira no-op; em produção (08/12) a chave está configurada e o init usa `api_host: "/ingest"`.
- Eventos: `user_opened_app`, `today_viewed`, `contact_created`, `lead_created`, `lead_captured`, `deal_created`, `deal_moved`, `deal_reopened`, `deal_won`, `deal_lost`, `task_completed`, `next_action_set`, `$exception`.

`lib/privacy.ts` bloqueia chaves como `name`, `phone`, `email`, `password`, `note` (inclusive em pt-BR e caixa alta). Não substitui disciplina: **todo evento novo precisa de teste ou revisão de PII**.

### 15.5 Riscos aceitos

Token de convite em texto plano; rate limit em memória; sem CAPTCHA; sem RLS; `picomatch` apenas em dev/build; `eslint@9` fixado pelo template do Next. Todos com saída registrada na seção 20.

---

## 16. PWA, mobile-first e fuso horário

### 16.1 PWA conservador

O app é instalável, mas **nunca guarda dado autenticado em cache**:

```text
 install  → pré-cache de /offline e ícones (sem skipWaiting automático)
 activate → apaga caches antigos + clients.claim()
 fetch    → só GET, mesma origem
             navegação → NETWORK FIRST (falhou? /offline ou 503)
             /_next/static e /icons → CACHE FIRST com revalidação
             resto → navegador decide
```

Um dado velho na tela “Hoje” é pior que “sem conexão”: o vendedor pode ligar para quem já foi atendido. O `PwaRegister` mostra “Nova versão disponível” com botão **Atualizar**. O manifest tem `start_url: "/hoje"`, `standalone`, `portrait` e, após a identidade visual, `background_color` e `theme_color` em `#f4f5f0` (papel frio). Sem push, background sync nem cache de dados.

### 16.2 Mobile de verdade

- navegação inferior no celular (`MobileNav`, alvos de 64 px e indicador cobalto) e horizontal no desktop (`AppNav`);
- `/negocios` decide lista ou kanban **no servidor** pelo `user-agent`; `?view=` é o escape;
- ações de WhatsApp e telefone são links diretos (`wa.me`/`tel:`);
- formulário público em coluna única, datas e moeda em pt-BR (`Intl`).

Não há detecção no cliente para esconder conteúdo já renderizado: isso evitaria buscar board **e** lista para descartar um.

### 16.3 Fuso horário: não assumir `-03:00`

O banco guarda UTC, mas “hoje” é pergunta **local**. `lib/timezone.ts` usa `Intl.DateTimeFormat` (sem dependência) para:

| Função                                              | Serve para                                |
| --------------------------------------------------- | ----------------------------------------- |
| `resolveTimeZone`                                   | `Account.timezone` ou `America/Sao_Paulo` |
| `dateKeyInTimeZone` / `todayKeyInTimeZone`          | chave `YYYY-MM-DD` local                  |
| `startOfDayInTimeZone` / `startOfNextDayInTimeZone` | intervalo `[start, end)` do dia           |
| `parseDateKeyInTimeZone`                            | “2026-11-16” + 9h local → UTC             |
| `formatDayLabelInTimeZone` / `formatTimeInTimeZone` | “sexta-feira, 20 de novembro” / “09:00”   |
| `calendarDaysBetweenKeys` / `addDaysToDateKey`      | “há 2 dias” sem erro de DST               |

Onde importa: fila do dia, conclusão às 9h locais, adiamento às 18h locais, períodos do painel e rótulos relativos. O fuso é da **conta**, não do usuário (vendedor viajando vê o “hoje” da empresa).

---

## 17. Identidade visual “Pauta de campo”

> **Em uma frase:** um caderno de trabalho bem cuidado em interface — papel frio, tinta forte, uma cor de ação e estrutura por réguas e alinhamento, não por cartões flutuantes.

Essa foi a entrega do PR #28 (merge `9d71679`), com o ajuste de pool do PR #29 na sequência. **Nenhum fluxo, regra de negócio ou migration mudou.** O objetivo era que a tela “Hoje” parecesse a pauta do dia, o Funil a mesa de trabalho e o login a primeira impressão.

### 17.1 A paleta

| Token                | Claro     | Uso                                      |
| -------------------- | --------- | ---------------------------------------- |
| `--background`       | `#F4F5F0` | Papel frio, sem creme                    |
| `--foreground`       | `#191D1B` | Tinta                                    |
| `--card`             | `#FFFFFF` | Superfícies de trabalho                  |
| `--primary`          | `#2447D8` | Cobalto: ação, link, item ativo, “hoje”  |
| `--primary-hover`    | `#1B36B0` | Hover do cobalto                         |
| `--secondary`        | `#E7EAF5` | Apoio frio                               |
| `--muted`            | `#EAECE5` | Fundo de coluna, hover, campos discretos |
| `--muted-foreground` | `#5F665F` | Texto secundário (5,4:1 no papel)        |
| `--border`           | `#D9DCD4` | Réguas e contornos                       |
| `--destructive`      | `#C43D2E` | Atraso e perda — nunca decoração         |
| `--success`          | `#167A5B` | Concluído e “em dia”                     |
| `--warning`          | `#9A5B00` | Perto do prazo / atenção                 |
| `--ring`             | `#2447D8` | Foco visível                             |

Dark mode segue a mesma lógica (fundo `#101412`, cobalto claro `#8fa6ff`). Não há toggle na UI; os tokens ficam definidos para o sistema não quebrar.

### 17.2 Tipografia e estilo

- **Archivo** variável (eixo `wdth`) no lugar da Geist Sans. Geist Mono ficou só no texto de confirmação de exclusão.
- Palavra-marca e títulos com `font-stretch` levemente expandido; corpo e dados na largura normal. Números tabulares em valores e contadores.
- **Uma família só.** Sem serifada, sem monoespaçada em rótulo, sem caixa alta com tracking.
- Datas e rótulos em caixa de frase: “Sexta-feira, 20 de novembro”.
- Componentes base: botão primário com hover cobalto escuro, outline branco, badge retangular, card com borda em vez de anel, input branco, `--radius: 0.5rem`.

### 17.3 Os seis princípios

1. **A pauta manda.** Data, atraso e próxima ação vêm primeiro.
2. **Estrutura é informação.** A trilha lateral diz “atrasada”; a barra da etapa diz a probabilidade. Nada é decorativo.
3. **Uma cor de ação.** Cobalto só onde se clica; vermelho só para atraso/perda; verde só para concluído.
4. **Menos cartão, mais lista.** Tarefas são linhas de pauta; o cartão fica onde há arrastar.
5. **Um gesto forte.** O painel tipográfico do login é a assinatura da marca.
6. **Nada de cara de template.** Sem “·”, sem travessão decorativo, sem gradiente, sem sombra difusa.

### 17.4 Antes e depois, em figura

```text
 LOGIN (desktop)
 ┌───────────────────────────┬──────────────────────────┐
 │ Tervian                   │  Entrar                  │
 │                           │  Acesse o painel…        │
 │ Quem chamar hoje,         │  E-mail [__________]     │
 │ sem adivinhar.            │  Senha  [__________]     │
 │                           │  [ Entrar ]              │
 │        ( 2º )  ← marca d'água                        │
 └───────────────────────────┴──────────────────────────┘

 SHELL
 ┌─────────────────────────────────────────────────────────────┐
 │ Tervian   Hoje  Negócios  Contatos  Painel  Equipe  Config. │ ← régua, item ativo sublinhado
 │                                     Buscar  Ana  Sair       │
 ├─────────────────────────────────────────────────────────────┤
 │ conteúdo alinhado à esquerda (Hoje 768px, Funil 1280px)     │
 └─────────────────────────────────────────────────────────────┘
```

No celular, o painel de marca do login desaparece e o formulário ocupa a tela com a mesma tipografia. Rótulos acessíveis (`E-mail`, `Senha`, `Nome da empresa`, `Seu nome`) foram preservados — os testes dependem deles.

### 17.5 O que mudou em cada superfície

| Superfície     | Mudança visível                                                                                                                                                            |
| -------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Fundação       | `globals.css` com tokens claros/escuros, `--radius`, `.font-brand`, `.text-page-title`; `manifest.ts` alinhado ao papel                                                    |
| Shell          | `components/brand.tsx` (palavra-marca com ponto cobalto), `components/app-nav.tsx` (item ativo com `aria-current`), header de 64 px, avatar com iniciais, sair discreto    |
| Hoje           | Data como âncora, saudação em Archivo, resumo em **uma barra**, lista contínua com trilha lateral, ações 2×2 no celular                                                    |
| Login/cadastro | Split cobalto no desktop, sem cartão, “2º” como marca d’água                                                                                                               |
| Funil          | Colunas de 296 px com contagem, valor e barra de probabilidade; cartões sem sombra; chips cobalto na próxima ação; abas com sublinhado                                     |
| Herdadas       | Contatos, Painel, Configurações, Equipe, importação, detalhes e páginas públicas receberam título padronizado, KPIs sem caixa alta e gráficos em cobalto/ocre              |
| E2E            | Expectativas de copy acompanharam a mudança (`·` → vírgula) e o card do kanban passou a ser escopado pelo link do negócio, porque contato e título agora são nós distintos |

### 17.6 Verificação e estado

`format:check`, `lint`, `typecheck`, `test` (25 arquivos, 197 testes naquele commit) e `build` verdes. E2E: 12 testes dos arquivos afetados passaram; a importação de 5.000 linhas ficou limitada pelo pooler remoto, como explicado na seção 12. O CI final na `master` (`84c71d2`) completou com sucesso. Screenshots desktop (1440×960) e mobile (390×844) foram revisados antes e depois.

> **Lição de bolso:** quando o visual muda, **rótulos acessíveis são contrato**. Mudamos a copy visível, mas mantivemos `Concluir`, `Arrastar <negócio>`, os headings `Novo`/`Contatado` e a saudação `Olá,` usados pelos testes.

---

## 18. Testes, qualidade e CI

> **Ideia simples:** teste não é enfeite. Aqui ele é a prova de que o vendedor não vai vazar dados de outra empresa nem ficar sem saber quem chamar.

### 18.1 A pirâmide atual

```text
        ┌───────────────────────────────────────────┐
   E2E  │  8 specs · 13 cenários · 2 navegadores    │  ← fluxo de verdade, pela UI
        │  26 execuções (22 passam, 4 skip mobile)  │
        └───────────────────┬───────────────────────┘
                            ▼
        ┌───────────────────────────────────────────┐
  INTEG │  10 arquivos · 85 testes · banco real     │  ← regras de negócio e tenant
        └───────────────────┬───────────────────────┘
                            ▼
        ┌───────────────────────────────────────────┐
  UNIT  │  22 arquivos · 132 testes · sem banco     │  ← rápido, funções puras e schemas
        └───────────────────────────────────────────┘
                    32 arquivos · 217 testes
```

Os números são da base atual (`bbd0dc2`), somando unidade + integração. As tarefas 017, 019 e 020 elevaram a suíte de 165 para **197 testes**; a 022, o kill-switch e a correção de PII acrescentaram os demais; o fechamento da 021 trouxe cobertura de painel/métricas, busca, exportação, formulário público, notas e LGPD. Com Postgres local (ou efêmero no CI) a suíte fica verde: **217 testes**. `npm run test:coverage` mede **82,0% de statements e 82,8% de linhas** em `server/services/`.

### 18.2 O que cada camada garante

| Camada     | O que cobre                                                                                                                                                                                        | Onde está            |
| ---------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------- |
| Unidade    | Telefone E.164, Zod de cada entidade, datas/fuso, previsão ponderada, CSV de saída, higienização de PII, identidade do PostHog sem PII, render de `{nome}/{empresa}/{vendedor}`, limites de etapas | `tests/unit/`        |
| Integração | `createLead`, follow-up, fechamento, **isolamento entre duas contas**, convites, mensagens, reordenação de etapas, painel/métricas, busca, exportação CSV, formulário público, notas e LGPD        | `tests/integration/` |
| E2E        | Cadastro → convite → login, “Hoje” → concluir → próxima ação, kanban, importação, formulário público, mensagens prontas, etapas do funil, performance                                              | `e2e/`               |

Specs E2E (8 arquivos): `auth`, `today`, `kanban`, `import`, `public-form`, `performance`, `message-templates` (novo), `pipeline-stages` (novo). Cada teste cria **a própria conta** — a ordem não importa, e nenhum dado de produção é tocado. A conta demo do seed só entra no teste de performance.

**Skips intencionais:** importação de 5.000 linhas, arrastar card e fechar negócio no kanban, e medição de rede rodam só no **desktop**. No celular o funil abre em lista e a rede é medida uma vez só.

### 18.3 Como o CI protege o branch

```mermaid
flowchart LR
    P["push / PR"] --> C["job checks<br/>Postgres efêmero"]
    C --> F["format:check"]
    F --> L["lint"]
    L --> A["npm audit<br/>--omit=dev --omit=optional"]
    A --> T["typecheck"]
    T --> U["npm test<br/>217 testes"]
    U --> B["build"]
    B --> E["job e2e<br/>seed + 200 tarefas + Chromium"]
    E --> R["relatório Playwright<br/>artifact de 7 dias"]
```

- Postgres 17 efêmero por job, com migrations aplicadas do zero (`prisma migrate deploy`).
- `DATABASE_URL`/`DIRECT_URL` apontam para `localhost`; segredos são valores **somente de CI**.
- `checks` roda primeiro; `e2e` só começa se ele passar (`needs: checks`).
- No E2E, o `webServer` usa `npm run start` (build de produção); local, sem `CI`, usa `npm run dev`.
- `retries: 1` no CI, `workers: 1` sempre — os testes criam contas reais e o Better Auth limita login por IP.

### 18.4 Por que a suíte local pode falhar onde o CI passa

Duas diferenças de ambiente já custaram tempo de debug:

| Sintoma local                                                                                                                                  | Causa                                                                            | Status                                                                                       |
| ---------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------- |
| Testes de integração/autenticação falham com `Authentication failed against the database server... credentials for \`postgres\` are not valid` | O `.env` local aponta para o pooler remoto, com credenciais diferentes das do CI | No CI, com Postgres local, passam (121 passed, 64 skipped, 12 failed **somente localmente**) |
| Importação de 5.000 linhas estoura o timeout de 5 min no E2E local                                                                             | Cada lote de 100 leva ~100 s no pooler remoto; em 5 min foram 300/5.000 linhas   | CI passa; smoke de 200 linhas validou prévia e relatório localmente                          |

> **Regra para o mantenedor:** antes de chamar um teste de “quebrado”, rode com `DATABASE_URL` local. Se passar no CI, é diferença de infra, não regressão de código.

Localmente os arquivos de integração rodam em série (`fileParallelism: !process.env.CI`) porque o pooler em session mode limita 15 conexões. O `max: 3` do adapter complete a proteção.

### 18.5 Bugs que o E2E encontrou e já corrigiu

- **Cadastro perdia campos após erro de validação.** React 19 reseta inputs não controlados depois de uma Server Action; a action passou a devolver `companyName`, `name` e `email` no estado e o formulário usa `defaultValue`. Senha não volta.
- **Relatório dizia “0 novos negócios”.** `dealsCreated` só era incrementado no modo “criar novo” de duplicados; corrigido e coberto em `leads.test.ts`.
- **Seletores frágeis.** `role=alert` também casa com o announcer de rotas do Next; os testes filtram pelo texto. O destino pós-cadastro é `/hoje`, não `/`.

**Cobertura (09/12):** `@vitest/coverage-v8` instalado e `npm run test:coverage` mede **82,0% de statements / 82,8% de linhas** em `server/services/` — acima da meta ~80% da checklist `021`. O relatório HTML fica em `coverage/` (ignorado pelo Git).

---

## 19. Decisões transversais e o porquê

| Decisão                                 | Alternativa descartada                       | Motivo                                                                                                                                 |
| --------------------------------------- | -------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| Isolamento por extensão Prisma + ALS    | Confiar em `where` manual / RLS              | Um `where` esquecido vaza cliente; a extensão é fail-closed e o teste estrutural falha no CI se um model novo não for classificado     |
| Server Actions como transporte          | API REST interna                             | Menos superfície de autenticação, tipos compartilhados, `revalidatePath` integrado e progressive enhancement                           |
| `createLead()` único caminho de entrada | Lógica repetida em cada canal                | A promessa “lead vira contato + negócio + tarefa” não pode divergir entre manual, CSV e formulário                                     |
| `nextActionAt` desnormalizado           | Derivar da tarefa mais antiga a cada leitura | Ordenação indexada e painel rápidos; preço: sincronizar na mesma transação                                                             |
| Timeline append-only e JSON             | Atualizar registro de estado                 | Auditoria confiável, desfazer com snapshot e rótulos que mudam sem migration                                                           |
| Papel vem da sessão                     | Papel escondido no FormData                  | Esconder botão não é autorização                                                                                                       |
| Prisma semicolon cru bloqueado no lint  | Usar `$queryRaw` quando der vontade          | Um SQL cru furaria o `accountId` automático                                                                                            |
| Cache só de assets no PWA               | Cachear páginas autenticadas                 | Dado velho na “Hoje” é pior que “sem conexão”                                                                                          |
| Sentry com SDK; PostHog híbrido         | Tudo por `fetch` ou tudo por SDK             | Sentry ganha stack legível/replay sem pesar na resposta; PostHog usa SDK no browser e HTTP/OTLP no servidor, com PII barrada na origem |
| Cadências no schema, sem executor       | Já entregar automação no MVP                 | Fronteira de escopo; vira P1 (RF-33)                                                                                                   |
| Ganho/perdido é `status`, não etapa     | Criar etapas “Ganho”/“Perda”                 | Uma fonte de verdade só; fechar é evento de negócio                                                                                    |
| Fuso da conta, não do navegador         | Usar `-03:00` fixo                           | Vendedor viajando vê o “hoje” da empresa; DST resolvido por `Intl`                                                                     |
| Mensagens prontas com `wa.me`           | WhatsApp Business API                        | Sem custo de integração no piloto; botão é link                                                                                        |
| `max: 3` no pool do Postgres            | Pool sem limite                              | Pooler remoto com múltiplos workers esgotava conexões                                                                                  |

---

## 20. O que está pronto, o que é P1 e o que falta

### 20.1 Entregue (P0 + os cinco primeiros itens do P1)

| Tarefa / item                 | Entrega                                                            | Estado   |
| ----------------------------- | ------------------------------------------------------------------ | -------- |
| 001–004                       | Fundação, modelo de dados, auth e isolamento multi-tenant          | ✅       |
| 005–008                       | Contatos/captura, funil/kanban, motor “Hoje”, timeline/notas/busca | ✅       |
| 009–011                       | Importação CSV, formulário público, painel do gestor               | ✅       |
| 012–014                       | PWA/mobile, segurança/LGPD/observabilidade, testes e QA            | ✅ 09/12 |
| 017 (**RF-25, RF-53, RF-54**) | Reabrir negócio, conversão + motivos de perda, exportação CSV      | ✅ 17/11 |
| 018                           | Auditoria de dependências: produção em 0 vulnerabilidades          | ✅ 17/11 |
| 019 (**RF-36**)               | Modelos de mensagem com variáveis + composer na “Hoje”             | ✅ 19/11 |
| 020 (**RF-24**)               | ADMIN edita nome, ordem e probabilidade das etapas                 | ✅ 20/11 |
| Chore                         | Identidade visual “Pauta de campo” (PR #28)                        | ✅ 20/11 |
| Fix                           | Limite de conexões do pool Postgres (PR #29)                       | ✅ 20/11 |
| Chore                         | Kill-switch de cadastro `SIGNUPS_ENABLED` (PR #30)                 | ✅ 21/11 |
| PostHog                       | SDK no browser + proxy `/ingest` + logs OTLP (PR #34)              | ✅ 08/12 |
| 022                           | Sentry com SDK oficial: erros, tracing e replay (PR #35)           | ✅ 08/12 |

Nenhuma dessas entregas de P1 criou migration: os models `MessageTemplate` e `CadenceRule` já existiam no schema inicial.

### 20.2 Ainda do P1 (entra só depois do piloto validado)

| Item  | O que é                                     | Por que ficou de fora                                        |
| ----- | ------------------------------------------- | ------------------------------------------------------------ |
| RF-33 | Cadências por etapa + executor de jobs      | PRECISA de job idempotente, tela de config e log de execução |
| RF-34 | Alerta de negócio parado (X dias)           | Depende de definição de “parado” com o usuário               |
| RF-35 | Resumo diário por e-mail às 8h              | Depende de domínio verificado no Resend e do fuso da conta   |
| RF-43 | Tags e filtros por origem/etapa/responsável | Escopo de filtro ainda a validar no piloto                   |
| RF-05 | Login com Google                            | Conta OAuth a configurar                                     |

**Critério de entrada do MVP+:** ≥ 70% dos vendedores do piloto usando em dias úteis **e** ≥ 2 empresas dizendo que não voltariam para a planilha.

### 20.3 Pendências que não são código (tarefa 016)

- 10–15 entrevistas, protótipo clicável testado com 5 pessoas e baseline de 30 dias;
- 3 empresas onboardadas e 3 semanas de piloto acompanhado;
- **Concluído em 09/12 (checklist `021`):** `SENTRY_AUTH_TOKEN`, alerta de erros, restore de backup, uptime, DSNs em Preview, Supabase em **São Paulo**, e-mail de privacidade, jurídico e treinamento;
- **Concluído em 09/12:** Lighthouse/4G, teste em aparelho real e cobertura de `server/services/` (82%);
- **Ainda em aberto:** conta e domínio verificados no Resend para e-mails reais e patch do `picomatch` (GHSA-fc5q-39xc-vjpf) — só afeta dev/build.

### 20.4 O que o produto não promete hoje

WhatsApp API, envio automático de mensagens, push real, múltiplos funis, comissões, relatórios avançados, domínio próprio no formulário público, rate limit distribuído e CAPTCHA. Estão fora de escopo ou no P1/P2 — nunca “esquecidos”.

---

## 21. Glossário

| Termo                   | Significado simples                                                                    |
| ----------------------- | -------------------------------------------------------------------------------------- |
| **Tenant / conta**      | A empresa dona dos dados. O `Account.id` aparece como `accountId` em quase toda tabela |
| **Owner / responsável** | Usuário dono do contato/negócio/tarefa                                                 |
| **`ownerScope`**        | Filtro que limita a consulta aos registros do próprio vendedor (admin vê todos)        |
| **Lead**                | Pessoa/prospect recém-capturada; gera contato + negócio + tarefa                       |
| **Negócio (deal)**      | Oportunidade com valor, etapa e próxima ação                                           |
| **Próxima ação**        | `nextActionAt` + uma `Task` aberta. É o coração do produto                             |
| **ALS**                 | `AsyncLocalStorage`: carrega `accountId`, `userId` e `role` durante a requisição       |
| **`tenantDb()`**        | Client Prisma que injeta `accountId` sozinho em toda operação de domínio               |
| **`prismaBase`**        | Client de sistema (auth, signup, seed, slug público, LGPD). Uso restrito               |
| **RSC**                 | React Server Component: renderiza no servidor, sem JS no cliente                       |
| **Server Action**       | Função no servidor chamada diretamente pela UI para mutar dados                        |
| **`instant = false`**   | Sinal para o Next 16 não pré-renderizar com dados velhos na área logada                |
| **Revalidação**         | `revalidatePath` após mutação: diz ao Next para buscar dados frescos                   |
| **Soft delete**         | `deletedAt` preenchido: some da fila, mas o histórico fica                             |
| **Timeline**            | Log de eventos imutável (`TimelineEvent`), com payload em JSON                         |
| **Snapshot**            | Cópia do estado anterior dentro do evento, usada pelo “Desfazer”                       |
| **Fuso da conta**       | `Account.timezone` (padrão `America/Sao_Paulo`); define o “hoje”                       |
| **CSP / nosniff**       | Cabeçalhos que reduzem o que o navegador pode carregar/interpretar                     |
| **PII**                 | Dado pessoal identificável (nome, telefone, e-mail) — barrado em logs e analytics      |
| **Honeypot**            | Campo escondido que bot preenche; humano não vê                                        |
| **Chunk**               | Lote de 100 linhas da importação                                                       |

---

## 22. Apêndices

### A. Comandos que valem decorar

```bash
npm run dev             # desenvolvimento (Turbopack)
npm run build           # prisma generate + next build
npm run typecheck       # next typegen + tsc --noEmit
npm run format:check    # Prettier em modo verificação
npm run lint            # ESLint
npm test                # Vitest: unidade + integração
npm run e2e             # Playwright: mobile + desktop
npx playwright test --project=desktop-chrome
npm run db:migrate      # create-only + deploy (pooler não tem shadow DB)
npm run db:seed         # conta demo determinística
npx tsx e2e/seed-perf.ts # 200 tarefas para o teste de performance
```

### B. Fontes desta explicação

- Código no `master` @ `bbd0dc2` (merge dos PRs #28–#37).
- Notas em `.notes/`: `000`–`022`, `chore-identidade-visual.md`, `chore-bloqueio-cadastro.md`, `lgpd-operacao.md` e `todo.md`.
- PRD original e os critérios de aceite de cada tarefa.
- `.github/workflows/ci.yml`, `vitest.config.ts`, `playwright.config.ts` e `lib/prisma.ts`.

### C. Linha do tempo recente

| Data  | Commit / PR     | Mudança                                              |
| ----- | --------------- | ---------------------------------------------------- |
| 17/11 | tarefa 017      | Reabrir negócio, conversão/motivos, exportação CSV   |
| 17/11 | tarefa 018      | Auditoria de dependências                            |
| 19/11 | tarefa 019      | Modelos de mensagem + correção de overflow no mobile |
| 20/11 | tarefa 020      | Edição das etapas do funil                           |
| 20/11 | #28 → `9d71679` | Identidade visual “Pauta de campo”                   |
| 20/11 | #29 → `84c71d2` | Limite do pool do Postgres                           |
| 21/11 | #30 → `c26f0b4` | Kill-switch de cadastro (`SIGNUPS_ENABLED`)          |
| 08/12 | #34 → `a19b122` | PostHog: SDK no browser + proxy `/ingest`            |
| 08/12 | #35 → `fa7f201` | Sentry com SDK oficial Next.js (022)                 |
| 08/12 | Vercel          | Chave do PostHog no build e redeploy validado        |
| 09/12 | #36/#37         | LGPD no `identify` do PostHog + docs da produção     |
| 09/12 | checklist `021` | Lançamento validado: 82% de cobertura, 217 testes    |

### Fechamento

Se você leu até aqui, já tem o modelo mental que importa:

```text
LEAD ENTRA → createLead() → contato + negócio + tarefa + evento (1 transação)
                                   │
                                   ▼
                          HOJE: quem chamar, por quê
                                   │
                    concluir → próxima ação OU ganho/perdido
                                   │
                                   ▼
                       timeline registra o que aconteceu
```

Tudo o mais — papéis, tenant, fuso, métricas, visual, testes — existe para proteger esse caminho. Quando entrar uma feature nova, comece respondendo: **qual dessas quatro caixas ela muda, e qual invariante ela pode quebrar?** Se a resposta for “nenhuma”, talvez ela não precise existir.
