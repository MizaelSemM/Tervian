import Link from "next/link";

/** Chamada final: bloco cobalto cheio, texto branco. O CTA leva ao cadastro. */
export function FinalCta() {
  return (
    <section aria-labelledby="cta-titulo" data-reveal>
      <div className="wrap">
        <div className="bg-cobalto rounded-lg p-10 sm:p-12">
          <h2 id="cta-titulo" className="section-title mb-4">
            Comece pela próxima ação
          </h2>
          <p className="mt-4 max-w-[48ch] text-background/80">
            Abra o app e veja quem chamar hoje. O que ficou combinado fica anotado, com data e dono.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Link href="/cadastro" className="btn btn-solid-white btn-hero">
              Criar conta
            </Link>
            <Link href="/login" className="btn btn-outline-white btn-hero">
              Já tenho conta
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
