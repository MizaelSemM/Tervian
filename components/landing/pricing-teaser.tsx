import Link from "next/link";

/**
 * Âncora #precos da landing. Etapa 5 substituirá este componente pela
 * PricingSection a partir de lib/billing/plans.ts. Por enquanto, só o aviso
 * sem valores: nada de preço inventado.
 */
export function PricingTeaser() {
  return (
    <section id="precos" className="section wrap" aria-labelledby="precos-titulo" data-reveal>
      <div className="wrap">
        <p className="text-sm font-medium text-primary mb-2">Preços</p>
        <h2 id="precos-titulo" className="section-title">
          Planos e condições
        </h2>
        <p className="subtitle mt-4 max-w-[48ch]">
          Os planos serão publicados em breve. Nenhum valor aparece antes de existir uma oferta
          real.
        </p>
        <Link href="/precos" className="btn btn-solid-cobalto mt-6">
          Ver planos
        </Link>
      </div>
    </section>
  );
}
