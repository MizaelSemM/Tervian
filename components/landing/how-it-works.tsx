const STEPS = [
  {
    number: "1",
    title: "O lead entra",
    text: "Manual, importação CSV ou formulário público. Na hora vira contato, negócio e uma primeira tarefa com data e responsável.",
    mock: (
      <div className="flex items-end gap-2 border border-border p-3 rounded-lg text-xs" aria-hidden>
        <input
          defaultValue="Nome"
          className="w-20 border border-border px-2 py-1 text-xs rounded-md"
          disabled
        />
        <input
          defaultValue="Telefone"
          className="w-24 border border-border px-2 py-1 text-xs rounded-md"
          disabled
        />
        <button
          className="px-3 py-1 text-xs font-medium border border-border rounded-md bg-background hover:bg-muted"
          disabled
        >
          Salvar
        </button>
      </div>
    ),
  },
  {
    number: "2",
    title: "A tela Hoje mostra quem chamar",
    text: "A fila separa atrasadas, tarefas de hoje e concluídas. O vendedor abre o app e já sabe por onde começar.",
    mock: (
      <div
        className="flex items-center gap-3 border-l-4 border-primary pl-3 pr-2 py-2 rounded-r-lg text-xs"
        aria-hidden
      >
        <div className="flex-1">
          <p className="text-sm font-medium text-foreground">Proposta para Loja Central</p>
          <p className="text-xs text-muted-foreground">Hoje · 14h · João</p>
        </div>
        <span className="text-xs font-medium tnum text-foreground">R$ 1.800</span>
      </div>
    ),
  },
  {
    number: "3",
    title: "Concluir exige o próximo passo",
    text: "Ao registrar o resultado, você escolhe a próxima data ou fecha o negócio como ganho ou perdido. Nada fica solto.",
    mock: (
      <div
        className="flex items-center gap-3 border border-border p-3 rounded-lg text-xs"
        aria-hidden
      >
        <span className="border border-success bg-success/10 text-success px-2 py-0.5 rounded-md">
          Interesse mantido
        </span>
        <span className="ml-auto text-xs font-medium text-muted-foreground">
          Próxima data: segunda
        </span>
      </div>
    ),
  },
] as const;

/**
 * Como funciona em três passos. Número gigante, título e uma frase por passo,
 * ligados por uma régua horizontal. Cada passo traz um mini-mockup do produto.
 */
export function HowItWorks() {
  return (
    <section
      id="como-funciona"
      className="section wrap"
      aria-labelledby="passos-titulo"
      data-reveal
    >
      <div className="wrap">
        <p className="text-sm font-medium text-primary mb-2">Como funciona</p>
        <h2 id="passos-titulo" className="section-title mt-2">
          Três passos, sem planilha paralela
        </h2>

        <div className="mt-12 flex flex-col md:flex-row gap-8 items-start">
          {STEPS.map((step, idx) => (
            <div key={step.number} className="flex-1 flex flex-col gap-5 relative">
              <div className="flex items-start gap-4">
                <span className="tnum text-[72px] font-semibold text-primary leading-none select-none">
                  {step.number}
                </span>
                <div>
                  <h3 className="text-lg font-semibold text-foreground">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{step.text}</p>
                </div>
              </div>
              {idx < STEPS.length - 1 && (
                <div className="relative top-[36px] h-[1px] w-full border-t border-border hidden md:flex" />
              )}
              <div className="border border-border p-3 rounded-lg">{step.mock}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
