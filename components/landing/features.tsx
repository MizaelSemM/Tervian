import { Check } from "lucide-react";

const PANELS = [
  {
    kind: "hoje",
    title: "Tela Hoje",
    caption:
      "Atrasadas primeiro, tarefas de hoje e concluídas. WhatsApp, ligação e mensagem saem direto da linha.",
    place: "col-start-1 col-span-2 row-start-1 row-span-1 md:col-span-1 md:row-span-1",
  },
  {
    kind: "kanban",
    title: "Funil kanban",
    caption: "Negócios por etapa, com valor, responsável, previsão e dias sem atividade.",
    place: "col-start-3 col-span-2 row-start-1 row-span-1 md:col-span-1 md:row-span-1",
  },
  {
    kind: "chips",
    title: "Mensagens prontas",
    caption: "Modelos com {nome}, {empresa} e {vendedor}. Você copia, revisa e envia.",
    place: "col-start-1 col-span-1 row-start-2 row-span-2 md:col-span-1 md:row-span-1",
  },
  {
    kind: "csv",
    title: "Importação de CSV",
    caption: "Prévia das colunas, decisão sobre duplicados e relatório de linhas com erro.",
    place: "col-start-2 col-span-1 row-start-2 md:col-span-1 md:row-span-1",
  },
  {
    kind: "qr",
    title: "Formulário público",
    caption:
      "Link com slug próprio, QR code e responsável padrão. O lead cai direto na fila do dia.",
    place: "col-start-3 col-span-1 row-start-2 md:col-span-1 md:row-span-1",
  },
  {
    kind: "chart",
    title: "Painel do gestor",
    caption: "Funil, negócios parados, conversão e motivos de perda da equipe.",
    place: "col-start-4 col-span-1 row-start-2 row-span-2 md:col-span-1 md:row-span-1",
  },
  {
    kind: "export",
    title: "Exportação CSV",
    caption: "Contatos e negócios em arquivo para abrir no Excel ou levar para outra ferramenta.",
    place: "col-start-1 col-span-1 row-start-4 md:col-span-1 md:row-span-1",
  },
  {
    kind: "undo",
    title: "Desfazer e PWA",
    caption: "Concluir, adiar e mudar etapa têm desfazer. O app instala na tela inicial.",
    place: "col-start-2 col-span-1 row-start-4 md:col-span-1 md:row-span-1",
  },
] as const;

/**
 * Recursos em grade assimétrica (bento). Só o que existe hoje — sem cadências,
 * push ou API do WhatsApp. Exportação, painel e edição de etapas são de administrador.
 */
export function Features() {
  return (
    <section id="recursos" className="section wrap" aria-labelledby="recursos-titulo" data-reveal>
      <div className="wrap">
        <p className="text-sm font-medium text-primary mb-2">Recursos</p>
        <h2 id="recursos-titulo" className="section-title mt-2">
          O que já dá para usar
        </h2>

        <div className="grid gap-4 md:grid-cols-4 lg:grid-cols-4 grid-rows-[minmax(180px,auto)_minmax(220px,auto)_minmax(220px,auto)_minmax(130px,auto)]">
          {PANELS.map((panel) => (
            <FeaturePanel key={panel.title} panel={panel} />
          ))}
        </div>
      </div>
    </section>
  );
}

function FeaturePanel({ panel }: { panel: (typeof PANELS)[number] }) {
  const isLarge = panel.kind === "hoje" || panel.kind === "kanban";
  const hidden = panel.kind === "hoje" || panel.kind === "kanban" || panel.kind === "chart";

  return (
    <div
      className={`${panel.place} rounded-lg border border-border p-4 lg:p-5 bg-card flex flex-col gap-3`}
      aria-hidden={hidden}
    >
      <div className="flex items-start gap-2">
        <VisualKind kind={panel.kind} large={isLarge} />
        <div>
          <h3 className={`font-semibold text-foreground ${isLarge ? "text-lg" : "text-base"}`}>
            {panel.title}
          </h3>
          <p className="mt-1 text-xs sm:text-sm leading-relaxed text-muted-foreground">
            {panel.caption}
          </p>
        </div>
      </div>
    </div>
  );
}

