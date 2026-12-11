import Link from "next/link";

import { TodayDemo } from "./today-demo";

/**
 * Hero da landing v4. Server Component puro: duas colunas no desktop (texto
 * 5/12, mockup 7/12), empilhado no celular. O slot da demo mantém altura fixa
 * em todos os breakpoints, sem layout shift quando a animação entra.
 */
export function Hero() {
  return (
    <section className="lp-hero lp-root lp-s" aria-labelledby="hero-titulo" data-reveal>
      <div className="lp-w hero">
        <div className="lp-hero-text">
          <p className="lp-k">CRM de follow-up</p>
          <h1 id="hero-titulo" className="lp-h1">
            Quem chamar hoje, sem adivinhar.
          </h1>
          <p className="lp-sub">
            Todo negócio aberto tem uma próxima ação com data e dono. O Tervian não deixa isso se
            perder.
          </p>
          <span className="lp-support">Instala no celular como app</span>
          <div className="lp-ctas">
            <Link href="/cadastro" className="lp-b lp-p lp-b-hero">
              Criar conta
            </Link>
            <a href="#como" className="lp-b lp-o lp-b-hero">
              Ver como funciona
            </a>
          </div>
        </div>

        <div className="lp-hero-mock" data-demo-slot>
          <TodayDemo />
        </div>
      </div>
    </section>
  );
}
