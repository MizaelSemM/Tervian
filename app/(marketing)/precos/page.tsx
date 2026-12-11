import type { Metadata } from "next";
import Link from "next/link";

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
    <section className="lp-s lp-root" aria-labelledby="precos-titulo">
      <div className="lp-w">
        <h1 id="precos-titulo" className="lp-h1">
          Planos e preços
        </h1>
        <p className="lp-sub">
          Os planos serão publicados aqui. Nenhum valor é exibido antes de existir uma oferta real.
        </p>
        <Link href="/" className="lp-b lp-o lp-b-hero mt-8">
          Voltar para a página inicial
        </Link>
      </div>
    </section>
  );
}