function VisualKind({ kind, large }: { kind: string; large: boolean }) {
  const size = large ? 10 : 6;

  switch (kind) {
    case "hoje":
      return (
        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-2">
            <span
              className={`w-[${size}px] h-[${size}px] rounded-full bg-destructive`}
              aria-hidden
            />
            <span className="text-[10px] font-medium text-muted-foreground truncate">
              Ligar para Ana Silva
            </span>
            <span className="ml-auto text-[10px] font-medium tnum text-foreground">R$ 4.200</span>
          </div>
          <div className="flex items-center gap-2">
            <span className={`w-[${size}px] h-[${size}px] rounded-full bg-primary`} aria-hidden />
            <span className="text-[10px] font-medium text-muted-foreground truncate">
              Proposta Loja Central
            </span>
            <span className="ml-auto text-[10px] font-medium tnum text-foreground">Hoje · 14h</span>
          </div>
          <div className="flex items-center gap-2">
            <span className={`w-[${size}px] h-[${size}px] rounded-full bg-muted`} aria-hidden />
            <span className="text-[10px] font-medium text-muted-foreground truncate">
              WhatsApp Paulo Mendes
            </span>
            <span className="ml-auto text-[10px] font-medium tnum text-foreground">—</span>
          </div>
        </div>
      );
    case "kanban":
      return (
        <div className="flex flex-col gap-2 h-full">
          {["Novo", "Negociação", "Ganho"].map((stage) => (
            <div key={stage} className="flex-1 flex-col gap-1">
              <span className="text-[10px] font-semibold text-muted-foreground">{stage}</span>
              <div className="flex flex-col gap-1">
                <CardMini title="Loja Central" />
                <CardMini title="Ana Silva" />
              </div>
            </div>
          ))}
        </div>
      );
    case "chips":
      return (
        <div className="flex flex-wrap gap-1.5">
          {["{nome}", "{empresa}", "{vendedor}"].map((chip) => (
            <span
              key={chip}
              className="border border-border rounded-lg px-2 py-0.5 text-[10px] text-muted-foreground"
            >
              {chip}
            </span>
          ))}
        </div>
      );
    case "csv":
      return (
        <div className="flex flex-col gap-1">
          <div className="flex gap-1 text-[10px]">
            <span className="text-muted-foreground">Contato</span>
            <span className="ml-auto text-muted-foreground">Telefone</span>
          </div>
          <div className="flex gap-1 text-[10px] text-foreground">
            <span>Ana Silva</span>
            <span className="ml-auto">11 9999-0001</span>
          </div>
          <div className="flex gap-1 text-[10px] text-foreground">
            <span>Loja Central</span>
            <span className="ml-auto">—</span>
          </div>
        </div>
      );
    case "qr":
      return (
        <div className="flex flex-col gap-1 items-center">
          <div
            className="qr w-[64px] h-[64px] rounded-lg border border-border bg-background"
            aria-hidden
          />
          <span className="text-[10px] text-muted-foreground">QR do formulário</span>
        </div>
      );
    case "chart":
      return (
        <div className="flex flex-col gap-2">
          <div className="flex items-end gap-1 h-[80px]">
            {[20, 55, 35, 80, 50].map((h) => (
              <div
                key={h}
                className="w-4 rounded-t-lg bg-muted"
                style={{ height: `${h}%` }}
                aria-hidden
              />
            ))}
          </div>
          <div className="flex justify-between text-[10px] text-muted-foreground">
            <span>Seg</span>
            <span>Sex</span>
          </div>
        </div>
      );
    case "export":
      return (
        <div className="flex items-center gap-2">
          <Check className="w-5 h-5 text-success" aria-hidden />
          <span className="text-xs font-medium text-foreground">download.csv</span>
        </div>
      );
    case "undo":
      return (
        <div className="flex items-center gap-2">
          <span className="border border-border rounded-lg px-2 py-1 text-[10px] text-muted-foreground">
            Desfazer
          </span>
          <span className="text-xs text-muted-foreground">App instalável</span>
        </div>
      );
    default:
      return null;
  }
}

function CardMini({ title }: { title: string }) {
  return (
    <div className="border border-border rounded-lg p-1.5 text-[10px] text-foreground">
      <div className="flex justify-between mb-0.5">
        <span className="font-medium">{title}</span>
        <span className="text-muted-foreground">—</span>
      </div>
      <div className="w-[60%] h-2 bg-muted rounded-full" aria-hidden />
    </div>
  );
}
