/**
 * Bloco escuro "O problema" da landing v4: duas linhas do tempo horizontais
 * comparando sem próxima ação vs. com próxima ação. Corpos nunca abaixo de
 * 16px; sobre tinta, texto secundário é #D9DCD4 (--lp-line).
 */
import React from "react";

const stepsOff = [
  ["Dia 0", "Lead chega", "ok"],
  ["Dia 1", "Primeira conversa", "ok"],
  ["Dia 3", "Ninguém lembrou", "bad"],
  ["Dia 7", "Silêncio", "bad"],
  ["Dia 10", "Lead esfriou", "bad"],
];

const stepsOn = [
  ["Dia 0", "Lead chega", "ok"],
  ["Dia 1", "Primeira conversa", "ok"],
  ["Dia 3", "Retorno com data e dono", "nx"],
  ["Dia 7", "Proposta", "ft"],
  ["Dia 10", "Fechamento", "ft"],
];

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
        <div className="lp-tl lp-tl-a" data-reveal data-lp="problem-timeline">
          {stepsOff.map(([dia, texto, tone], i) => (
            <div
              key={dia}
              className={`lp-tc lp-tc-${tone}`}
              data-lp="problem-tc"
              style={{ "--i": String(i) } as React.CSSProperties}
            >
              <b>{dia}</b>
              <small>{texto}</small>
            </div>
          ))}
        </div>

        <p className="lp-tl-title lp-mut-ink lp-mt-56">Com próxima ação</p>
        <div className="lp-tl lp-tl-b" data-reveal data-lp="problem-timeline">
          {stepsOn.map(([dia, texto, tone], i) => (
            <div
              key={dia}
              className={`lp-tc lp-tc-${tone}`}
              data-lp="problem-tc"
              style={{ "--i": String(i) } as React.CSSProperties}
            >
              <b>{dia}</b>
              <small>{texto}</small>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
