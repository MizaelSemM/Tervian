import type { ReactElement } from "react";

import { Shield, User } from "lucide-react";

/**
 * Vendedor e gestor (etapa 3b). Duas colunas grandes: vendedor em papel com
 * borda, gestor em tinta. Itens curtos com ícone; o que é só de administrador
 * fica marcado explicitamente.
 */
export function Audience() {
  return (
    <section id="papeis" className="section wrap" aria-labelledby="papeis-titulo" data-reveal>
      <div className="wrap">
        <h2 id="papeis-titulo" className="section-title mb-10">
          Para quem vende e para quem coordena
        </h2>

        <div className="grid gap-10 md:grid-cols-2 md:gap-12">
          <AudienceColumn
            title="Vendedor"
            intro="Vê só as próprias tarefas e negócios. A tela Hoje responde quem chamar e por quê, com o histórico da conversa junto."
            items={[
              "Sua fila, só sua: contatos, negócios e tarefas da sua conta",
              "Atrasadas primeiro, tarefas de hoje e concluídas",
              "WhatsApp, ligação e mensagem direto da linha do negócio",
            ]}
          />
          <AudienceColumn
            title="Gestor"
            intro="Vê a equipe inteira: funil, negócios parados, conversão e motivos de perda."
            icon={<Shield className="w-6 h-6" />}
            tinta
            items={[
              { text: "Funil e negócios parados por vendedor", admin: true },
              { text: "Reatribuição de carteira em lote", admin: true },
              { text: "Exportação CSV e edição das etapas do funil", admin: true },
            ]}
          />
        </div>
      </div>
    </section>
  );
}

function AudienceColumn({
  title,
  intro,
  icon,
  items,
  tinta,
}: {
  title: string;
  intro: string;
  icon?: ReactElement;
  items: Array<string | { text: string; admin?: boolean }>;
  tinta?: boolean;
}) {
  const dotColor = tinta ? "bg-background" : "bg-primary";
  const introColor = tinta ? "text-background/90" : "text-muted-foreground";
  const itemColor = tinta ? "text-background" : "text-foreground";
  const adminBadge = tinta
    ? "border border-white/30 rounded px-1.5 py-0.5 text-[11px] font-medium text-white/80"
    : "border border-border rounded px-1.5 py-0.5 text-[11px] font-medium text-muted-foreground";

  return (
    <div
      className={`rounded-lg p-6 ${
        tinta
          ? "bg-foreground text-background border border-white/10"
          : "border border-border bg-card"
      }`}
    >
      <div className="flex items-start gap-3 mb-6">
        {icon ?? <User className="w-6 h-6 text-muted-foreground" aria-hidden />}
        <div>
          <h3 className="text-lg font-semibold text-foreground">{title}</h3>
          <p className={`mt-1 text-sm leading-relaxed ${introColor}`}>{intro}</p>
        </div>
      </div>
      <ul className="space-y-4">
        {items.map((raw) => {
          const item = typeof raw === "string" ? { text: raw } : raw;
          return (
            <li key={item.text} className="flex items-start gap-3">
              <span
                className={`mt-0.5 w-[10px] h-[10px] rounded-full ${dotColor} shrink-0`}
                aria-hidden
              />
              <p className={`text-sm leading-relaxed ${itemColor}`}>
                {item.text}
                {item.admin && (
                  <span className={`ml-2 inline-block ${adminBadge}`}>Somente administrador</span>
                )}
              </p>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
