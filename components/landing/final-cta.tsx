import Link from "next/link";

/**
 * CTA final da landing v4: bloco cobalto cheio, texto branco. Botão primário
 * em papel sobre tinta.
 */
export function FinalCta() {
  return (
    <section
      className="lp-cta-final lp-root lp-s lp-ink"
      aria-labelledby="cta-titulo"
      data-reveal
      data-lp="final-cta"
    >
      <div className="lp-w">
        <h2 id="cta-titulo" className="lp-h2 lp-max-w-760">
          Comece pela próxima ação.
        </h2>
        <p className="lp-sub lp-ink lp-mut-ink lp-max-w-560">
          Abra o app e veja quem chamar hoje. O que ficou combinado fica anotado, com data e dono.
        </p>
        <div className="lp-ctas lp-ctas-final">
          <Link href="/cadastro" className="lp-b lp-white lp-b-hero">
            Criar conta
          </Link>
          <Link href="/login" className="lp-b lp-outline-white lp-b-hero">
            Já tenho conta
          </Link>
        </div>
      </div>
    </section>
  );
}
