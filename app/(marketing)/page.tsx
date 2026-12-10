import type { Metadata } from "next";

import { Audience } from "@/components/landing/audience";
import { Faq } from "@/components/landing/faq";
import { Features } from "@/components/landing/features";
import { FinalCta } from "@/components/landing/final-cta";
import { Hero } from "@/components/landing/hero";
import { HowItWorks } from "@/components/landing/how-it-works";
import { PricingTeaser } from "@/components/landing/pricing-teaser";
import { Problem } from "@/components/landing/problem";
import { Trust } from "@/components/landing/trust";
import { SITE_DESCRIPTION } from "@/lib/site";

export const metadata: Metadata = {
  title: "CRM de follow-up para equipes de vendas",
  description: SITE_DESCRIPTION,
  alternates: { canonical: "/" },
};

/**
 * Landing pública (tarefa 023), etapa 3. Composição de Server Components:
 * nenhuma seção importa `lib/env.ts`, usa banco ou é componente de cliente.
 */
export default function LandingPage() {
  return (
    <>
      <Hero />
      <Problem />
      <HowItWorks />
      <Features />
      <Audience />
      <Trust />
      <PricingTeaser />
      <Faq />
      <FinalCta />
    </>
  );
}
