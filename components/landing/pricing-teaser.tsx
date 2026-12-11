import Link from "next/link";

/**
 * Teaser de preços da landing v4. Mantido isolado: será substituído pela
 * PricingSection da etapa 5. Sem valores monetários.
 */
export function PricingTeaser() {
  return (
    <section id="precos" className="lp-s lp-root" aria-labelledby="precos-titulo" data-reveal>
      <div className="lp-w">
        <p className="lp-k">Preços</p>
        <h2 id="precos-titulo" className="lp-h2">
          Planos e condições
        </h2>
        <p className="lp-sub">
          Os planos serão publicados em breve. Nenhum valor aparece antes de existir uma oferta
          real.
        </p>
        <Link href="/precos" className="lp-b lp-p lp-b-hero">
          Ver planos
        </Link>
      </div>
    </section>
  );
}
