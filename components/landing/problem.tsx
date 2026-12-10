/**
 * O buraco do follow-up (etapa 3). Duas colunas com réguas, sem cartões
 * flutuantes. O lead esfria quando ninguém lembra de chamar de novo.
 */
export function Problem() {
  return (
    <section
      id="problema"
      className="border-b border-border"
      aria-labelledby="problema-titulo"
      data-reveal
    >
      <div className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6">
        <p className="text-sm font-medium text-primary">O problema</p>
        <h2 id="problema-titulo" className="font-brand mt-2 text-2xl font-semibold sm:text-3xl">
          O buraco do follow-up
        </h2>
        <p className="mt-3 max-w-2xl text-muted-foreground">
          Quase sempre não é falta de interesse. É o combinado que ficou só na cabeça de alguém.
        </p>

        <div className="mt-10 grid gap-10 md:grid-cols-2 md:gap-12">
          <div className="border-t-4 border-border pt-5">
            <h3 className="text-lg font-semibold">Antes</h3>
            <ul className="mt-4 space-y-3 text-sm leading-relaxed text-muted-foreground">
              <li className="border-b border-border pb-3">
                Planilha com a data, sem dono definido.
              </li>
              <li className="border-b border-border pb-3">
                Caderno de anotações que ninguém abre depois.
              </li>
              <li className="border-b border-border pb-3">
                Memória de quem disse que ligaria amanhã.
              </li>
              <li>Lead bom esfria porque ninguém voltou a chamar.</li>
            </ul>
          </div>

          <div className="border-t-4 border-primary pt-5">
            <h3 className="text-lg font-semibold">Depois</h3>
            <ul className="mt-4 space-y-3 text-sm leading-relaxed text-muted-foreground">
              <li className="border-b border-border pb-3">Cada negócio aberto sai com uma data.</li>
              <li className="border-b border-border pb-3">Cada ação tem um responsável.</li>
              <li className="border-b border-border pb-3">
                A fila do dia mostra atrasadas primeiro.
              </li>
              <li>Concluir exige escrever o resultado e a próxima ação.</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
