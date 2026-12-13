/**
 * Recursos da landing v4: linhas editoriais (nome à esquerda, descrição à
 * direita). Só o que existe hoje.
 */
const FEATURES: Array<{ title: string; text: string; admin?: boolean }> = [
  {
    title: "Fila do dia",
    text: "Atrasadas primeiro, ações de hoje e concluídas. WhatsApp e ligação saem direto da linha.",
  },
  {
    title: "Funil",
    text: "Kanban ou lista, com etapas, valor, responsável e dias sem atividade.",
  },
  {
    title: "Mensagens prontas",
    text: "Modelos com nome, empresa e vendedor preenchidos. Você revisa e envia no seu WhatsApp.",
  },
  {
    title: "Importação de CSV",
    text: "Prévia das colunas, decisão sobre duplicados e relatório de erros antes de salvar.",
  },
  {
    title: "Formulário público",
    text: "Link próprio com QR code. O lead entra na fila do dia assim que é enviado.",
  },
  {
    title: "Painel do gestor",
    text: "Funil, negócios parados, conversão e motivos de perda.",
    admin: true,
  },
  {
    title: "Desfazer e app no celular",
    text: "Concluiu errado? Desfaça. O app instala na tela inicial do celular.",
  },
];

/**
 * Recursos em linhas editoriais. O item do gestor (Admin) é marcado explicitamente.
 */
export function Features() {
  return (
    <section id="recursos" className="lp-s lp-root" aria-labelledby="recursos-titulo" data-reveal>
      <div className="lp-w">
        <p className="lp-k">Recursos</p>
        <h2 id="recursos-titulo" className="lp-h2">
          O que já dá para usar.
        </h2>

        <div className="lp-rw">
          {FEATURES.map((feature) => (
            <div key={feature.title} className="lp-rw-item" data-lp="feature-row">
              <h3 className="lp-h3">
                {feature.title}
                {feature.admin && (
                  <span className="lp-tag" data-lp="feature-admin">
                    Admin
                  </span>
                )}
              </h3>
              <p className="lp-mut">{feature.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
