import Link from "next/link";

/**
 * Hero da landing v4. Server Component puro: duas colunas no desktop
 * (texto 5/12, linha do tempo 7/12), empilhado no celular.
 */
export function Hero() {
  return (
    <section className="lp-hero lp-root lp-s" aria-labelledby="hero-titulo" data-reveal>
      <div className="lp-hero-text">
        <p className="lp-k">CRM de follow-up</p>
        <h1 id="hero-titulo" className="lp-h1">
          Quem chamar hoje, sem adivinhar.
        </h1>
        <p className="lp-sub">
          Todo negócio aberto tem uma próxima ação com data e dono. O Tervian não deixa isso se
          perder.
        </p>
        <div className="lp-ctas">
          <Link href="/cadastro" className="lp-b lp-p lp-b-hero">
            Criar conta
          </Link>
          <a href="#como" className="lp-b lp-o lp-b-hero">
            Ver como funciona
          </a>
        </div>
      </div>

      <div className="lp-hero-mock">
        <div className="lp-tl-card">
          <p className="lp-tl-card-title">Exemplo: o caminho de um lead</p>
          <div className="lp-tl" data-lp="hero-timeline">
            <div className="lp-st lp-st-d lp-st-i-0">
              <div className="lp-nd" data-lp="tl-node" data-lp-state="done" />
              <b>Dia 0</b>
              <small>Lead chega</small>
            </div>
            <div className="lp-st lp-st-d lp-st-i-1">
              <div className="lp-nd" data-lp="tl-node" data-lp-state="done" />
              <b>Dia 1</b>
              <small>Primeira conversa</small>
            </div>
            <div className="lp-st lp-st-n lp-st-i-2">
              <div className="lp-nd" data-lp="tl-node" data-lp-state="next" />
              <b>Dia 3</b>
              <small>Retorno combinado</small>
            </div>
            <div className="lp-st lp-st-f lp-st-i-3">
              <div className="lp-nd" data-lp="tl-node" data-lp-state="future" />
              <b>Dia 7</b>
              <small>Proposta</small>
            </div>
            <div className="lp-st lp-st-f lp-st-i-4">
              <div className="lp-nd" data-lp="tl-node" data-lp-state="future" />
              <b>Dia 10</b>
              <small>Fechamento</small>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
