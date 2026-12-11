/**
 * Bloco escuro "O problema" da landing v4: duas linhas do tempo que comparam
 * sem próxima ação vs. com próxima ação. Corpos nunca abaixo de 16px; sobre
 * tinta, texto secundário é #D9DCD4 (--lp-line).
 */
export function Problem() {
  return (
    <section
      id="problema"
      className="lp-problem lp-root lp-s lp-ink"
      aria-labelledby="problema-titulo"
      data-reveal
    >
      <div className="lp-w">
        <p className="lp-k lp-k-ink">O problema</p>
        <h2 id="problema-titulo" className="lp-h2 lp-max-w-980">
          O lead esfria porque ninguém lembrou de chamar de novo.
        </h2>
        <p className="lp-sub lp-mut-ink lp-max-w-640">
          Quase nunca é falta de interesse. É o combinado que ficou só na cabeça de alguém.
        </p>

        <p className="lp-tl-title lp-mut-ink">Sem próxima ação</p>
        <div className="lp-tl lp-tl-a" data-reveal>
          <div className="lp-tc lp-tc-ok">
            <b>Dia 0</b>
            <small>Lead chega</small>
          </div>
          <div className="lp-tc lp-tc-ok">
            <b>Dia 1</b>
            <small>Primeira conversa</small>
          </div>
          <div className="lp-tc lp-tc-bad">
            <b>Dia 3</b>
            <small>Ninguém lembrou</small>
          </div>
          <div className="lp-tc lp-tc-bad">
            <b>Dia 7</b>
            <small>Silêncio</small>
          </div>
          <div className="lp-tc lp-tc-bad">
            <b>Dia 10</b>
            <small>Lead esfriou</small>
          </div>
        </div>

        <p className="lp-tl-title lp-mut-ink lp-mt-56">Com próxima ação</p>
        <div className="lp-tl lp-tl-b" data-reveal>
          <div className="lp-tc lp-tc-ok">
            <b>Dia 0</b>
            <small>Lead chega</small>
          </div>
          <div className="lp-tc lp-tc-ok">
            <b>Dia 1</b>
            <small>Primeira conversa</small>
          </div>
          <div className="lp-tc lp-tc-nx">
            <b>Dia 3</b>
            <small>Retorno com data e dono</small>
          </div>
          <div className="lp-tc lp-tc-ft">
            <b>Dia 7</b>
            <small>Proposta</small>
          </div>
          <div className="lp-tc lp-tc-ft">
            <b>Dia 10</b>
            <small>Fechamento</small>
          </div>
        </div>
      </div>
    </section>
  );
}
