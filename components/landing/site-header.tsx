import Link from "next/link";

import { Brand } from "@/components/brand";
import { buttonVariants } from "@/components/ui/button";

/** Âncoras da landing. Aplicados também no menu mobile (details nativo). */
export const LANDING_LINKS = [
  { href: "#como-funciona", label: "Como funciona" },
  { href: "#recursos", label: "Recursos" },
  { href: "#precos", label: "Preços" },
  { href: "#faq", label: "FAQ" },
] as const;

/**
 * Cabeçalho da landing. Sticky com régua inferior; o menu mobile usa `<details>`
 * nativo, sem biblioteca e sem JS. O estado ativo por seção entra na etapa 4.
 */
export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background">
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <Brand href="/" />

        <nav aria-label="Navegação da landing" className="hidden items-center gap-6 md:flex">
          {LANDING_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href="/login"
            className={buttonVariants({ variant: "ghost", className: "h-10 px-3" })}
          >
            Entrar
          </Link>
          <Link
            href="/cadastro"
            className={buttonVariants({ className: "hidden h-10 px-4 sm:inline-flex" })}
          >
            Criar conta
          </Link>

          <details className="group relative md:hidden">
            <summary className="flex h-10 cursor-pointer list-none items-center rounded-lg border border-border px-3 text-sm font-medium [&::-webkit-details-marker]:hidden">
              Menu
            </summary>
            <nav
              aria-label="Navegação da landing no celular"
              className="absolute right-0 top-11 w-56 border border-border bg-background p-2"
            >
              {LANDING_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="block px-3 py-2 text-sm font-medium hover:bg-muted"
                >
                  {link.label}
                </a>
              ))}
              <Link
                href="/cadastro"
                className="mt-1 block px-3 py-2 text-sm font-medium text-primary"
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
