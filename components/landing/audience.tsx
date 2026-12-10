/**
 * Vendedor e gestor (etapa 3). Duas colunas curtas; a visão de cada papel é
 * diferente, mas vem dos mesmos dados da conta.
 */
export function Audience() {
  return (
    <section
      id="papeis"
      className="border-b border-border"
      aria-labelledby="papeis-titulo"
      data-reveal
    >
      <div className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6">
        <h2 id="papeis-titulo" className="font-brand text-2xl font-semibold sm:text-3xl">
          Para quem vende e para quem coordena
        </h2>

        <div className="mt-10 grid gap-10 md:grid-cols-2 md:gap-12">
          <div className="border-t-4 border-primary pt-5">
            <h3 className="text-lg font-semibold">Vendedor</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              Vê só as próprias tarefas e negócios. A tela Hoje responde quem chamar e por quê, com
              o histórico da conversa junto.
            </p>
          </div>

          <div className="border-t-4 border-foreground pt-5">
            <h3 className="text-lg font-semibold">Gestor</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              Vê a equipe inteira: funil, negócios parados, sem próxima ação, conversão e motivos de
              perda. Pode reatribuir carteira em lote. Exportação CSV, painel e edição das etapas do
              funil são recursos de administrador.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
