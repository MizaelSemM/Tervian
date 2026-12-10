const FEATURES = [
  {
    title: "Tela Hoje",
    text: "Atrasadas primeiro, ações de hoje e concluídas. WhatsApp e ligação saem direto da linha, sem abrir o detalhe.",
  },
  {
    title: "Funil e negócios",
    text: "Kanban ou lista, com etapas, valor, responsável, previsão e dias sem atividade.",
  },
  {
    title: "Mensagens prontas",
    text: "Modelos com {nome}, {empresa} e {vendedor}. Você copia, revisa e envia no seu WhatsApp.",
  },
  {
    title: "Importação de CSV",
    text: "Prévia das colunas, decisão sobre duplicados e relatório de erros antes de salvar.",
  },
  {
    title: "Formulário público",
    text: "Link com slug próprio, QR code e responsável padrão. O lead entra na fila do dia ao ser enviado.",
  },
  {
    title: "Painel do gestor",
    text: "Funil, previsão, negócios parados, sem próxima ação, atividade por vendedor, conversão e motivos de perda.",
  },
  {
    title: "Exportação CSV",
    text: "Contatos e negócios em arquivo para abrir no Excel ou levar para outra ferramenta.",
  },
  {
    title: "Desfazer e PWA",
    text: "Concluir, adiar e mudar etapa têm desfazer. O app instala na tela inicial do celular.",
  },
] as const;

/** Recursos que existem hoje. Nada de cadência automática, push ou API de WhatsApp. */
export function Features() {
  return (
    <section
      id="recursos"
      className="border-b border-border"
      aria-labelledby="recursos-titulo"
      data-reveal
    >
      <div className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6">
        <p className="text-sm font-medium text-primary">Recursos</p>
        <h2 id="recursos-titulo" className="font-brand mt-2 text-2xl font-semibold sm:text-3xl">
          O que já dá para usar
        </h2>

        <ul className="mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map((feature) => (
            <li key={feature.title} className="border-t-2 border-border pt-4">
              <h3 className="text-base font-semibold">{feature.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{feature.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
