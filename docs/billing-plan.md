# Billing Plan - Tervian

## Campos futuros em `Account` (planejados, sem migration)

- `plan`: ID do plano contratado (ex: "starter", "team")
- `subscriptionStatus`: status da assinatura (active, past_due, trial, canceled)
- `billingCustomerId`: ID do cliente no provedor de pagamento
- `currentPeriodEnd`: data de fim do período atual
- `trialEndsAt`: data em que o teste termina

## Webhook futuro `app/api/webhooks/billing/route.ts` (sem sessão, exceções legítimas)

- Verificação de assinatura usando `prismaBase.subscription` ou tabela própria
- Idempotência por `event.id` (verificar se já foi processado)
- Resposta rápida (200 OK) sem awaits custosos
- Gate único `requireActivePlan`, com política pendente para:
  - `trial` (ainda dentro do período de teste)
  - `past_due` (falha de pagamento)
  - `cancelado` (solicitação de cancelamento)
- Política pendente: reembolso, notas fiscais, impostos

## Eventos futuros sem PII

- `checkout_started`: `plan_id`, `location`, `timestamp`
- `subscription_activated`: `plan_id`, `customer_id`, `start_date`
- `subscription_canceled`: `plan_id`, `customer_id`, `cancel_date`, `reason`
- Todos os dados de PII (nome, e-mail, telefone) devem ser removidos ou hasheados

## Próximos passos de produto

- Integração com provedor de pagamento (Pix, cartão, boleto)
- Nota fiscal eletrônica
- Política de reembolso
- `TERMS_VERSION` para controle de versão dos termos
- Cálculo de impostos (ICMS, ISS, etc.)
