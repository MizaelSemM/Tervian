import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";

/** Chamada final. O CTA leva ao cadastro, que já mostra o aviso do kill-switch. */
export function FinalCta() {
  return (
    <section aria-labelledby="cta-titulo" data-reveal>
      <div className="mx-auto w-full max-w-6xl px-4 py-20 sm:px-6">
        <div className="border-t-4 border-primary pt-8">
          <h2 id="cta-titulo" className="font-brand text-3xl font-semibold sm:text-4xl">
            Comece pela próxima ação
          </h2>
          <p className="mt-4 max-w-2xl text-muted-foreground">
            Abra o app e veja quem chamar hoje. O que ficou combinado fica anotado, com data e dono.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/cadastro" className={buttonVariants({ className: "h-11 px-5" })}>
              Criar conta
            </Link>
            <Link
              href="/login"
              className={buttonVariants({ variant: "outline", className: "h-11 px-5" })}
            >
              Já tenho conta
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
