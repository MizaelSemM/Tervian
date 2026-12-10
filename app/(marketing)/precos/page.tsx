import type { Metadata } from "next";
import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Planos e preços",
  description: "Planos do Tervian para pequenas equipes de vendas.",
  alternates: { canonical: "/precos" },
};

/**
 * Página de planos (tarefa 023). Etapa 2: rota pública e moldura. A tabela de
 * planos e a costura de pagamento entram na etapa 5.
 */
export default function PricingPage() {
  return (
    <section
      className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6"
      aria-labelledby="precos-titulo"
    >
      <h1 id="precos-titulo" className="font-brand text-3xl font-semibold sm:text-4xl">
        Planos e preços
      </h1>
      <p className="mt-4 max-w-2xl text-muted-foreground">
        Os planos serão publicados aqui. Nenhum valor é exibido antes de existir uma oferta real.
      </p>
      <Link href="/" className={buttonVariants({ variant: "link", className: "mt-4 px-0" })}>
        Voltar para a página inicial
      </Link>
    </section>
  );
}
