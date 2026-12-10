import Link from "next/link";

import { Brand } from "@/components/brand";
import { copyrightYear } from "@/lib/site";

/**
 * Rodapé da landing. Mesmo contêiner da página; links com área de toque de
 * 44px; ano dinâmico; e-mail de contato só se NEXT_PUBLIC_CONTACT_EMAIL
 * existir (lido direto, sem importar lib/env.ts).
 */
export async function SiteFooter() {
  const contactEmail = process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim();
  const year = await copyrightYear();

  return (
    <footer className="border-t border-border">
      <div className="wrap">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between lg:gap-12">
          <div className="flex items-center gap-3">
            <Brand />
            <span className="text-sm font-medium text-foreground">© {year} Tervian</span>
          </div>

          <nav aria-label="Rodapé" className="flex flex-wrap items-center gap-6">
            <Link
              href="/termos"
              className="min-w-[44px] min-h-[44px] text-center text-sm text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
            >
              Termos de uso
            </Link>
            <Link
              href="/privacidade"
              className="min-w-[44px] min-h-[44px] text-center text-sm text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
            >
              Privacidade
            </Link>
            {contactEmail && (
              <a
                href={`mailto:${contactEmail}`}
                className="min-w-[44px] min-h-[44px] text-center text-sm text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
              >
                {contactEmail}
              </a>
            )}
          </nav>
        </div>
      </div>
    </footer>
  );
}
