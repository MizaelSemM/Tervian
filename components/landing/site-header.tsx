import Link from "next/link";

import { Brand } from "@/components/brand";
import { buttonVariants } from "@/components/ui/button";

import { ActiveSectionNav } from "./active-section";
import { LANDING_LINKS } from "./landing-links";

/**
 * Cabeçalho da landing: 64px, sticky, papel, régua inferior. Sem backdrop-blur.
 * Links a 16px; "Entrar" em contorno e "Criar conta" em cobalto sólido (48px).
 * Menu móvel com <details> nativo, sem biblioteca e sem JS novo.
 */
export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background relative">
      <div className="mx-auto flex h-[64px] items-center justify-between gap-4 px-4 sm:px-6 wrap">
        <Brand href="/" className="mr-8 lg:mr-10" />

        <ActiveSectionNav className="hidden items-center gap-8 md:flex text-base" />

        <div className="flex items-center gap-2">
          <Link
            href="/login"
            prefetch={false}
            className={buttonVariants({ className: "btn btn-outline-cobalto px-4 text-base" })}
          >
            Entrar
          </Link>
          <Link
            href="/cadastro"
            className={buttonVariants({
              className: "btn btn-solid-cobalto btn-hero px-5 text-base",
            })}
          >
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
