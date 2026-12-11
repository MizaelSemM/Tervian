import Link from "next/link";

import { ActiveSectionNav } from "./active-section";
import { LANDING_LINKS } from "./landing-links";

/**
 * Cabeçalho da landing v4: 64px, sticky, papel, régua inferior.
 * Palavra-marca própria ("Tervian." com ponto cobalto), sem imports do shell
 * logado, de shadcn/ui ou da marca do app.
 */
export function SiteHeader() {
  return (
    <header className="lp-header sticky top-0 z-50 border-b border-border bg-background relative lp-root">
      <div className="lp-w flex h-[64px] items-center justify-between gap-4">
        <Link
          href="/"
          className="text-[28px] font-weight-800 font-stretch-115 lp-brand"
          style={{
            fontWeight: 800,
            fontStretch: "115%",
          }}
        >
          Tervian
          <span className="lp-dot" />
        </Link>

        <ActiveSectionNav className="hidden items-center gap-28 md:flex text-base lp-nav" />

        <div className="flex items-center gap-20">
          <Link href="/login" className="lp-entrar lp-text-link">
            Entrar
          </Link>
          <Link href="/cadastro" className="lp-b lp-p lp-b-hero lp-cta">
            Criar conta
          </Link>

          <details className="relative md:hidden">
            <summary
              className="flex h-11 w-11 cursor-pointer list-none items-center justify-center rounded-lg border border-border text-base font-medium [&::-webkit-details-marker]:hidden"
              aria-label="Abrir menu da landing"
            >
              Menu
            </summary>
            <nav
              aria-label="Navegação da landing no celular"
              className="absolute right-0 top-full mt-1 w-56 border border-border bg-background p-2 z-30"
            >
              {LANDING_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="block px-3 py-2.5 text-base font-medium hover:bg-muted"
                >
                  {link.label}
                </a>
              ))}
              <Link
                href="/cadastro"
                className="mt-2 block px-3 py-2.5 text-base font-medium text-primary"
              >
                Criar conta
              </Link>
            </nav>
          </details>
        </div>
      </div>
    </header>
  );
}
