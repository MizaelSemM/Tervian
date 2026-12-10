import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";

/**
 * Âncora #precos da landing. Na etapa 5 este espaço passa a renderizar a
 * PricingSection a partir de `lib/billing/plans.ts`. Por enquanto, só o link.
 */
export function PricingTeaser() {
  return (
    <section
      id="precos"
      className="border-b border-border"
      aria-labelledby="precos-titulo"
      data-reveal
    >
      <div className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6">
        <p className="text-sm font-medium text-primary">Preços</p>
        <h2 id="precos-titulo" className="font-brand mt-2 text-2xl font-semibold sm:text-3xl">
          Planos e condições
        </h2>
        <p className="mt-3 max-w-2xl text-muted-foreground">
          Os planos serão publicados em breve. Nenhum valor aparece antes de existir uma oferta
          real.
        </p>
        <Link
          href="/precos"
          className={buttonVariants({ variant: "link", className: "mt-3 px-0" })}
        >
          Ver página de planos
        </Link>
      </div>
    </section>
  );
}
