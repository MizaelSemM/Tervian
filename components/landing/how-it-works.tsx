/**
 * Como funciona da landing v4: 3 numerais grandes, só texto (sem mini-mockups).
 */
export function HowItWorks() {
  return (
    <section id="como" className="lp-s lp-root" aria-labelledby="como-titulo" data-reveal>
      <div className="lp-w">
        <p className="lp-k">Como funciona</p>
        <h2 id="como-titulo" className="lp-h2">
          Três passos, sem planilha paralela.
        </h2>

        <div className="lp-g3" style={{ marginTop: 72 }}>
          <div>
            <div className="lp-big" data-lp="how-num">
              1
            </div>
            <h3 style={{ margin: "24px 0 12px" }}>O lead entra</h3>
            <p className="lp-mut">
              Manual, por CSV ou pelo formulário público. Vira contato, negócio e uma primeira
              tarefa com data e responsável.
            </p>
          </div>
          <div>
            <div className="lp-big" data-lp="how-num">
              2
            </div>
            <h3 style={{ margin: "24px 0 12px" }}>Você vê quem chamar</h3>
            <p className="lp-mut">
              A fila do dia mostra atrasadas primeiro. O vendedor abre o app e já sabe por onde
              começar.
            </p>
          </div>
          <div>
            <div className="lp-big" data-lp="how-num">
              3
            </div>
            <h3 style={{ margin: "24px 0 12px" }}>Concluir pede o próximo passo</h3>
            <p className="lp-mut">
              Ao registrar o resultado, você escolhe a nova data ou fecha o negócio como ganho ou
              perdido.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
