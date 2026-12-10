const STEPS = [
  {
    number: "1",
    title: "O lead entra",
    text: "Manual, importação CSV ou formulário público. Na hora vira contato, negócio e uma primeira tarefa com data e responsável.",
  },
  {
    number: "2",
    title: "A tela Hoje mostra quem chamar",
    text: "A fila separa atrasadas, tarefas de hoje e concluídas. O vendedor abre o app e já sabe por onde começar.",
  },
  {
    number: "3",
    title: "Concluir exige o próximo passo",
    text: "Ao registrar o resultado, você escolhe a próxima data ou fecha o negócio como ganho ou perdido. Nada fica solto.",
  },
] as const;

/**
 * Como funciona em três passos. A régua vertical já está no markup com o estado
 * final visível; a etapa 4 só anima o desenho da linha por cima.
 */
export function HowItWorks() {
  return (
    <section
      id="como-funciona"
      className="border-b border-border"
      aria-labelledby="passos-titulo"
      data-reveal
    >
      <div className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6">
        <p className="text-sm font-medium text-primary">Como funciona</p>
        <h2 id="passos-titulo" className="font-brand mt-2 text-2xl font-semibold sm:text-3xl">
          Três passos, sem planilha paralela
        </h2>

        <ol className="flow-line relative mt-10 grid gap-10 md:grid-cols-3 md:gap-8" data-flow-line>
          {STEPS.map((step) => (
            <li key={step.number} className="relative border-t border-border pt-5 md:pl-6">
              <span className="font-brand tnum absolute -top-5 left-0 flex size-9 items-center justify-center bg-background text-lg font-semibold text-primary">
                {step.number}
              </span>
              <h3 className="text-lg font-semibold">{step.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
