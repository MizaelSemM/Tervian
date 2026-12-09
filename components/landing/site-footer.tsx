import Link from "next/link";

import { Brand } from "@/components/brand";
import { copyrightYear } from "@/lib/site";

/**
 * Rodapé da landing. O e-mail de contato vem de `NEXT_PUBLIC_CONTACT_EMAIL`
 * (lido direto, sem importar `lib/env.ts`); se ausente, não exibimos nada.
 * Nunca vai para eventos de analytics: é endereço da empresa, não do usuário.
 */
export async function SiteFooter() {
  const contactEmail = process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim();
  const year = await copyrightYear();

  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-4 px-4 py-8 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div className="flex items-center gap-4">
          <Brand />
          <span>© {year} Tervian</span>
        </div>

        <nav aria-label="Rodapé" className="flex flex-wrap items-center gap-4">
          <Link href="/termos" className="underline-offset-4 hover:text-foreground hover:underline">
            Termos de uso
          </Link>
          <Link
            href="/privacidade"
            className="underline-offset-4 hover:text-foreground hover:underline"
          >
            Privacidade
          </Link>
          {contactEmail && (
            <a
              href={`mailto:${contactEmail}`}
              className="underline-offset-4 hover:text-foreground hover:underline"
            >
              {contactEmail}
            </a>
          )}
        </nav>
      </div>
    </footer>
  );
}
