import type { Metadata } from "next";
import type { ReactNode } from "react";

import "./landing.css";
import { LpHeader } from "@/components/landing/lp-header";
import { LpFooter } from "@/components/landing/lp-footer";
import { OG_IMAGE_ALT, SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: {
    default: `${SITE_NAME} | CRM de follow-up`,
    template: `%s | ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    siteName: SITE_NAME,
    url: SITE_URL,
    title: `${SITE_NAME} | CRM de follow-up`,
    description: SITE_DESCRIPTION,
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: OG_IMAGE_ALT }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_NAME} | CRM de follow-up`,
    description: SITE_DESCRIPTION,
    images: ["/opengraph-image"],
  },
  robots: { index: true, follow: true },
};

const softwareApplicationLd = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: SITE_NAME,
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web",
  url: SITE_URL,
  description: SITE_DESCRIPTION,
  inLanguage: "pt-BR",
});

export default function MarketingLayout({ children }: { children: ReactNode }) {
  return (
    <div className="lp-root">
      <a className="lp-skip" href="#conteudo">
        Pular para o conteúdo
      </a>
      <LpHeader />
      <main id="conteudo">{children}</main>
      <LpFooter />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: softwareApplicationLd }}
      />
    </div>
  );
}
