import type { Metadata } from "next";
import { SITE_DESCRIPTION } from "@/lib/site";

export const metadata: Metadata = {
  title: "CRM de follow-up para equipes de vendas",
  description: SITE_DESCRIPTION,
  alternates: { canonical: "/" },
};

import { LpSections } from "@/components/landing/lp-sections";

export default function LandingPage() {
  return <LpSections />;
}
