import type { Metadata } from "next";

import { PLANS } from "@/lib/billing/plans";
import { formatPriceBRL } from "@/lib/billing/plans";
import Link from "next/link";

/**
 * Página de planos (tarefa 023 – etapa 5).
 * Server Component, estilo v4, consumindo apenas PLANS.
 * /precos permanece ○ Static (não lê env em tempo de build).
 */
export const metadata: Metadata = {
  title: "Planos e preços",
  description: "Planos do Tervian para pequenas equipes de vendas.",
  alternates: { canonical: "/precos" },
};

// Espaçamento entre o h1 e o conteúdo abaixo (lp-ph class em landing.css)

export default function PricingPage() {
  return (
    <section className="lp-s lp-root" aria-labelledby="precos-titulo">
      <div className="lp-w">
        <h1 id="precos-titulo">Planos e condições</h1>
        <p className="lp-mut">
          Os planos serão publicados em breve. Nenhum valor aparece antes de existir uma oferta
          real.
        </p>

        <div
          className="lp-plans"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(2, 1fr)",
            gap: "24px",
            marginTop: "40px",
          }}
        >
          {PLANS.map((plan) => (
            <div
              key={plan.id}
              className="lp-plan lp-pn"
              style={{
                borderTop: plan.highlighted
                  ? "2px solid var(--lp-pri)"
                  : "1px solid var(--lp-line)",
              }}
            >
              <h3 className="lp-plan-title">{plan.name}</h3>
              <p className="lp-mut">{plan.description}</p>

              <p
                className="lp-price"
                style={{
                  fontVariantNumeric: "tabular-nums",
                  margin: "20px 0",
                  fontSize: "clamp(24px, 5vw, 48px)",
                }}
              >
                {plan.priceMonthlyCents == null ? (
                  <span className="lp-price-null">Sob consulta</span>
                ) : (
                  <span>{formatPriceBRL(plan.priceMonthlyCents)}</span>
                )}
              </p>

              <ul className="lp-feat-list" style={{ listStyle: "none", padding: 0, margin: "0" }}>
                {plan.features.map((feat) => (
                  <li key={feat} className="lp-feat">
                    ✓{feat}
                  </li>
                ))}
              </ul>

              <Link
                href="/cadastro"
                className="lp-b lp-p"
                style={{ width: "100%", marginTop: "24px" }}
              >
                Criar conta
              </Link>
            </div>
          ))}
        </div>

        <p className="lp-mut" style={{ marginTop: "40px" }}>
          <Link href="/#faq" className="lp-mut">
            Duvidas frequentes
          </Link>{" "}
          |{" "}
          <Link href="/termos" className="lp-mut">
            Termos de uso
          </Link>
        </p>
      </div>
    </section>
  );
}
